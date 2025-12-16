import React, { useState } from "react";
import { Image, Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { FormField } from "../../components/FormField";
import { showError, showSuccess } from "@/components/ui/toast";

type LoginValues = { email: string; password: string };

const schema = yup.object({
  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required"),
  password: yup
    .string()
    .min(6, "Password is too short")
    .required("Password is required"),
});

export default function LoginScreen() {
  const [show, setShow] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: yupResolver(schema),
    defaultValues: { email: "", password: "" },
    mode: "onTouched",
  });

  const onSubmit = async (values: LoginValues) => {
    try {
      await new Promise((r) => setTimeout(r, 600));
      showSuccess("Welcome back", "Login successful");
      router.replace("/(tabs)");
    } catch (e: any) {
      showError("Login failed", e?.message ?? "Please try again");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAwareScrollView
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Back */}
        <Pressable
          onPress={() => router.back()}
          className="mt-2 h-11 w-11 rounded-full bg-neutral-100 items-center justify-center"
        >
          <Ionicons name="chevron-back" size={22} />
        </Pressable>

        {/* HERO IMAGE */}
        <View className="mt-4 rounded-3xl overflow-hidden bg-neutral-100">
          <Image
            source={require("../../assets/images/signin.png")}
            style={{ width: "100%", height: 260 }}
            resizeMode="contain"
          />
        </View>

        <Text
          className="mt-6 text-[26px] text-center text-[#076D3A]"
          style={{ fontFamily: "Satoshi-Bold" }}
        >
          Welcome back!
        </Text>

        <Text
          className="mt-2 text-center text-[14px] text-neutral-600"
          style={{ fontFamily: "Satoshi-Regular" }}
        >
          Log in to continue booking and managing your stays.
        </Text>

        <View className="mt-6">
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, value } }) => (
              <FormField
                value={value}
                onChangeText={onChange}
                placeholder="Email"
                keyboardType="email-address"
                autoCapitalize="none"
                error={errors.email?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, value } }) => (
              <FormField
                value={value}
                onChangeText={onChange}
                placeholder="Password"
                secureTextEntry={!show}
                autoCapitalize="none"
                error={errors.password?.message}
                right={
                  <Pressable
                    onPress={() => setShow((s) => !s)}
                    className="pl-3 py-2"
                  >
                    <Ionicons
                      name={show ? "eye-off-outline" : "eye-outline"}
                      size={22}
                    />
                  </Pressable>
                }
              />
            )}
          />

          <Pressable
            onPress={() => router.push("/(auth)/forgot-password")}
            className="items-end -mt-2 mb-4"
          >
            <Text
              className="text-[13px] text-[#076D3A]"
              style={{ fontFamily: "Satoshi-Medium" }}
            >
              Forgot password?
            </Text>
          </Pressable>

          <Pressable
            onPress={handleSubmit(onSubmit)}
            disabled={isSubmitting}
            className={`h-14 rounded-2xl items-center justify-center ${isSubmitting ? "bg-neutral-300" : "bg-[#076D3A]"}`}
          >
            <Text
              className="text-white text-base"
              style={{ fontFamily: "Satoshi-Medium" }}
            >
              {isSubmitting ? "Logging in..." : "Login"}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => router.replace("/(auth)/signup")}
            className="mt-4 items-center"
          >
            <Text
              style={{ fontFamily: "Satoshi-Regular" }}
              className="text-neutral-700"
            >
              Don’t have an account?{" "}
              <Text
                className="underline text-neutral-900"
                style={{ fontFamily: "Satoshi-Medium" }}
              >
                Sign up
              </Text>
            </Text>
          </Pressable>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
