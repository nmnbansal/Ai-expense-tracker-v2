import { StyleSheet } from "react-native";
import { Colors } from "../../../utilities/constants/colors";
import { radius, spacing, verticalScale } from "../../../utilities/constants/responsive-theme";

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.light.overlay
  },
  card: {
    backgroundColor: Colors.light.surface,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    minWidth: verticalScale(170),
    alignItems: "center"
  },
  text: {
    marginTop: spacing.sm,
    color: Colors.light.textSecondary
  }
});
