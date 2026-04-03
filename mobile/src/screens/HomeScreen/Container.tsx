import { useFocusEffect } from "@react-navigation/native";
import React, { useCallback, useMemo, useState } from "react";
import { Alert } from "react-native";
import { useAuth } from "../../context/AuthContext";
import { useExpense } from "../../context/ExpenseContext";
import { useToast } from "../../context/ToastContext";
import { Strings } from "../../utilities/strings";
import { HomeScreenView } from "./View";

const HomeScreenContainerComponent = (): React.JSX.Element => {
  const { user, signOut } = useAuth();
  const { expenses, loading, refreshing, refreshExpenses, addExpenseFromInput, deleteExpenseById } = useExpense();
  const { showToast } = useToast();

  const [addSheetVisible, setAddSheetVisible] = useState(false);
  const [addSheetLoading, setAddSheetLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      refreshExpenses().catch((error) => {
        const message = error instanceof Error ? error.message : "Unable to load expenses";
        showToast(message, "error");
      });
    }, [refreshExpenses, showToast])
  );

  const totalExpenses = useMemo(() => {
    return expenses.reduce((sum, item) => sum + item.amount, 0);
  }, [expenses]);

  const handleRefresh = useCallback(() => {
    refreshExpenses().catch((error) => {
      const message = error instanceof Error ? error.message : "Unable to refresh expenses";
      showToast(message, "error");
    });
  }, [refreshExpenses, showToast]);

  const handleSubmitExpense = useCallback(
    async (input: string) => {
      setAddSheetLoading(true);

      try {
        await addExpenseFromInput(input);
        showToast("Expense added", "success");
        setAddSheetVisible(false);
      } catch (error) {
        const message = error instanceof Error ? error.message : "Unable to add expense";
        showToast(message, "error");
      } finally {
        setAddSheetLoading(false);
      }
    },
    [addExpenseFromInput, showToast]
  );

  const handleDeleteExpense = useCallback(
    (id: number) => {
      Alert.alert(Strings.common.deleteExpenseTitle, Strings.common.deleteExpenseMessage, [
        { text: Strings.common.cancel, style: "cancel" },
        {
          text: Strings.common.delete,
          style: "destructive",
          onPress: () => {
            deleteExpenseById(id)
              .then(() => showToast("Expense deleted", "info"))
              .catch((error) => {
                const message = error instanceof Error ? error.message : "Unable to delete expense";
                showToast(message, "error");
              });
          }
        }
      ]);
    },
    [deleteExpenseById, showToast]
  );

  const handleSignOut = useCallback(() => {
    signOut();
    showToast("Signed out", "info");
  }, [showToast, signOut]);

  return (
    <HomeScreenView
      userName={user?.name || "User"}
      totalExpenses={totalExpenses}
      expenses={expenses}
      refreshing={refreshing}
      loading={loading}
      addSheetVisible={addSheetVisible}
      addSheetLoading={addSheetLoading}
      onRefresh={handleRefresh}
      onOpenAddSheet={() => setAddSheetVisible(true)}
      onCloseAddSheet={() => setAddSheetVisible(false)}
      onSubmitExpense={handleSubmitExpense}
      onDeleteExpense={handleDeleteExpense}
      onSignOut={handleSignOut}
    />
  );
};

export const HomeScreenContainer = React.memo(HomeScreenContainerComponent);
