import { StyleSheet } from "react-native";
import { Colors } from "../../utilities/constants/colors";
import {
  horizontalScale,
  radius,
  spacing,
  verticalScale
} from "../../utilities/constants/responsive-theme";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.white
  },
  root: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.light.white
  },
  logoCircle: {
    width: horizontalScale(76),
    height: verticalScale(76),
    borderRadius: radius.round,
    alignItems: "center",
    justifyContent: "center"
  },
  title: {
    marginTop: verticalScale(spacing.sm),
    color: Colors.light.primary
  }
});
