import { LucideIcon } from "lucide-react-native";
import React, { useCallback, useMemo, useState } from "react";
import { Control, Controller, FieldValues, Path, RegisterOptions } from "react-hook-form";
import { TextFieldView } from "./View";

interface TextFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  name: Path<TFieldValues>;
  rules?: RegisterOptions<TFieldValues, Path<TFieldValues>>;
  label: string;
  placeholder: string;
  leftIcon?: LucideIcon;
  secureTextEntry?: boolean;
  multiline?: boolean;
}

const TextFieldContainerComponent = <TFieldValues extends FieldValues>({
  control,
  name,
  rules,
  label,
  placeholder,
  leftIcon,
  secureTextEntry = false,
  multiline = false
}: TextFieldProps<TFieldValues>): React.JSX.Element => {
  const [secure, setSecure] = useState<boolean>(secureTextEntry);

  const toggleSecure = useCallback(() => {
    setSecure((current) => !current);
  }, []);

  const showSecureToggle = useMemo(() => secureTextEntry, [secureTextEntry]);

  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <TextFieldView
          label={label}
          placeholder={placeholder}
          value={String(value ?? "")}
          errorMessage={error?.message}
          secure={secure}
          showSecureToggle={showSecureToggle}
          leftIcon={leftIcon}
          multiline={multiline}
          onChangeText={onChange}
          onToggleSecure={toggleSecure}
        />
      )}
    />
  );
};

export const TextFieldContainer = React.memo(TextFieldContainerComponent) as typeof TextFieldContainerComponent;
