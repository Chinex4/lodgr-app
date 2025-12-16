import React from "react";
import { Text, TextInput, View } from "react-native";

export function FormField({ label, error, right, ...props }: any) {
  return (
    <View className="mb-4">
      {!!label && (
        <Text
          className="mb-2 text-neutral-700"
          style={{ fontFamily: "Satoshi-Medium" }}
        >
          {label}
        </Text>
      )}

      <View
        className={`h-14 rounded-2xl border px-4 flex-row items-center ${error ? "border-red-400" : "border-neutral-300"}`}
      >
        <TextInput
          {...props}
          placeholderTextColor="#9CA3AF"
          className="flex-1 text-[15px] text-neutral-900"
          style={{ fontFamily: "Satoshi-Regular" }}
        />
        {right}
      </View>

      {!!error && (
        <Text
          className="mt-1 text-[12px] text-red-500"
          style={{ fontFamily: "Satoshi-Regular" }}
        >
          {error}
        </Text>
      )}
    </View>
  );
}
