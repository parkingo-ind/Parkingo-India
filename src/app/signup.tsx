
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
    StyleSheet,
    ActivityIndicator,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import AppInput from "../components/ui/AppInput";
import AppButton from "../components/ui/AppButton";
import GoogleButton from "../components/ui/GoogleButton";
import TermsModal from "../components/ui/TermsModal";

import { supabase } from "../lib/supabase";
import { signupStyles as styles } from "../styles/signupStyles";

const TERMS_VERSION = "1.0";

export default function SignupScreen() {
    const router = useRouter();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [termsVisible, setTermsVisible] = useState(false);
    const [termsAccepted, setTermsAccepted] = useState(false);

    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleTermsAgree = () => {
        setTermsAccepted(true);
        setTermsVisible(false);
    };

    const handleContinue = async () => {
        const newErrors: Record<string, string> = {};

        if (!name.trim()) {
            newErrors.name = "Please enter your full name.";
        }

        if (!email.trim()) {
            newErrors.email = "Please enter your email address.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            newErrors.email = "Please enter a valid email address.";
        }

        if (!password) {
            newErrors.password = "Please enter a password.";
        } else if (password.length < 8) {
            newErrors.password = "Password must be at least 8 characters.";
        }

        if (password !== confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match.";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        if (!termsAccepted) {
            Alert.alert(
                "Terms and Conditions",
                "Please accept the Terms and Conditions to continue."
            );
            return;
        }

        setErrors({});
        setLoading(true);

        try {
            const { data, error } = await supabase.auth.signUp({
                email: email.trim().toLowerCase(),
                password,
                options: {
                    data: {
                        full_name: name.trim(),
                        terms_accepted: true,
                        terms_accepted_at: new Date().toISOString(),
                        terms_version: TERMS_VERSION,
                    },
                },
            });

            if (error) {
                throw error;
            }

            if (!data.user || !data.session) {
                throw new Error(
                    "Account created, but no active session was returned. Check your Supabase email confirmation settings."
                );
            }

            console.log("ParkD signup successful:", data.user.id);

            router.replace("/verify-phone");
        } catch (error: any) {
            console.error("Signup error:", error);

            Alert.alert(
                "Signup failed",
                error.message || "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };


    const handleGoogleSignup = async () => {
        Alert.alert(
            "Google signup",
            "Google OAuth will be connected separately. Phone verification will follow once Google sign-in is complete."
        );
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" />

            <LinearGradient
                colors={["#EDF5FF", "#FFFFFF", "#FFFFFF"]}
                locations={[0, 0.28, 1]}
                style={StyleSheet.absoluteFill}
            />

            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : undefined}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    {/* Heading */}
                    <View style={styles.header}>
                        <Text style={styles.heading}>
                            Create{"\n"}account
                        </Text>

                        <Text style={styles.subtitle}>
                            Join ParkD to find or list a spot
                        </Text>
                    </View>

                    {/* Signup Form */}
                    <View style={styles.form}>
                        <AppInput
                            label="Full name"
                            placeholder="Enter Name"
                            value={name}
                            onChangeText={setName}
                            autoCapitalize="words"
                            autoComplete="name"
                            error={errors.name}
                        />

                        <AppInput
                            label="Email"
                            placeholder="you@example.com"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoComplete="email"
                            error={errors.email}
                        />

                        <AppInput
                            label="Password"
                            placeholder="Create a password"
                            value={password}
                            onChangeText={setPassword}
                            secure
                            autoComplete="new-password"
                            error={errors.password}
                        />

                        <AppInput
                            label="Confirm password"
                            placeholder="Confirm your password"
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
                            secure
                            autoComplete="new-password"
                            error={errors.confirmPassword}
                        />
                    </View>

                    {/* Terms and Conditions */}
                    <View style={styles.termsRow}>
                        <Text style={styles.termsText}>
                            By continuing, you agree to our{" "}
                        </Text>

                        <Pressable
                            onPress={() => setTermsVisible(true)}
                            accessibilityRole="button"
                            accessibilityLabel="Read Terms and Conditions"
                        >
                            <Text style={styles.termsLink}>
                                Terms & Conditions
                            </Text>
                        </Pressable>

                        {termsAccepted && (
                            <Text
                                style={styles.acceptedTick}
                                accessibilityLabel="Terms accepted"
                            >
                                ✓
                            </Text>
                        )}
                    </View>

                    {/* Continue */}
                    <AppButton
                        title={loading ? "Creating account..." : "Continue"}
                        onPress={handleContinue}
                        disabled={!termsAccepted || loading}
                    />

                    {loading && (
                        <ActivityIndicator
                            color="#195BFA"
                            style={{ marginTop: 12 }}
                        />
                    )}

                    {/* Divider */}
                    <View style={styles.divider}>
                        <View style={styles.line} />
                        <Text style={styles.or}>OR</Text>
                        <View style={styles.line} />
                    </View>

                    {/* Google Signup */}
                    <GoogleButton
                        disabled={!termsAccepted || loading}
                        onPress={handleGoogleSignup}
                    />

                    <Text style={styles.googleHint}>
                        Accept the Terms & Privacy Policy above to continue
                    </Text>

                    {/* Login Navigation */}
                    <View style={styles.loginRow}>
                        <Text style={styles.bottomText}>
                            Already have an account?
                        </Text>

                        <Pressable onPress={() => router.replace("/login")}>
                            <Text style={styles.link}>Log in</Text>
                        </Pressable>
                    </View>
                </ScrollView>

                <Text style={styles.footer}>
                    © 2026 ParkD. All rights reserved.
                </Text>
            </KeyboardAvoidingView>

            {/* Terms and Privacy Modal */}
            <TermsModal
                visible={termsVisible}
                onClose={() => setTermsVisible(false)}
                onAgree={handleTermsAgree}
            />
        </SafeAreaView>
    );
}
