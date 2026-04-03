import { db } from "../database/db";
import { CreateExpenseInput, Expense } from "../types/expense";

interface ExpenseRow {
  id: number;
  amount: number;
  currency: string;
  category: string;
  description: string;
  merchant: string | null;
  original_input: string;
  created_at: string;
}

const mapRow = (row: ExpenseRow): Expense => ({
  id: row.id,
  amount: Number(row.amount),
  currency: row.currency,
  category: row.category as Expense["category"],
  description: row.description,
  merchant: row.merchant,
  original_input: row.original_input,
  created_at: row.created_at
});

export const createExpense = (input: CreateExpenseInput): Expense => {
  const insertStmt = db.prepare(
    `
    INSERT INTO expenses (amount, currency, category, description, merchant, original_input)
    VALUES (?, ?, ?, ?, ?, ?)
  `
  );

  const result = insertStmt.run(
    input.amount,
    input.currency,
    input.category,
    input.description,
    input.merchant,
    input.originalInput
  );

  const created = db
    .prepare(
      `
      SELECT id, amount, currency, category, description, merchant, original_input, created_at
      FROM expenses
      WHERE id = ?
    `
    )
    .get(result.lastInsertRowid as number) as ExpenseRow | undefined;

  if (!created) {
    throw new Error("Failed to create expense");
  }

  return mapRow(created);
};

export const getAllExpenses = (): Expense[] => {
  const rows = db
    .prepare(
      `
      SELECT id, amount, currency, category, description, merchant, original_input, created_at
      FROM expenses
      ORDER BY datetime(created_at) DESC, id DESC
    `
    )
    .all() as ExpenseRow[];

  return rows.map(mapRow);
};

export const deleteExpense = (id: number): boolean => {
  const result = db.prepare("DELETE FROM expenses WHERE id = ?").run(id);
  return result.changes > 0;
};
