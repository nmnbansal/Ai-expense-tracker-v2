import { LucideIcon } from "lucide-react-native";
import React from "react";
import { AppHeaderView } from "./View";

interface AppHeaderProps {
  title: string;
  rightIcon?: LucideIcon;
  rightIconColor?: string;
  onRightPress?: () => void;
}

const AppHeaderContainerComponent = ({
  title,
  rightIcon,
  rightIconColor,
  onRightPress
}: AppHeaderProps): React.JSX.Element => {
  return (
    <AppHeaderView
      title={title}
      rightIcon={rightIcon}
      rightIconColor={rightIconColor}
      onRightPress={onRightPress}
    />
  );
};

export const AppHeaderContainer = React.memo(AppHeaderContainerComponent);

