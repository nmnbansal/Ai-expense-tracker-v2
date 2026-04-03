import { Platform } from "react-native";
import { Expense } from "../types/expense";

const normalizeBaseUrl = (url: string): string => url.trim().replace(/\/+$/, "");

const mapAndroidHost = (url: string): string => {
  if (Platform.OS !== "android") {
    return url;
  }

  try {
    const parsed = new URL(url);
    if (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1") {
      parsed.hostname = "10.0.2.2";
      return parsed.toString();
    }
  } catch {
    return url;
  }

  return url;
};

const resolveBaseUrl = (): string => {
  const configured = process.env.EXPO_PUBLIC_API_BASE_URL;

  if (configured && configured.trim()) {
    return normalizeBaseUrl(mapAndroidHost(configured));
  }

  if (Platform.OS === "android") {
    return "http://10.0.2.2:3000";
  }

  return "http://localhost:3000";
};

const BASE_URL = resolveBaseUrl();

interface ApiErrorResponse {
  success: false;
  error: string;
}

interface AddExpenseResponse {
  success: true;
  expense: Expense;
}

interface GetExpensesResponse {
  success: true;
  expenses: Expense[];
}

const request = async <T>(path: string, init?: RequestInit): Promise<T> => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers || {})
      },
      signal: controller.signal
    });

    const data = (await response.json()) as T | ApiErrorResponse;

    if (!response.ok) {
      const message = (data as ApiErrorResponse).error || "Request failed";
      throw new Error(message);
    }

    return data as T;
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request timed out. Please try again.");
    }

    if (error instanceof Error && /Network request failed/i.test(error.message)) {
      throw new Error(
        `Network request failed. Backend unreachable at ${BASE_URL}. On Android emulator use http://10.0.2.2:3000, on a physical phone use your LAN IP.`
      );
    }

    throw error;
  } finally {
    clearTimeout(timeout);
  }
};

export const ApiService = {
  addExpense: async (input: string): Promise<Expense> => {
    const response = await request<AddExpenseResponse>("/api/expenses", {
      method: "POST",
      body: JSON.stringify({ input })
    });

    return response.expense;
  },

  getExpenses: async (): Promise<Expense[]> => {
    const response = await request<GetExpensesResponse>("/api/expenses");
    return response.expenses;
  },

  deleteExpense: async (id: number): Promise<void> => {
    await request(`/api/expenses/${id}`, {
      method: "DELETE"
    });
  },

  getBaseUrl: (): string => BASE_URL
};
