
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import styles from "../styles/landingStyles";
import { useRouter } from "expo-router";

import AppButton from "../components/ui/AppButton";

export default function LandingScreen() {
  const router = useRouter();

  const handleLogin = () => {
    router.push("/login");
  };

  const handleSignup = () => {
    router.push("/signup");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <LinearGradient
        colors={["#EDF5FF", "#FFFFFF", "#FFFFFF"]}
        locations={[0, 0.28, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.container}>
        {/* Brand */}
        <View style={styles.header}>
          <Text style={styles.logo}>ParkD</Text>
        </View>

        {/* Main headline */}
        <View style={styles.hero}>
          <Text style={styles.headline}>
            Park{"\n"}
            anywhere.{"\n"}
            Host{"\n"}
            everywhere.
          </Text>

          <Text style={styles.description}>
            Find a spot in seconds, or turn your
            {" "}empty driveway into everyday income.
          </Text>
        </View>

        {/* Bottom actions */}
        <View style={styles.bottomSection}>
          <View style={styles.buttons}>
            <AppButton
              title="Log in"
              onPress={handleLogin}
              variant="primary"
            />

            <AppButton
              title="Sign up"
              onPress={handleSignup}
              variant="secondary"
            />
          </View>

          <Text style={styles.footer}>
            © 2026 ParkD. All rights reserved.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}