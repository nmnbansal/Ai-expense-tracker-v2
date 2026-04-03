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
    backgroundColor: Colors.light.background
  },
  root: {
    flex: 1
  },
  headerWrap: {
    paddingHorizontal: horizontalScale(spacing.md),
    paddingTop: verticalScale(spacing.xs)
  },
  content: {
    paddingHorizontal: horizontalScale(spacing.md),
    paddingTop: verticalScale(spacing.xs),
    paddingBottom: verticalScale(120)
  },
  profileCard: {
    backgroundColor: Colors.light.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: Colors.light.border,
    padding: spacing.md,
    marginBottom: spacing.md
  },
  avatarWrap: {
    width: verticalScale(90),
    height: verticalScale(90),
    borderRadius: radius.round,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    backgroundColor: Colors.light.primary,
    marginBottom: spacing.sm
  },
  profileName: {
    color: Colors.light.textPrimary
  },
  profileRole: {
    color: Colors.light.textSecondary,
    marginTop: spacing.xxs,
    marginBottom: spacing.md
  },
  infoCard: {
    backgroundColor: Colors.light.surfaceMuted,
    borderRadius: radius.md,
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.sm,
    marginBottom: spacing.sm
  },
  infoLabel: {
    color: Colors.light.textTertiary
  },
  infoValue: {
    color: Colors.light.textPrimary
  },
  infoContent: {
    flex: 1,
    marginLeft: horizontalScale(spacing.sm)
  },
  statsCard: {
    borderRadius: radius.xl,
    padding: spacing.md,
    marginBottom: spacing.md
  },
  statsTitle: {
    color: Colors.light.white,
    marginBottom: spacing.sm
  },
  statsRow: {
    flexDirection: "row"
  },
  statItem: {
    flex: 1,
    borderRadius: radius.lg,
    backgroundColor: Colors.light.whiteAlpha20,
    padding: spacing.sm
  },
  statSpacer: {
    width: horizontalScale(spacing.sm)
  },
  statLabel: {
    color: Colors.light.white,
    marginBottom: spacing.xxs
  },
  statValue: {
    color: Colors.light.white
  },
  signOutButtonWrap: {
    marginBottom: spacing.md
  },
  footerText: {
    color: Colors.light.textTertiary,
    textAlign: "center"
  }
});
