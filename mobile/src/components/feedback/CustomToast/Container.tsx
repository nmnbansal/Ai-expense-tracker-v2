import React, { useEffect, useMemo, useRef } from "react";
import { Animated, StyleProp, ViewStyle } from "react-native";
import { ToastType } from "../../../context/ToastContext";
import { CustomToastView } from "./View";

interface CustomToastProps {
  visible: boolean;
  message: string;
  type: ToastType;
}

const CustomToastContainerComponent = ({
  visible,
  message,
  type
}: CustomToastProps): React.JSX.Element | null => {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 220,
          useNativeDriver: true
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 220,
          useNativeDriver: true
        })
      ]).start();
      return;
    }

    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true
      }),
      Animated.timing(translateY, {
        toValue: 20,
        duration: 180,
        useNativeDriver: true
      })
    ]).start();
  }, [visible, opacity, translateY]);

  const animatedStyle = useMemo<StyleProp<ViewStyle>>(
    () => ({
      opacity,
      transform: [{ translateY }]
    }),
    [opacity, translateY]
  );

  return (
    <CustomToastView
      message={message}
      type={type}
      animatedStyle={animatedStyle}
    />
  );
};

export const CustomToastContainer = React.memo(CustomToastContainerComponent);
