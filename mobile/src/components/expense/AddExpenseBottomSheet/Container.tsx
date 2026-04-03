import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { validation } from "../../../utilities/validation";
import { AddExpenseBottomSheetView } from "./View";

interface AddExpenseBottomSheetProps {
  visible: boolean;
  loading: boolean;
  onClose: () => void;
  onSubmitExpense: (input: string) => Promise<void>;
}

interface FormValues {
  input: string;
}

const AddExpenseBottomSheetContainerComponent = ({
  visible,
  loading,
  onClose,
  onSubmitExpense
}: AddExpenseBottomSheetProps): React.JSX.Element => {
  const { control, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      input: ""
    }
  });

  useEffect(() => {
    if (!visible) {
      reset({ input: "" });
    }
  }, [visible, reset]);

  const onSubmit = handleSubmit(async (values) => {
    await onSubmitExpense(values.input.trim());
    reset({ input: "" });
  });

  return (
    <AddExpenseBottomSheetView
      visible={visible}
      loading={loading}
      control={control}
      fieldName="input"
      rules={validation.expenseInput<FormValues, "input">()}
      onClose={onClose}
      onSubmit={() => {
        onSubmit().catch(() => undefined);
      }}
    />
  );
};

export const AddExpenseBottomSheetContainer = React.memo(AddExpenseBottomSheetContainerComponent);
