import { X } from "lucide-react-native";
import React from "react";
import { KeyboardAvoidingView, Modal, Platform, Pressable, View } from "react-native";
import { Control, FieldValues, Path, RegisterOptions } from "react-hook-form";
import { Colors } from "../../../utilities/constants/colors";
import { iconSize } from "../../../utilities/constants/responsive-theme";
import { Strings } from "../../../utilities/strings";
import { Button } from "../../ui/Button";
import { CustomText } from "../../ui/CustomText";
import { TextField } from "../../ui/TextField";
import { styles } from "./Styles";

interface AddExpenseBottomSheetViewProps<TFieldValues extends FieldValues> {
  visible: boolean;
  loading: boolean;
  control: Control<TFieldValues>;
  fieldName: Path<TFieldValues>;
  rules?: RegisterOptions<TFieldValues, Path<TFieldValues>>;
  onClose: () => void;
  onSubmit: () => void;
}

const AddExpenseBottomSheetViewComponent = <TFieldValues extends FieldValues>({
  visible,
  loading,
  control,
  fieldName,
  rules,
  onClose,
  onSubmit
}: AddExpenseBottomSheetViewProps<TFieldValues>): React.JSX.Element => {
  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
      <View style={styles.modalRoot}>
        <Pressable style={styles.backdrop} onPress={onClose} />

        <KeyboardAvoidingView
          style={styles.keyboardWrap}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <View style={styles.sheet}>
            <View style={styles.handle} />

            <View style={styles.headerRow}>

              <Pressable onPress={onClose} style={styles.closeButton}>
                <X size={iconSize.md} color={Colors.light.textSecondary} />
              </Pressable>
            </View>

            <View style={styles.fieldWrap}>
              <TextField
                control={control}
                name={fieldName}
                rules={rules}
                label={Strings.home.addExpense}
                placeholder={Strings.home.addPlaceholder}
                multiline
              />
            </View>

            <View style={styles.actionWrap}>
              <Button title={Strings.home.addExpense} onPress={onSubmit} loading={loading} />
            </View>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

export const AddExpenseBottomSheetView = React.memo(AddExpenseBottomSheetViewComponent) as typeof AddExpenseBottomSheetViewComponent;
