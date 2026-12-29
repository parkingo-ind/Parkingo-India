
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  TextInputProps,
} from "react-native";

type AppInputProps = TextInputProps & {
  label: string;
  error?: string;
  secure?: boolean;
};

export default function AppInput({
  label,
  error,
  secure = false,
  ...props
}: AppInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <View
        style={[
          styles.inputWrapper,
          error ? styles.inputError : null,
        ]}
      >
        <TextInput
          {...props}
          style={styles.input}
          placeholderTextColor="#94A3B8"
          secureTextEntry={secure && !showPassword}
          autoCapitalize={
            secure ? "none" : props.autoCapitalize
          }
        />

        {secure && (
          <Pressable
            onPress={() => setShowPassword(!showPassword)}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={
              showPassword ? "Hide password" : "Show password"
            }
          >
            <Text style={styles.toggle}>
              {showPassword ? "Hide" : "Show"}
            </Text>
          </Pressable>
        )}
      </View>

      {error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: 8,
  },

  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#000000",
  },

  inputWrapper: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: "#D5DFEF",
    borderRadius: 8,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: "#111827",
    paddingVertical: 11,
  },

  toggle: {
    color: "#8494AE",
    fontSize: 13,
    fontWeight: "500",
    paddingLeft: 10,
  },

  inputError: {
    borderColor: "#DC2626",
  },

  errorText: {
    color: "#DC2626",
    fontSize: 12,
  },
});
