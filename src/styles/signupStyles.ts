
import { StyleSheet } from "react-native";
import { colors } from "./colors";
import { spacing } from "./spacing";
import { typography } from "./typography";

export const signupStyles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.screenHorizontal,
    paddingTop: spacing.screenTop,
    paddingBottom: 26,
  },

  header: {
    marginBottom: spacing.xxl,
  },

  heading: {
    fontSize: 35,
    lineHeight: 36,
    fontWeight: "900",
    letterSpacing: -1.4,
    color: colors.black,
  },

  subtitle: {
    ...typography.subheading,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },

  form: {
    gap: 18,
  },

  termsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    marginTop: 17,
    marginBottom: 16,
  },

  termsText: {
    fontSize: 13,
    color: "#64748B",
  },

  termsLink: {
    fontSize: 13,
    color: colors.primary,
    textDecorationLine: "underline",
    fontWeight: "600",
  },

  acceptedTick: {
    fontSize: 15,
    color: colors.success,
    fontWeight: "800",
    marginLeft: 4,
  },

  divider: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginVertical: 27,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.borderLight,
  },

  or: {
    fontSize: 13,
    color: colors.textMuted,
  },

  googleHint: {
    textAlign: "center",
    color: colors.textMuted,
    fontSize: 11,
    marginTop: 10,
  },

  loginRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
    marginTop: 28,
  },

  bottomText: {
    fontSize: 13,
    color: "#64748B",
  },

  link: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: "600",
  },

  footer: {
    textAlign: "center",
    color: colors.textMuted,
    fontSize: 11,
    paddingBottom: 12,
  },
});
