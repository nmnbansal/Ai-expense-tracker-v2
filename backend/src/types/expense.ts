export const ALLOWED_CATEGORIES = [
  "Food & Dining",
  "Transport",
  "Shopping",
  "Entertainment",
  "Bills & Utilities",
  "Health",
  "Travel",
  "Other"
] as const;

export type ExpenseCategory = (typeof ALLOWED_CATEGORIES)[number];

export interface ParsedExpense {
  amount: number;
  currency: string;
  category: ExpenseCategory;
  description: string;
  merchant: string | null;
}

export interface Expense extends ParsedExpense {
  id: number;
  original_input: string;
  created_at: string;
}

export interface CreateExpenseInput extends ParsedExpense {
  originalInput: string;
}
