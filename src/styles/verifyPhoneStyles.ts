
import { StyleSheet } from "react-native";

export const verifyPhoneStyles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#FFFFFF",
    },

    background: {
        ...StyleSheet.absoluteFill,
    },

    container: {
        flex: 1,
        justifyContent: "space-between",
    },

    content: {
        paddingHorizontal: 20,
        paddingTop: 28,
    },

    heading: {
        fontSize: 35,
        lineHeight: 36,
        fontWeight: "900",
        letterSpacing: -1.4,
        color: "#000000",
    },

    subtitle: {
        fontSize: 15,
        fontWeight: "500",
        color: "#52647E",
        marginTop: 7,
    },

    description: {
        fontSize: 13,
        lineHeight: 20,
        color: "#64748B",
        marginTop: 22,
        marginBottom: 22,
    },

    label: {
        fontSize: 13,
        fontWeight: "700",
        color: "#111827",
        marginBottom: 9,
    },

    phoneInputContainer: {
        minHeight: 48,
        borderWidth: 1,
        borderColor: "#D5DFEF",
        borderRadius: 8,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 15,
        backgroundColor: "#FFFFFF",
    },

    phoneInput: {
        flex: 1,
        height: 48,
        fontSize: 15,
        color: "#111827",
    },

    otpInput: {
        flex: 1,
        height: 48,
        fontSize: 16,
        letterSpacing: 4,
        color: "#111827",
    },

    actionButton: {
        paddingLeft: 12,
        paddingVertical: 10,
    },

    actionText: {
        color: "#195BFA",
        fontSize: 12,
        fontWeight: "600",
    },

    verifyButton: {
        height: 48,
        borderRadius: 8,
        backgroundColor: "#195BFA",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 16,
    },

    verifyButtonText: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "700",
    },

    secondaryAction: {
        marginTop: 14,
        alignSelf: "flex-start",
    },

    secondaryActionText: {
        color: "#195BFA",
        fontSize: 13,
    },

    errorText: {
        color: "#DC2626",
        fontSize: 12,
        marginTop: 10,
    },

    changeAccount: {
        marginTop: 26,
        alignSelf: "flex-start",
    },

    changeAccountText: {
        color: "#195BFA",
        fontSize: 13,
    },

    developmentNotice: {
        marginTop: 12,
        padding: 12,
        borderRadius: 8,
        backgroundColor: "#EFF6FF",
        borderWidth: 1,
        borderColor: "#BFDBFE",
    },

    developmentNoticeText: {
        color: "#1E40AF",
        fontSize: 12,
        lineHeight: 18,
        fontWeight: "500",
    },

    footer: {
        textAlign: "center",
        color: "#8999B4",
        fontSize: 11,
        paddingBottom: 12,
    },
});
