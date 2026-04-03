import React from "react";
import { StyleProp, Text, TextProps, TextStyle } from "react-native";
import { styles } from "./Styles";

interface CustomTextViewProps extends TextProps {
  resolvedStyle: StyleProp<TextStyle>;
  children: React.ReactNode;
}

const CustomTextViewComponent = ({
  resolvedStyle,
  children,
  ...restProps
}: CustomTextViewProps): React.JSX.Element => {
  return (
    <Text {...restProps} style={[styles.text, resolvedStyle]}>
      {children}
    </Text>
  );
};

export const CustomTextView = React.memo(CustomTextViewComponent);
