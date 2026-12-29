
import { StyleSheet } from "react-native";
import { colors } from "./colors";
import { spacing } from "./spacing";

export const termsModalStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(10, 25, 50, 0.55)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 30,
  },

  modalContainer: {
    width: "100%",
    maxWidth: 500,
    maxHeight: "90%",
    backgroundColor: colors.white,
    borderRadius: 18,
    overflow: "hidden",
  },

  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 17,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },

  headingContainer: {
    flex: 1,
    paddingRight: 12,
  },

  title: {
    fontSize: 19,
    fontWeight: "800",
    color: colors.textPrimary,
  },

  subtitle: {
    fontSize: 12,
    lineHeight: 18,
    color: colors.textSecondary,
    marginTop: 5,
  },

  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.backgroundSecondary,
    justifyContent: "center",
    alignItems: "center",
  },

  closeText: {
    fontSize: 16,
    color: colors.textSecondary,
    fontWeight: "600",
  },

  scrollView: {
    flexGrow: 0,
    flexShrink: 1,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 24,
  },

  lastUpdated: {
    fontSize: 11,
    color: colors.textMuted,
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: colors.textPrimary,
    marginTop: 17,
    marginBottom: 8,
  },

  paragraph: {
    fontSize: 12,
    lineHeight: 20,
    color: colors.textSecondary,
    marginBottom: 10,
    textAlign: "left",
  },

  endNotice: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: 10,
    padding: 13,
    marginTop: 20,
    alignItems: "center",
  },

  endNoticeText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.primary,
  },

  footer: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },

  footerHint: {
    fontSize: 11,
    color: colors.textMuted,
    textAlign: "center",
    marginBottom: 12,
  },

  cancelButton: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    marginTop: 3,
  },

  cancelText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.textSecondary,
  },
});
