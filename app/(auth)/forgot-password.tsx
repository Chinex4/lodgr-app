import React, { useMemo, useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { SafeAreaView } from "react-native-safe-area-context";

const PRIMARY = "#076D3A";

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const canSubmit = useMemo(() => {
    const v = email.trim();
    return v.length >= 5 && v.includes("@");
  }, [email]);

  const handleSend = async () => {
    if (!canSubmit || loading) return;

    try {
      setLoading(true);

      // TODO: call your API here:
      // await api.post("/auth/forgot-password", { email: email.trim() });

      // demo: pretend success
      await new Promise((r) => setTimeout(r, 600));

      Alert.alert(
        "Check your email",
        "We sent a reset code/link if the email exists."
      );

      // If your flow is code-based, go to reset screen with email prefilled:
      router.push({
        pathname: "/(auth)/reset-password" as any,
        params: { email: email.trim() },
      });
    } catch (e: any) {
      Alert.alert("Error", e?.message ?? "Could not send reset email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAwareScrollView
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Top back */}
        <View className=" pt-4">
          <Pressable
            onPress={() => router.back()}
            className="h-11 w-11 rounded-full bg-neutral-100 items-center justify-center"
          >
            <Ionicons name="chevron-back" size={22} color="#111" />
          </Pressable>
        </View>

        <View className=" pt-6">
          <Text
            className="text-[28px] text-[#076D3A]"
            style={{ fontFamily: "Satoshi-Bold" }}
          >
            Forgot password?
          </Text>

          <Text
            className="mt-2 text-[14px] leading-[20px] text-neutral-600"
            style={{ fontFamily: "Satoshi-Regular" }}
          >
            Enter the email on your account. We’ll send you a reset link or
            code.
          </Text>

          {/* Email */}
          <View className="mt-6 rounded-2xl border border-neutral-200 px-4 h-14 justify-center">
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email"
              placeholderTextColor="#9CA3AF"
              autoCapitalize="none"
              keyboardType="email-address"
              className="text-[15px] text-neutral-900"
              style={{ fontFamily: "Satoshi-Regular" }}
            />
          </View>

          {/* Button */}
          <Pressable
            onPress={handleSend}
            disabled={!canSubmit || loading}
            className={`mt-5 h-14 rounded-2xl items-center justify-center ${
              !canSubmit || loading ? "bg-neutral-300" : "bg-[#076D3A]"
            }`}
          >
            <Text
              className="text-white text-base"
              style={{ fontFamily: "Satoshi-Medium" }}
            >
              {loading ? "Sending..." : "Send reset link"}
            </Text>
          </Pressable>

          {/* Back to login */}
          <Pressable
            onPress={() => router.replace("/(auth)/login" as any)}
            className="mt-4 items-center"
          >
            <Text
              className="text-[14px] text-neutral-700"
              style={{ fontFamily: "Satoshi-Regular" }}
            >
              Remember your password?{" "}
              <Text
                className="underline text-neutral-900"
                style={{ fontFamily: "Satoshi-Medium" }}
              >
                Log in
              </Text>
            </Text>
          </Pressable>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
