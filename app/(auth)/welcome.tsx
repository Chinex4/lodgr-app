import React from "react";
import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

export default function WelcomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAwareScrollView
        contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 20 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 justify-center">
          <View className="items-center mb-6">
            <View className="h-16 w-16 rounded-2xl bg-neutral-100 items-center justify-center">
              <Ionicons name="home-outline" size={26} color="#076D3A" />
            </View>
          </View>

          <Text
            className="text-[28px] text-center text-[#076D3A]"
            style={{ fontFamily: "Satoshi-Bold" }}
          >
            Welcome to Lodgr
          </Text>

          <Text
            className="mt-2 text-center text-[14px] leading-[20px] text-neutral-600"
            style={{ fontFamily: "Satoshi-Regular" }}
          >
            Find trusted stays, earn rewards, and feel at home wherever you go.
          </Text>

          <View className="mt-10">
            <Pressable
              onPress={() => router.push("/(auth)/signup")}
              className="h-14 rounded-full border border-neutral-300 flex-row items-center justify-center gap-3"
            >
              <Ionicons name="mail-outline" size={20} />
              <Text style={{ fontFamily: "Satoshi-Medium" }}>
                Sign up with mail
              </Text>
            </Pressable>

            <Pressable className="mt-4 h-14 rounded-full border border-neutral-300 flex-row items-center justify-center gap-3">
              <Ionicons name="logo-google" size={20} />
              <Text style={{ fontFamily: "Satoshi-Medium" }}>
                Sign up with Google
              </Text>
            </Pressable>

            <Pressable className="mt-4 h-14 rounded-full border border-neutral-300 flex-row items-center justify-center gap-3">
              <Ionicons name="logo-apple" size={20} />
              <Text style={{ fontFamily: "Satoshi-Medium" }}>
                Sign up with Apple
              </Text>
            </Pressable>

            <Pressable className="mt-4 h-14 rounded-full border border-neutral-300 flex-row items-center justify-center gap-3">
              <Ionicons name="logo-facebook" size={20} color="#1877F2" />
              <Text style={{ fontFamily: "Satoshi-Medium" }}>
                Sign up with Facebook
              </Text>
            </Pressable>

            <View className="my-6 flex-row items-center gap-3">
              <View className="flex-1 h-px bg-neutral-300" />
              <Text className="text-neutral-500">Or</Text>
              <View className="flex-1 h-px bg-neutral-300" />
            </View>

            <Pressable
              onPress={() => router.push("/(auth)/login")}
              className="h-14 rounded-2xl bg-[#076D3A] items-center justify-center"
            >
              <Text
                className="text-white text-base"
                style={{ fontFamily: "Satoshi-Medium" }}
              >
                Log in to my account
              </Text>
            </Pressable>
          </View>
        </View>

        <Text
          className="text-center text-xs text-neutral-500 mb-6"
          style={{ fontFamily: "Satoshi-Regular" }}
        >
          By continuing, you agree to Lodgr’s{" "}
          <Text className="font-semibold text-neutral-700">
            Terms of Service
          </Text>{" "}
          and{" "}
          <Text className="font-semibold text-neutral-700">
            Privacy Policy
          </Text>
        </Text>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
