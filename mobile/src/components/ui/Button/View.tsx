import { LinearGradient } from "expo-linear-gradient";
import { LucideIcon } from "lucide-react-native";
import React from "react";
import { ActivityIndicator, Pressable, View } from "react-native";
import { Colors } from "../../../utilities/constants/colors";
import { iconSize } from "../../../utilities/constants/responsive-theme";
import { CustomText } from "../CustomText";
import { styles } from "./Styles";

interface ButtonViewProps {
  title: string;
  disabled: boolean;
  loading: boolean;
  gradientColors: readonly [string, string, ...string[]];
  isOutline: boolean;
  onPress: () => void;
  Icon?: LucideIcon;
}

const ButtonViewComponent = ({
  title,
  disabled,
  loading,
  gradientColors,
  isOutline,
  onPress,
  Icon
}: ButtonViewProps): React.JSX.Element => {
  const iconColor = isOutline ? Colors.light.textPrimary : Colors.light.white;

  return (
    <Pressable onPress={onPress} disabled={disabled || loading} style={[styles.pressable, (disabled || loading) && styles.disabled]}>
      {isOutline ? (
        <View style={styles.outline}>
          {loading ? (
            <ActivityIndicator color={Colors.light.primary} />
          ) : (
            <>
              {Icon ? (
                <View style={styles.iconWrap}>
                  <Icon color={iconColor} size={iconSize.md} />
                </View>
              ) : null}
              <CustomText variant="button" style={styles.titleDark}>
                {title}
              </CustomText>
            </>
          )}
        </View>
      ) : (
        <LinearGradient colors={gradientColors} style={styles.gradient}>
          {loading ? (
            <ActivityIndicator color={Colors.light.white} />
          ) : (
            <>
              {Icon ? (
                <View style={styles.iconWrap}>
                  <Icon color={iconColor} size={iconSize.md} />
                </View>
              ) : null}
              <CustomText variant="button" style={styles.titleLight}>
                {title}
              </CustomText>
            </>
          )}
        </LinearGradient>
      )}
    </Pressable>
  );
};

export const ButtonView = React.memo(ButtonViewComponent);
