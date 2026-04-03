import { Dimensions, StyleSheet } from "react-native";
import { Colors } from "../../../utilities/constants/colors";
import {
  horizontalScale,
  radius,
  shadow,
  spacing,
  verticalScale
} from "../../../utilities/constants/responsive-theme";

const SHEET_HEIGHT = Dimensions.get("window").height * 0.42;

export const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
    justifyContent: "flex-end"
  },
  keyboardWrap: {
    width: "100%"
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.light.overlay
  },
  sheet: {
    height: SHEET_HEIGHT,
    backgroundColor: Colors.light.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingHorizontal: horizontalScale(spacing.md),
    paddingTop: verticalScale(spacing.sm),
    paddingBottom: verticalScale(spacing.md),
    ...shadow.card
  },
  handle: {
    width: verticalScale(48),
    height: verticalScale(5),
    borderRadius: radius.round,
    alignSelf: "center",
    backgroundColor: Colors.light.borderStrong,
    marginBottom: verticalScale(spacing.sm)
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    marginBottom: verticalScale(spacing.xs)
  },
  closeButton: {
    width: verticalScale(34),
    height: verticalScale(34),
    borderRadius: radius.round,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.light.surfaceMuted
  },
  title: {
    color: Colors.light.textPrimary
  },
  subtitle: {
    color: Colors.light.textSecondary,
    marginBottom: verticalScale(spacing.sm)
  },
  fieldWrap: {
    flex: 1
  },
  actionWrap: {
    marginTop: verticalScale(spacing.xs)
  }
});
