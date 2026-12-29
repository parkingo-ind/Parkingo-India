
import { StyleSheet } from "react-native";
import { colors } from "./colors";
import { spacing } from "./spacing";
import { typography } from "./typography";

export const authStyles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.screenHorizontal,
    paddingTop: spacing.screenTop,
    paddingBottom: spacing.xxl,
  },

  header: {
    marginBottom: spacing.xxl,
  },

  heading: {
    ...typography.heading,
    color: colors.text,
  },

  subtitle: {
    ...typography.subheading,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },

  form: {
    gap: spacing.lg,
  },

  divider: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.lg,
    marginVertical: spacing.xxxl,
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.borderLight,
  },

  dividerText: {
    fontSize: 13,
    color: colors.textMuted,
  },

  footer: {
    textAlign: "center",
    color: colors.textMuted,
    fontSize: 11,
    paddingBottom: spacing.md,
  },
});
