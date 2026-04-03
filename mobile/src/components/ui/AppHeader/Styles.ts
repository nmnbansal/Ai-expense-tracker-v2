import { StyleSheet } from "react-native";
import { Colors } from "../../../utilities/constants/colors";
import {
  horizontalScale,
  radius,
  spacing,
  verticalScale
} from "../../../utilities/constants/responsive-theme";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: verticalScale(spacing.md)
  },
  leftWrap: {
    flexDirection: "row",
    alignItems: "center"
  },
  appIconWrap: {
    width: verticalScale(44),
    height: verticalScale(44),
    borderRadius: radius.round,
    backgroundColor: Colors.light.primary,
    alignItems: "center",
    justifyContent: "center",
    marginRight: horizontalScale(spacing.sm)
  },
  title: {
    color: Colors.light.primary
  },
  actionButton: {
    width: verticalScale(36),
    height: verticalScale(36),
    borderRadius: radius.round,
    alignItems: "center",
    justifyContent: "center"
  },
  actionPlaceholder: {
    width: verticalScale(36),
    height: verticalScale(36)
  }
});

