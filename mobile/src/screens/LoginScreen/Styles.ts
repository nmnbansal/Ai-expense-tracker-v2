import { StyleSheet } from "react-native";
import { Colors } from "../../utilities/constants/colors";
import {
  fontSizes,
  horizontalScale,
  radius,
  spacing,
  verticalScale
} from "../../utilities/constants/responsive-theme";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1
  },
  root: {
    flex: 1
  },
  keyboardWrap: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: horizontalScale(spacing.md)
  },
  card: {
    backgroundColor: Colors.light.surface,
    borderRadius: radius.xl,
    paddingHorizontal: horizontalScale(spacing.md),
    paddingVertical: verticalScale(spacing.lg)
  },
  logoWrap: {
    width: verticalScale(62),
    height: verticalScale(62),
    borderRadius: radius.round,
    backgroundColor: Colors.light.primary,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center"
  },
  appName: {
    marginTop: verticalScale(spacing.sm),
    marginBottom: verticalScale(spacing.xxs),
    fontSize: fontSizes.xl,
    lineHeight: fontSizes.xl * 1.2,
    color: Colors.light.primary
  },
  title: {
    color: Colors.light.textSecondary,
    fontSize: fontSizes.sm,
    lineHeight: fontSizes.sm * 1.4,
    textAlign: "center",
    marginBottom: verticalScale(spacing.md)
  },
  demoBanner: {
    backgroundColor: Colors.light.surfaceMuted,
    borderRadius: radius.md,
    paddingVertical: verticalScale(spacing.sm),
    paddingHorizontal: horizontalScale(spacing.sm),
    marginTop: verticalScale(spacing.sm)
  },
  demoText: {
    color: Colors.light.textSecondary,
    textAlign: "center"
  },
  footerWrap: {
    marginTop: verticalScale(spacing.md),
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center"
  },
  footerText: {
    color: Colors.light.textSecondary,
    fontSize: fontSizes.sm
  },
  linkText: {
    color: Colors.light.primary,
    fontSize: fontSizes.sm
  }
});
