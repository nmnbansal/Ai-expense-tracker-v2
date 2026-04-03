import React, { useCallback, useMemo } from "react";
import { useAuth } from "../../context/AuthContext";
import { useExpense } from "../../context/ExpenseContext";
import { useToast } from "../../context/ToastContext";
import { ProfileScreenView } from "./View";

const ProfileScreenContainerComponent = (): React.JSX.Element => {
  const { user, signOut } = useAuth();
  const { expenses } = useExpense();
  const { showToast } = useToast();

  const totalExpenses = useMemo(() => {
    return expenses.reduce((sum, item) => sum + item.amount, 0);
  }, [expenses]);

  const thisMonthExpenses = useMemo(() => {
    const now = new Date();

    return expenses
      .filter((expense) => {
        const created = new Date(expense.created_at);
        return created.getMonth() === now.getMonth() && created.getFullYear() === now.getFullYear();
      })
      .reduce((sum, item) => sum + item.amount, 0);
  }, [expenses]);

  const handleSignOut = useCallback(() => {
    signOut();
    showToast("Signed out", "info");
  }, [showToast, signOut]);

  return (
    <ProfileScreenView
      userName={user?.name || "User"}
      email={user?.email || "user@example.com"}
      phone={user?.phone || "+1 234 567 8900"}
      totalExpenses={totalExpenses}
      thisMonthExpenses={thisMonthExpenses}
      onSignOut={handleSignOut}
    />
  );
};

export const ProfileScreenContainer = React.memo(ProfileScreenContainerComponent);
