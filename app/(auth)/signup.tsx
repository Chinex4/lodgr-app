import React, { useMemo, useRef, useState } from "react";
import { Pressable, Text, View, Platform, TextInput } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Picker } from "@react-native-picker/picker";

import { FormField } from "../../components/FormField";

import { showError, showSuccess } from "@/components/ui/toast";
import { Image } from "react-native";
import CountryCodeModal from "@/components/CountryCodeModal";

type SignupValues = {
  fullName: string;
  email: string;
  phone: string;
  gender: "male" | "female" | "other" | "";
  dob: Date | null;
  password: string;
  confirmPassword: string;
};

const sixteenYearsAgo = () => {
  const d = new Date();
  d.setFullYear(d.getFullYear() - 16);
  return d;
};

const schema: yup.ObjectSchema<SignupValues> = yup.object({
  fullName: yup
    .string()
    .min(2, "Enter your full name")
    .required("Full name is required"),
  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required"),
  phone: yup
    .string()
    .min(6, "Enter a valid phone number")
    .required("Phone is required"),
  gender: yup
    .mixed<SignupValues["gender"]>()
    .oneOf(["male", "female", "other"], "Select gender")
    .required("Gender is required"),
  dob: yup
    .date()
    .nullable()
    .required("Date of birth is required")
    .max(sixteenYearsAgo(), "You must be at least 16 years old"),
  password: yup
    .string()
    .min(8, "Minimum 8 characters")
    .required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords do not match")
    .required("Confirm your password"),
});

export default function SignupScreen() {
  const [show, setShow] = useState(false);
  const [showDobPicker, setShowDobPicker] = useState(false);

  const [country, setCountry] = useState({
    name: "Nigeria",
    code: "NG",
    dial_code: "+234",
    flag: "🇳🇬",
  });

  const openSheetRef = useRef<(() => void) | null>(null);

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignupValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      gender: "",
      dob: null,
      password: "",
      confirmPassword: "",
    },
    mode: "onTouched",
  });

  const dob = watch("dob");

  const dobLabel = useMemo(() => {
    if (!dob) return "";
    return dob.toLocaleDateString();
  }, [dob]);

  const onSubmit = async (values: SignupValues) => {
    try {
      const payload = {
        ...values,
        country_code: country.dial_code,
        dob: values.dob?.toISOString().slice(0, 10),
      };

      // TODO: call your API:
      // await api.post("/auth/register", payload);

      await new Promise((r) => setTimeout(r, 700));
      showSuccess("Account created", "Welcome to Lodgr");

      router.replace("/(tabs)");
    } catch (e: any) {
      showError("Signup failed", e?.message ?? "Please try again");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAwareScrollView
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 28 }}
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
            source={require("../../assets/images/signup.png")}
            style={{ width: "100%", height: 260 }}
            resizeMode="contain"
          />
        </View>

        {/* Header */}
        <View className="mt-6 rounded-3xl bg-neutral-100 p-5">
          <Text
            className="text-[26px] text-[#076D3A]"
            style={{ fontFamily: "Satoshi-Bold" }}
          >
            Create your account!
          </Text>
          <Text
            className="mt-2 text-[14px] text-neutral-600"
            style={{ fontFamily: "Satoshi-Regular" }}
          >
            Book stays, earn points, and manage everything in one place.
          </Text>
        </View>

        <View className="mt-6">
          {/* Full name */}
          <Controller
            control={control}
            name="fullName"
            render={({ field: { onChange, value } }) => (
              <FormField
                label="Full Name"
                value={value}
                onChangeText={onChange}
                placeholder="Enter your full name"
                error={errors.fullName?.message}
              />
            )}
          />

          {/* Email */}
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, value } }) => (
              <FormField
                label="Email"
                value={value}
                onChangeText={onChange}
                placeholder="Enter your email"
                autoCapitalize="none"
                keyboardType="email-address"
                error={errors.email?.message}
              />
            )}
          />

          {/* Phone with country code */}
          {/* Phone with country code */}
          <Text
            className="mb-2 text-neutral-700"
            style={{ fontFamily: "Satoshi-Medium" }}
          >
            Phone Number
          </Text>

          <View
            className={`h-14 rounded-2xl border px-4 flex-row items-center ${errors.phone ? "border-red-400" : "border-neutral-300"}`}
          >
            <Pressable
              onPress={() => openSheetRef.current?.()}
              className="flex-row items-center pr-3 mr-3 border-r border-neutral-200"
            >
              <Text className="text-[16px] mr-2">{country.flag}</Text>
              <Text
                style={{ fontFamily: "Satoshi-Bold" }}
                className="text-[14px] text-neutral-900"
              >
                {country.dial_code}
              </Text>
              <Ionicons
                name="chevron-down"
                size={16}
                color="#111"
                style={{ marginLeft: 6 }}
              />
            </Pressable>

            <Controller
              control={control}
              name="phone"
              render={({ field: { onChange, value } }) => (
                <TextInput
                  value={value}
                  onChangeText={onChange}
                  placeholder="8012345678"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="phone-pad"
                  className="flex-1 text-[15px] text-neutral-900"
                  style={{ fontFamily: "Satoshi-Regular" }}
                />
              )}
            />
          </View>

          {!!errors.phone?.message && (
            <Text
              className="mt-1 text-[12px] text-red-500"
              style={{ fontFamily: "Satoshi-Regular" }}
            >
              {errors.phone.message}
            </Text>
          )}

          {/* Gender */}
          <Text
            className="mt-4 mb-2 text-neutral-700"
            style={{ fontFamily: "Satoshi-Medium" }}
          >
            Gender
          </Text>

          <View
            className={`h-14 rounded-2xl border px-2 justify-center ${errors.gender ? "border-red-400" : "border-neutral-300"}`}
          >
            <Controller
              control={control}
              name="gender"
              render={({ field: { onChange, value } }) => (
                <Picker selectedValue={value} onValueChange={onChange}>
                  <Picker.Item label="Select gender" value="" />
                  <Picker.Item label="Male" value="male" />
                  <Picker.Item label="Female" value="female" />
                  <Picker.Item label="Other" value="other" />
                </Picker>
              )}
            />
          </View>

          {!!errors.gender?.message && (
            <Text
              className="mt-1 text-[12px] text-red-500"
              style={{ fontFamily: "Satoshi-Regular" }}
            >
              {errors.gender.message}
            </Text>
          )}

          {/* DOB */}
          <Pressable onPress={() => setShowDobPicker(true)} className="mt-4">
            <FormField
              label="Date of Birth"
              value={dobLabel}
              placeholder="Select date of birth"
              editable={false}
              error={errors.dob?.message}
              right={<Ionicons name="calendar-outline" size={20} />}
            />
          </Pressable>

          {showDobPicker && (
            <DateTimePicker
              value={dob ?? sixteenYearsAgo()}
              mode="date"
              display={Platform.OS === "ios" ? "spinner" : "default"}
              maximumDate={sixteenYearsAgo()}
              onChange={(_, date) => {
                setShowDobPicker(false);
                if (date) setValue("dob", date, { shouldValidate: true });
              }}
            />
          )}

          {/* Password */}
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, value } }) => (
              <FormField
                label="Password"
                value={value}
                onChangeText={onChange}
                placeholder="Create a password"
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

          {/* Confirm password */}
          <Controller
            control={control}
            name="confirmPassword"
            render={({ field: { onChange, value } }) => (
              <FormField
                label="Confirm Password"
                value={value}
                onChangeText={onChange}
                placeholder="Re-enter password"
                secureTextEntry={!show}
                autoCapitalize="none"
                error={errors.confirmPassword?.message}
              />
            )}
          />

          <Pressable
            onPress={handleSubmit(onSubmit)}
            disabled={isSubmitting}
            className={`mt-3 h-14 rounded-2xl items-center justify-center ${isSubmitting ? "bg-neutral-300" : "bg-[#076D3A]"}`}
          >
            <Text
              className="text-white text-base"
              style={{ fontFamily: "Satoshi-Medium" }}
            >
              {isSubmitting ? "Creating..." : "Sign Up"}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => router.replace("/(auth)/login")}
            className="mt-4 items-center"
          >
            <Text
              style={{ fontFamily: "Satoshi-Regular" }}
              className="text-neutral-700"
            >
              Already have an account?{" "}
              <Text
                className="underline text-neutral-900"
                style={{ fontFamily: "Satoshi-Medium" }}
              >
                Log In
              </Text>
            </Text>
          </Pressable>
        </View>

        {/* Bottom sheet */}
        <CountryCodeModal
          openRef={openSheetRef as any}
          onSelect={(item) => setCountry(item)}
        />
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
