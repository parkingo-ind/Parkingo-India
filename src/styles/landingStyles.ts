
import { StyleSheet } from "react-native";

const landingStyles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  container: {
    flex: 1,
    paddingHorizontal: 22,
  },

  header: {
    paddingTop: 28,
  },

  logo: {
    fontSize: 18,
    fontWeight: "900",
    color: "#000000",
    letterSpacing: -0.7,
  },

  hero: {
    flex: 1,
    justifyContent: "center",
    paddingBottom: 20,
  },

  headline: {
    fontSize: 40,
    lineHeight: 41,
    fontWeight: "900",
    color: "#000000",
    letterSpacing: -1.8,
    includeFontPadding: false,
  },

  description: {
    fontSize: 15,
    lineHeight: 23,
    fontWeight: "400",
    color: "#52647E",
    marginTop: 16,
    letterSpacing: 0.05,
  },

  bottomSection: {
    paddingBottom: 8,
  },

  buttons: {
    gap: 11,
  },

  footer: {
    textAlign: "center",
    color: "#8999B4",
    fontSize: 11,
    marginTop: 38,
  },
});

export default landingStyles;
