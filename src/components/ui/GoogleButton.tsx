
import React from "react";
import { Pressable, Text, StyleSheet, View } from "react-native";

type GoogleButtonProps = {
  onPress: () => void;
  disabled?: boolean;
};

export default function GoogleButton({
  onPress,
  disabled = false,
}: GoogleButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <View style={styles.content}>
        <Text style={styles.google}>G</Text>
        <Text style={styles.text}>Continue with Google</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 48,
    borderWidth: 1,
    borderColor: "#D5DFEF",
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  google: {
    fontSize: 19,
    fontWeight: "900",
    color: "#4285F4",
  },
  text: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  pressed: {
    opacity: 0.7,
  },
  disabled: {
    opacity: 0.5,
  },
});
