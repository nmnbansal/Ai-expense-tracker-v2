import { StyleSheet } from "react-native";
import { Colors } from "../../../utilities/constants/colors";
import {
  fontSizes,
  horizontalScale,
  iconSize,
  radius,
  spacing,
  verticalScale
} from "../../../utilities/constants/responsive-theme";

export const styles = StyleSheet.create({
  container: {
    marginBottom: verticalScale(spacing.sm)
  },
  label: {
    color: Colors.light.textPrimary,
    marginBottom: verticalScale(spacing.xs)
  },
  inputWrap: {
    borderWidth: 1,
    borderColor: Colors.light.borderStrong,
    borderRadius: radius.md,
    backgroundColor: Colors.light.surface,
    minHeight: verticalScale(52),
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: horizontalScale(spacing.sm)
  },
  inputWrapError: {
    borderColor: Colors.light.danger
  },
  inputWrapMultiline: {
    alignItems: "flex-start",
    paddingTop: verticalScale(spacing.xs),
    minHeight: verticalScale(120)
  },
  textInput: {
    flex: 1,
    color: Colors.light.textPrimary,
    fontSize: iconSize.md,
    minHeight: verticalScale(44)
  },
  textInputMultiline: {
    minHeight: verticalScale(96),
    fontSize: fontSizes.sm,
    lineHeight: fontSizes.sm * 1.4
  },
  iconLeftWrap: {
    marginRight: horizontalScale(spacing.xs)
  },
  iconRightWrap: {
    marginLeft: horizontalScale(spacing.xs)
  },
  error: {
    color: Colors.light.danger,
    marginTop: verticalScale(spacing.xxs)
  }
});
