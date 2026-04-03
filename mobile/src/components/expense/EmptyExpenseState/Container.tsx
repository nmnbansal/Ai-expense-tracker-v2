import React from "react";
import { EmptyExpenseStateView } from "./View";

const EmptyExpenseStateContainerComponent = (): React.JSX.Element => {
  return <EmptyExpenseStateView />;
};

export const EmptyExpenseStateContainer = React.memo(EmptyExpenseStateContainerComponent);
