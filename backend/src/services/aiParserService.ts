import { getEnv } from "../config/env";
import { ALLOWED_CATEGORIES, ExpenseCategory, ParsedExpense } from "../types/expense";

const PARSE_ERROR_MESSAGE = "Could not parse expense. Please include an amount.";

const SYSTEM_PROMPT = `You are an expense parser. Extract expense information from natural language input.

RULES:
1. Extract the amount as a number (no currency symbols)
2. Default currency is INR unless explicitly mentioned (USD, EUR, etc.)
3. Categorize into EXACTLY one of these categories:
   - Food & Dining (restaurants, cafes, food delivery, groceries)
   - Transport (uber, ola, taxi, fuel, parking, metro)
   - Shopping (clothes, electronics, amazon, flipkart)
   - Entertainment (movies, netflix, spotify, games)
   - Bills & Utilities (electricity, water, internet, phone)
   - Health (medicine, doctor, gym, pharmacy)
   - Travel (flights, hotels, trips)
   - Other (anything that doesn't fit above)
4. Description should be a clean summary (not the raw input)
5. Merchant is the company/store name if mentioned, null otherwise

RESPOND ONLY WITH VALID JSON, no other text:
{
  "amount": <number>,
  "currency": "<string>",
  "category": "<string>",
  "description": "<string>",
  "merchant": "<string or null>"
}

If the input is invalid or you cannot extract an amount, respond:
{
  "error": "Could not parse expense. Please include an amount.",
  "amount": null
}`;

interface ChatCompletionResponse {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
}

const isAllowedCategory = (value: string): value is ExpenseCategory => {
  return (ALLOWED_CATEGORIES as readonly string[]).includes(value);
};

const normalizeJson = (content: string): string => {
  const trimmed = content.trim();

  if (trimmed.startsWith("```")) {
    const withoutFenceStart = trimmed.replace(/^```(?:json)?\s*/i, "");
    return withoutFenceStart.replace(/\s*```$/, "").trim();
  }

  return trimmed;
};

const parseModelResponse = (raw: string): ParsedExpense => {
  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(normalizeJson(raw));
  } catch {
    throw new Error("Invalid AI response format");
  }

  if (parsed.error || parsed.amount == null) {
    throw new Error(PARSE_ERROR_MESSAGE);
  }

  const amount = Number(parsed.amount);
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error(PARSE_ERROR_MESSAGE);
  }

  const currency = typeof parsed.currency === "string" && parsed.currency.trim()
    ? parsed.currency.trim().toUpperCase().slice(0, 3)
    : "INR";

  const rawCategory = typeof parsed.category === "string" ? parsed.category.trim() : "Other";
  const category = isAllowedCategory(rawCategory) ? rawCategory : "Other";

  const description = typeof parsed.description === "string" && parsed.description.trim()
    ? parsed.description.trim()
    : "Expense";

  const merchant = typeof parsed.merchant === "string" && parsed.merchant.trim()
    ? parsed.merchant.trim()
    : null;

  return {
    amount,
    currency,
    category,
    description,
    merchant
  };
};

export const parseExpense = async (input: string): Promise<ParsedExpense> => {
  const env = getEnv();

  if (!env.aiApiKey) {
    throw new Error("AI_API_KEY is not configured");
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(`${env.aiBaseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.aiApiKey}`
      },
      body: JSON.stringify({
        model: env.aiModel,
        temperature: 0,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: input }
        ]
      }),
      signal: controller.signal
    });

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(`AI API request failed (${response.status}): ${errorBody}`);
    }

    const data = (await response.json()) as ChatCompletionResponse;
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error("AI response missing content");
    }

    return parseModelResponse(content);
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === "AbortError") {
        throw new Error("AI parsing request timed out");
      }
      throw error;
    }

    throw new Error("Unknown AI parsing error");
  } finally {
    clearTimeout(timeout);
  }
};

export { PARSE_ERROR_MESSAGE };
