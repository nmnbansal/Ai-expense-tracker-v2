import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { ApiService } from "../services/api";
import { Expense } from "../types/expense";

interface ExpenseContextValue {
  expenses: Expense[];
  loading: boolean;
  refreshing: boolean;
  refreshExpenses: () => Promise<void>;
  addExpenseFromInput: (input: string) => Promise<Expense>;
  deleteExpenseById: (id: number) => Promise<void>;
}

const ExpenseContext = createContext<ExpenseContextValue | undefined>(undefined);

export const ExpenseProvider = ({ children }: { children: React.ReactNode }): React.JSX.Element => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const refreshExpenses = useCallback(async (): Promise<void> => {
    setRefreshing(true);
    try {
      const data = await ApiService.getExpenses();
      setExpenses(data);
    } finally {
      setRefreshing(false);
    }
  }, []);

  const addExpenseFromInput = useCallback(async (input: string): Promise<Expense> => {
    setLoading(true);
    try {
      const created = await ApiService.addExpense(input);
      setExpenses((current) => [created, ...current.filter((item) => item.id !== created.id)]);
      return created;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteExpenseById = useCallback(async (id: number): Promise<void> => {
    await ApiService.deleteExpense(id);
    setExpenses((current) => current.filter((item) => item.id !== id));
  }, []);

  const value = useMemo<ExpenseContextValue>(
    () => ({
      expenses,
      loading,
      refreshing,
      refreshExpenses,
      addExpenseFromInput,
      deleteExpenseById
    }),
    [expenses, loading, refreshing, refreshExpenses, addExpenseFromInput, deleteExpenseById]
  );

  return <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>;
};

export const useExpense = (): ExpenseContextValue => {
  const context = useContext(ExpenseContext);

  if (!context) {
    throw new Error("useExpense must be used inside ExpenseProvider");
  }

  return context;
};
