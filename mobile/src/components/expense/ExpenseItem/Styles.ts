import { StyleSheet } from "react-native";
import { Colors } from "../../../utilities/constants/colors";
import { radius, shadow, spacing, verticalScale } from "../../../utilities/constants/responsive-theme";

export const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.light.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.light.border,
    padding: spacing.sm,
    marginBottom: spacing.xs,
    ...shadow.card
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.xxs
  },
  categoryWrap: {
    flexDirection: "row",
    alignItems: "center"
  },
  categoryText: {
    marginLeft: spacing.xs,
    color: Colors.light.textPrimary
  },
  amountText: {
    color: Colors.light.textPrimary
  },
  description: {
    color: Colors.light.textSecondary,
    marginBottom: spacing.xs
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  time: {
    color: Colors.light.textTertiary
  },
  deleteButton: {
    width: verticalScale(34),
    height: verticalScale(34),
    borderRadius: radius.round,
    alignItems: "center",
    justifyContent: "center"
  }
});
