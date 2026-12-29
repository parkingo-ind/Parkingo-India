
import React, { useState } from "react";
import {
  View,
  Text,
  StatusBar,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Alert,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import AppInput from "../components/ui/AppInput";
import AppButton from "../components/ui/AppButton";
import GoogleButton from "../components/ui/GoogleButton";

import { authStyles } from "../styles/authStyles";
import { colors } from "../styles/colors";
import { typography } from "../styles/typography";
import { spacing } from "../styles/spacing";

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const handleLogin = () => {
    const nextErrors = {
      email: "",
      password: "",
    };

    if (!email.trim()) {
      nextErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      nextErrors.email = "Enter a valid email";
    }

    if (!password) {
      nextErrors.password = "Password is required";
    }

    setErrors(nextErrors);

    if (nextErrors.email || nextErrors.password) return;

    Alert.alert(
      "ParkD",
      "Authentication will be connected in the next stage."
    );
  };

  return (
    <SafeAreaView style={authStyles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <LinearGradient
        colors={[
          colors.backgroundSecondary,
          colors.background,
          colors.background,
        ]}
        locations={[0, 0.28, 1]}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        }}
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={authStyles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Heading */}
          <View style={authStyles.header}>
            <Text style={authStyles.heading}>
              Welcome{"\n"}back
            </Text>

            <Text style={authStyles.subtitle}>
              Sign in to find or list a spot
            </Text>
          </View>

          {/* Login form */}
          <View style={authStyles.form}>
            <AppInput
              label="Email"
              placeholder="you@example.com"
              value={email}
              onChangeText={(value) => {
                setEmail(value);
                setErrors((prev) => ({
                  ...prev,
                  email: "",
                }));
              }}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              error={errors.email}
            />

            <AppInput
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChangeText={(value) => {
                setPassword(value);
                setErrors((prev) => ({
                  ...prev,
                  password: "",
                }));
              }}
              secure
              autoComplete="current-password"
              error={errors.password}
            />

            <Pressable
              style={{
                alignSelf: "flex-end",
                marginTop: -4,
              }}
              onPress={() =>
                Alert.alert(
                  "Forgot password",
                  "Password recovery will be available soon."
                )
              }
            >
              <Text
                style={{
                  fontSize: 13,
                  color: colors.primary,
                  fontWeight: "600",
                }}
              >
                Forgot password?
              </Text>
            </Pressable>

            <AppButton
              title="Sign in"
              onPress={handleLogin}
            />
          </View>

          {/* Divider */}
          <View style={authStyles.divider}>
            <View style={authStyles.dividerLine} />

            <Text style={authStyles.dividerText}>
              OR
            </Text>

            <View style={authStyles.dividerLine} />
          </View>

          {/* Google login */}
          <GoogleButton
            onPress={() =>
              Alert.alert(
                "Google",
                "Google authentication coming soon."
              )
            }
          />

          {/* Signup navigation */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: 4,
              marginTop: spacing.xxxl,
            }}
          >
            <Text
              style={{
                fontSize: 13,
                color: colors.textSecondary,
              }}
            >
              Don't have an account?
            </Text>

            <Pressable
              onPress={() => router.push("/signup")}
              accessibilityRole="link"
            >
              <Text
                style={{
                  fontSize: 13,
                  color: colors.primary,
                  fontWeight: "700",
                }}
              >
                Sign up
              </Text>
            </Pressable>
          </View>
        </ScrollView>

        {/* Footer */}
        <Text style={authStyles.footer}>
          © 2026 ParkD. All rights reserved.
        </Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
