import React, { useRef } from "react";
import {
    View,
    TextInput,
    StyleSheet,
    NativeSyntheticEvent,
    TextInputKeyPressEvent,
} from "react-native";

interface OtpInputProps {
    value: string;
    onChange: (value: string) => void;
    length?: number;
    disabled?: boolean;
}

type OtpTextInputRef = {
    focus: () => void;
    blur: () => void;
};

export default function OtpInput({
    value,
    onChange,
    length = 6,
    disabled = false,
}: OtpInputProps) {
    const inputRefs = useRef<Array<OtpTextInputRef | null>>([]);

    const handleChange = (text: string, index: number) => {
        const digits = text.replace(/\D/g, "");

        if (!digits) {
            const updated = value.split("");
            updated[index] = "";
            onChange(updated.join("").slice(0, length));
            return;
        }

        const updated = Array.from(
            { length },
            (_, i) => value[i] || ""
        );

        const pastedDigits = digits.slice(0, length - index).split("");

        pastedDigits.forEach((digit, i) => {
            updated[index + i] = digit;
        });

        onChange(updated.join(""));

        const nextIndex = index + pastedDigits.length;

        if (nextIndex < length) {
            inputRefs.current[nextIndex]?.focus();
        } else {
            inputRefs.current[length - 1]?.blur();
        }
    };

    const handleKeyPress = (
        event: NativeSyntheticEvent<TextInputKeyPressEvent>,
        index: number
    ) => {
        if (event.nativeEvent.key !== "Backspace") {
            return;
        }

        const updated = Array.from(
            { length },
            (_, i) => value[i] || ""
        );

        if (updated[index]) {
            updated[index] = "";
            onChange(updated.join(""));
        } else if (index > 0) {
            updated[index - 1] = "";
            onChange(updated.join(""));
            inputRefs.current[index - 1]?.focus();
        }
    };

    return (
        <View style={styles.container}>
            {Array.from({ length }, (_, index) => {
                const digit = value[index] || "";
                const isFilled = Boolean(digit);

                return (
                    <TextInput
                        key={index}
                        ref={(ref) => {
                            inputRefs.current[index] = ref;
                        }}
                        style={[
                            styles.input,
                            isFilled && styles.filled,
                        ]}
                        value={digit}
                        onChangeText={(text) => handleChange(text, index)}
                        onKeyPress={(event) =>
                            handleKeyPress(event, index)
                        }
                        keyboardType="number-pad"
                        maxLength={length}
                        editable={!disabled}
                        selectTextOnFocus
                        textAlign="center"
                        caretHidden
                        accessibilityLabel={`Verification digit ${index + 1}`}
                    />
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 8,
        marginTop: 12,
        marginBottom: 20,
    },

    input: {
        flex: 1,
        minWidth: 0,
        height: 58,
        borderWidth: 1,
        borderColor: "#DCE5F2",
        borderRadius: 12,
        backgroundColor: "#FFFFFF",
        fontSize: 22,
        fontWeight: "600",
        color: "#172B4D",
        padding: 0,
    },

    filled: {
        borderColor: "#195BFA",
        backgroundColor: "#F4F8FF",
    },
});