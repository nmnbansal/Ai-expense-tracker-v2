export type ExpenseCategory =
  | "Food & Dining"
  | "Transport"
  | "Shopping"
  | "Entertainment"
  | "Bills & Utilities"
  | "Health"
  | "Travel"
  | "Other";

export interface Expense {
  id: number;
  amount: number;
  currency: string;
  category: ExpenseCategory;
  description: string;
  merchant: string | null;
  original_input: string;
  created_at: string;
}
