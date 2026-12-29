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
    ActivityIndicator,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import AppInput from "../components/ui/AppInput";
import AppButton from "../components/ui/AppButton";
import OtpInput from "../components/ui/OtpInput";
import InfoBanner from "../components/ui/InfoBanner";

import { supabase } from "../lib/supabase";
import { verifyPhoneStyles as styles } from "../styles/verifyPhoneStyles";