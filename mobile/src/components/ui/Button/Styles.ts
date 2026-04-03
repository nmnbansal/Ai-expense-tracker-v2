import { StyleSheet } from "react-native";
import { Colors } from "../../../utilities/constants/colors";
import { horizontalScale, radius, spacing, verticalScale } from "../../../utilities/constants/responsive-theme";

export const styles = StyleSheet.create({
  pressable: {
    borderRadius: radius.md,
    overflow: "hidden"
  },
  disabled: {
    opacity: 0.6
  },
  gradient: {
    minHeight: verticalScale(52),
    paddingHorizontal: horizontalScale(spacing.md),
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row"
  },
  outline: {
    minHeight: verticalScale(52),
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: Colors.light.borderStrong,
    backgroundColor: Colors.light.surface,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    paddingHorizontal: horizontalScale(spacing.md)
  },
  titleLight: {
    color: Colors.light.white
  },
  titleDark: {
    color: Colors.light.textPrimary
  },
  iconWrap: {
    marginRight: horizontalScale(spacing.xs)
  }
});
