import React, { useMemo, useState } from "react";
import {
  Alert,
  Pressable,
  Text,
  TextInput,
  View,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const PRIMARY = "#076D3A";

export default function ResetPasswordScreen() {
  const params = useLocalSearchParams<{ email?: string; token?: string }>();

  const [email, setEmail] = useState(params.email ?? "");
  const [codeOrToken, setCodeOrToken] = useState(params.token ?? "");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const canSubmit = useMemo(() => {
    const e = email.trim();
    const c = codeOrToken.trim();
    const p = password;
    const okEmail = e.includes("@") && e.length >= 5;
    const okCode = c.length >= 4; // adjust if your token length differs
    const okPass = p.length >= 8;
    const okMatch = p === confirm && confirm.length > 0;
    return okEmail && okCode && okPass && okMatch;
  }, [email, codeOrToken, password, confirm]);

  const handleReset = async () => {
    if (!canSubmit || loading) return;

    try {
      setLoading(true);

      // TODO: call your API here:
      // await api.post("/auth/reset-password", {
      //   email: email.trim(),
      //   token: codeOrToken.trim(),
      //   password,
      // });

      await new Promise((r) => setTimeout(r, 700));

      Alert.alert("Password updated", "You can now log in with your new password.");
      router.replace("/(auth)/login" as any);
    } catch (e: any) {
      Alert.alert("Error", e?.message ?? "Could not reset password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.select({ ios: "padding", android: undefined })}
    >
      {/* Top back */}
      <View className="px-5 pt-4">
        <Pressable
          onPress={() => router.back()}
          className="h-11 w-11 rounded-full bg-neutral-100 items-center justify-center"
        >
          <Ionicons name="chevron-back" size={22} color="#111" />
        </Pressable>
      </View>

      <View className="px-5 pt-6">
        <Text
          className="text-[28px] text-[#076D3A]"
          style={{ fontFamily: "Satoshi-Bold" }}
        >
          Reset password
        </Text>

        <Text
          className="mt-2 text-[14px] leading-[20px] text-neutral-600"
          style={{ fontFamily: "Satoshi-Regular" }}
        >
          Enter the code/link token you received and set a new password.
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

        {/* Code / Token */}
        <View className="mt-4 rounded-2xl border border-neutral-200 px-4 h-14 justify-center">
          <TextInput
            value={codeOrToken}
            onChangeText={setCodeOrToken}
            placeholder="Reset code / token"
            placeholderTextColor="#9CA3AF"
            autoCapitalize="none"
            className="text-[15px] text-neutral-900"
            style={{ fontFamily: "Satoshi-Regular" }}
          />
        </View>

        {/* Password */}
        <View className="mt-4 rounded-2xl border border-neutral-200 px-4 h-14 flex-row items-center">
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="New password"
            placeholderTextColor="#9CA3AF"
            secureTextEntry={!show}
            autoCapitalize="none"
            className="flex-1 text-[15px] text-neutral-900"
            style={{ fontFamily: "Satoshi-Regular" }}
          />
          <Pressable onPress={() => setShow((s) => !s)} className="pl-3 py-2">
            <Ionicons
              name={show ? "eye-off-outline" : "eye-outline"}
              size={22}
              color="#111"
            />
          </Pressable>
        </View>

        {/* Confirm */}
        <View className="mt-4 rounded-2xl border border-neutral-200 px-4 h-14 justify-center">
          <TextInput
            value={confirm}
            onChangeText={setConfirm}
            placeholder="Confirm new password"
            placeholderTextColor="#9CA3AF"
            secureTextEntry={!show}
            autoCapitalize="none"
            className="text-[15px] text-neutral-900"
            style={{ fontFamily: "Satoshi-Regular" }}
          />
        </View>

        {/* Button */}
        <Pressable
          onPress={handleReset}
          disabled={!canSubmit || loading}
          className={`mt-6 h-14 rounded-2xl items-center justify-center ${
            !canSubmit || loading ? "bg-neutral-300" : "bg-[#076D3A]"
          }`}
        >
          <Text
            className="text-white text-base"
            style={{ fontFamily: "Satoshi-Medium" }}
          >
            {loading ? "Updating..." : "Reset password"}
          </Text>
        </Pressable>

        <Pressable
          onPress={() => router.replace("/(auth)/forgot-password" as any)}
          className="mt-4 items-center"
        >
          <Text
            className="text-[14px] text-neutral-700"
            style={{ fontFamily: "Satoshi-Regular" }}
          >
            Didn’t get a code?{" "}
            <Text
              className="underline text-neutral-900"
              style={{ fontFamily: "Satoshi-Medium" }}
            >
              Send again
            </Text>
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}
