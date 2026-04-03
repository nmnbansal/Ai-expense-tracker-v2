import { LucideIcon } from "lucide-react-native";
import React, { useMemo } from "react";
import { Colors } from "../../../utilities/constants/colors";
import { ButtonView } from "./View";

export type ButtonVariant = "primary" | "danger" | "outline";

interface ButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: ButtonVariant;
  icon?: LucideIcon;
}

const ButtonContainerComponent = ({
  title,
  onPress,
  disabled = false,
  loading = false,
  variant = "primary",
  icon
}: ButtonProps): React.JSX.Element => {
  const gradientColors = useMemo<readonly [string, string, ...string[]]>(() => {
    if (variant === "danger") {
      return [Colors.light.danger, Colors.light.danger];
    }

    if (variant === "outline") {
      return [Colors.light.surface, Colors.light.surface];
    }

    return [Colors.light.cardGradientStart, Colors.light.cardGradientMiddle];
  }, [variant]);

  return (
    <ButtonView
      title={title}
      onPress={onPress}
      disabled={disabled}
      loading={loading}
      gradientColors={gradientColors}
      isOutline={variant === "outline"}
      Icon={icon}
    />
  );
};

export const ButtonContainer = React.memo(ButtonContainerComponent);
