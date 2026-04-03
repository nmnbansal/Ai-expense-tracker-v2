import { StyleSheet } from "react-native";
import { Colors } from "../../utilities/constants/colors";
import {
  horizontalScale,
  radius,
  shadow,
  spacing,
  verticalScale
} from "../../utilities/constants/responsive-theme";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background
  },
  root: {
    flex: 1
  },
  headerWrap: {
    paddingHorizontal: horizontalScale(spacing.md),
    paddingTop: verticalScale(spacing.xs)
  },
  contentContainer: {
    paddingHorizontal: horizontalScale(spacing.md),
    paddingTop: verticalScale(spacing.xs),
    paddingBottom: verticalScale(130)
  },
  summaryCard: {
    borderRadius: radius.xl,
    paddingHorizontal: horizontalScale(spacing.md),
    paddingVertical: verticalScale(spacing.md),
    marginBottom: verticalScale(spacing.md)
  },
  greetingText: {
    color: Colors.light.white
  },
  subtitleText: {
    color: Colors.light.white,
    opacity: 0.95,
    marginTop: verticalScale(spacing.xxs),
    marginBottom: verticalScale(spacing.sm)
  },
  totalWrap: {
    backgroundColor: Colors.light.whiteAlpha22,
    borderRadius: radius.lg,
    paddingHorizontal: horizontalScale(spacing.sm),
    paddingVertical: verticalScale(spacing.sm)
  },
  totalLabel: {
    color: Colors.light.white
  },
  totalAmount: {
    color: Colors.light.white,
    marginTop: verticalScale(spacing.xxs)
  },
  sectionTitle: {
    color: Colors.light.textPrimary,
    marginBottom: verticalScale(spacing.sm)
  },
  addButton: {
    position: "absolute",
    right: horizontalScale(spacing.xl),
    bottom: verticalScale(38),
    width: verticalScale(54),
    height: verticalScale(54),
    borderRadius: radius.round,
    backgroundColor: Colors.light.primary,
    alignItems: "center",
    justifyContent: "center",
    ...shadow.card
  }
});
