import { LogOut, LucideIcon, Wallet } from "lucide-react-native";
import React from "react";
import { Pressable, View } from "react-native";
import { Colors } from "../../../utilities/constants/colors";
import { iconSize } from "../../../utilities/constants/responsive-theme";
import { CustomText } from "../CustomText";
import { styles } from "./Styles";

interface AppHeaderViewProps {
  title: string;
  rightIcon?: LucideIcon;
  rightIconColor?: string;
  onRightPress?: () => void;
}

const AppHeaderViewComponent = ({
  title,
  rightIcon: RightIcon,
  rightIconColor = Colors.light.textPrimary,
  onRightPress
}: AppHeaderViewProps): React.JSX.Element => {
  const ActionIcon = RightIcon || LogOut;

  return (
    <View style={styles.container}>
      <View style={styles.leftWrap}>
        <View style={styles.appIconWrap}>
          <Wallet color={Colors.light.white} size={iconSize.md} />
        </View>

        <CustomText variant="heading" style={styles.title}>
          {title}
        </CustomText>
      </View>

      {RightIcon && onRightPress ? (
        <Pressable style={styles.actionButton} onPress={onRightPress}>
          <ActionIcon color={rightIconColor} size={iconSize.md} />
        </Pressable>
      ) : (
        <View style={styles.actionPlaceholder} />
      )}
    </View>
  );
};

export const AppHeaderView = React.memo(AppHeaderViewComponent);

