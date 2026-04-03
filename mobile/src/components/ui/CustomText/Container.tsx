import React, { useMemo } from "react";
import { StyleProp, TextProps, TextStyle } from "react-native";
import { fontSizes } from "../../../utilities/constants/responsive-theme";
import { DMSans } from "../../../utilities/theme";
import { CustomTextView } from "./View";

type TextVariant =
  | "title"
  | "heading"
  | "subheading"
  | "body"
  | "caption"
  | "button"
  | "label";

interface CustomTextProps extends TextProps {
  children: React.ReactNode;
  variant?: TextVariant;
  color?: string;
  align?: TextStyle["textAlign"];
  style?: StyleProp<TextStyle>;
}

const variantStyles: Record<TextVariant, TextStyle> = {
  title: {
    fontFamily: DMSans.bold,
    fontSize: fontSizes.xxxl,
    lineHeight: fontSizes.xxxl * 1.2
  },
  heading: {
    fontFamily: DMSans.bold,
    fontSize: fontSizes.xxl,
    lineHeight: fontSizes.xxl * 1.25
  },
  subheading: {
    fontFamily: DMSans.medium,
    fontSize: fontSizes.lg,
    lineHeight: fontSizes.lg * 1.3
  },
  body: {
    fontFamily: DMSans.regular,
    fontSize: fontSizes.md,
    lineHeight: fontSizes.md * 1.4
  },
  caption: {
    fontFamily: DMSans.regular,
    fontSize: fontSizes.sm,
    lineHeight: fontSizes.sm * 1.4
  },
  button: {
    fontFamily: DMSans.bold,
    fontSize: fontSizes.md,
    lineHeight: fontSizes.md * 1.2
  },
  label: {
    fontFamily: DMSans.medium,
    fontSize: fontSizes.sm,
    lineHeight: fontSizes.sm * 1.2
  }
};

const CustomTextContainerComponent = ({
  children,
  variant = "body",
  color,
  align,
  style,
  ...restProps
}: CustomTextProps): React.JSX.Element => {
  const resolvedStyle = useMemo<StyleProp<TextStyle>>(() => {
    return [
      variantStyles[variant],
      color ? { color } : undefined,
      align ? { textAlign: align } : undefined,
      style
    ];
  }, [variant, color, align, style]);

  return (
    <CustomTextView resolvedStyle={resolvedStyle} {...restProps}>
      {children}
    </CustomTextView>
  );
};

export const CustomTextContainer = React.memo(CustomTextContainerComponent);
