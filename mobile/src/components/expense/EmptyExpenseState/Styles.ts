import { StyleSheet } from "react-native";
import { Colors } from "../../../utilities/constants/colors";
import { radius, spacing, verticalScale } from "../../../utilities/constants/responsive-theme";

export const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.light.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: Colors.light.border,
    paddingVertical: verticalScale(36),
    paddingHorizontal: spacing.md,
    alignItems: "center"
  },
  iconWrap: {
    width: verticalScale(78),
    height: verticalScale(78),
    borderRadius: radius.round,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.light.primarySoft,
    marginBottom: spacing.sm
  },
  title: {
    color: Colors.light.textPrimary,
    marginBottom: spacing.xxs
  },
  subtitle: {
    color: Colors.light.textSecondary,
    textAlign: "center"
  }
});
