import { StyleSheet } from "react-native";
import { radius, spacing, verticalScale } from "../../../utilities/constants/responsive-theme";

export const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: verticalScale(34),
    alignItems: "center"
  },
  toast: {
    minWidth: "70%",
    borderRadius: radius.md,
    overflow: "hidden"
  },
  gradient: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md
  },
  contentRow: {
    flexDirection: "row",
    alignItems: "center"
  },
  iconWrap: {
    marginRight: spacing.xs
  },
  text: {
    textAlign: "left",
    flex: 1
  }
});
