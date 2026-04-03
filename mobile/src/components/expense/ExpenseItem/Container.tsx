import React, { useMemo } from "react";
import { Expense } from "../../../types/expense";
import { ExpenseItemView } from "./View";

interface ExpenseItemProps {
  item: Expense;
  onDelete: (id: number) => void;
}

const toRelativeTime = (isoDate: string): string => {
  const createdAt = new Date(isoDate).getTime();
  const now = Date.now();
  const diffMs = Math.max(0, now - createdAt);

  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;

  if (diffMs < minute) {
    return "Just now";
  }

  if (diffMs < hour) {
    const mins = Math.floor(diffMs / minute);
    return `${mins} minute${mins === 1 ? "" : "s"} ago`;
  }

  if (diffMs < day) {
    const hrs = Math.floor(diffMs / hour);
    return `${hrs} hour${hrs === 1 ? "" : "s"} ago`;
  }

  const days = Math.floor(diffMs / day);
  return days === 1 ? "Yesterday" : `${days} days ago`;
};

const ExpenseItemContainerComponent = ({ item, onDelete }: ExpenseItemProps): React.JSX.Element => {
  const relativeTime = useMemo(() => toRelativeTime(item.created_at), [item.created_at]);

  return (
    <ExpenseItemView
      category={item.category}
      amount={item.amount}
      description={item.description}
      relativeTime={relativeTime}
      onDelete={() => onDelete(item.id)}
    />
  );
};

export const ExpenseItemContainer = React.memo(ExpenseItemContainerComponent);
