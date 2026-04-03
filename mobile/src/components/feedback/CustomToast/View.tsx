import { LinearGradient } from "expo-linear-gradient";
import { CircleAlert, CircleCheck, Info, LucideIcon } from "lucide-react-native";
import React from "react";
import { Animated, StyleProp, View, ViewStyle } from "react-native";
import { ToastType } from "../../../context/ToastContext";
import { Colors } from "../../../utilities/constants/colors";
import { iconSize } from "../../../utilities/constants/responsive-theme";
import { CustomText } from "../../ui/CustomText";
import { styles } from "./Styles";

interface CustomToastViewProps {
  message: string;
  animatedStyle: StyleProp<ViewStyle>;
  type: ToastType;
}

const iconMap: Record<ToastType, LucideIcon> = {
  success: CircleCheck,
  error: CircleAlert,
  info: Info
};

const gradientMap: Record<ToastType, readonly [string, string, ...string[]]> = {
  success: [Colors.light.toastSuccessStart, Colors.light.toastSuccessEnd],
  error: [Colors.light.toastErrorStart, Colors.light.toastErrorEnd],
  info: [Colors.light.toastInfoStart, Colors.light.toastInfoEnd]
};

const CustomToastViewComponent = ({
  message,
  animatedStyle,
  type
}: CustomToastViewProps): React.JSX.Element | null => {
  if (!message) {
    return null;
  }

  const ToastIcon = iconMap[type];

  return (
    <View pointerEvents="none" style={styles.wrapper}>
      <Animated.View style={[styles.toast, animatedStyle]}>
        <LinearGradient colors={gradientMap[type]} style={styles.gradient}>
          <View style={styles.contentRow}>
            <View style={styles.iconWrap}>
              <ToastIcon color={Colors.light.white} size={iconSize.md} />
            </View>

            <CustomText variant="caption" style={styles.text} color={Colors.light.white}>
              {message}
            </CustomText>
          </View>
        </LinearGradient>
      </Animated.View>
    </View>
  );
};

export const CustomToastView = React.memo(CustomToastViewComponent);
