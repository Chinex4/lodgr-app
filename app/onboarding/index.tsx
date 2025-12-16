// app/onboarding.tsx
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import React, { useMemo, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");
const ONBOARDING_KEY = "lodgr_onboarding_seen_v1";

type Slide = {
  key: string;
  title: string;
  body: string;
  image: any;
};

export default function Onboarding() {
  const listRef = useRef<FlatList>(null);
  const [index, setIndex] = useState(0);

  const slides: Slide[] = useMemo(
    () => [
      {
        key: "stay",
        title: "Find the perfect place to stay",
        body: "Search by name or location. See photos, amenities, and clear pricing before you book.",
        image: require("../../assets/images/onb1.png"),
      },
      {
        key: "earn",
        title: "Stay more. Spend less. Earn points.",
        body: "Every booking earns rewards you can redeem on your next stay.",
        image: require("../../assets/images/onb2.png"),
      },
      {
        key: "host",
        title: "Got a space? Make it earn.",
        body: "List your property, get bookings, and manage everything from your dashboard.",
        image: require("../../assets/images/onb3.png"),
      },
      {
        key: "secure",
        title: "Secure bookings. Smooth check-ins. Trusted reviews.",
        body: "Pay safely, check in with ease, and rely on verified reviews from real stays.",
        image: require("../../assets/images/onb4.png"),
      },
    ],
    []
  );

  const isLast = index === slides.length - 1;

  const finish = async (mode: "auth" | "guest") => {
    await AsyncStorage.setItem(ONBOARDING_KEY, "true");
    if (mode === "guest") router.replace("/(tabs)");
    else router.replace("/(auth)/welcome" as any);
  };

  const onMomentumEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const i = Math.round(e.nativeEvent.contentOffset.x / width);
    setIndex(i);
  };

  const goNext = () => {
    if (isLast) return;
    listRef.current?.scrollToIndex({ index: index + 1, animated: true });
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Top actions */}
      <View className="px-5 pt-2 items-end">
        {!isLast && (
          <Pressable onPress={() => finish("auth")} className="py-2 px-2">
            <Text className="text-base text-neutral-700">Skip</Text>
          </Pressable>
        )}
      </View>

      <FlatList
        ref={listRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.key}
        onMomentumScrollEnd={onMomentumEnd}
        renderItem={({ item }) => (
          <View style={{ width }} className="px-5">
            <View className="rounded-[28px] overflow-hidden bg-neutral-100 h-[420px]">
              <Image
                source={item.image}
                className="w-full h-full"
                resizeMode="cover"
              />
            </View>

            <View className="pt-7">
              <Text
                className="text-[28px] leading-[34px] text-[#076D3A] text-center"
                style={{ fontFamily: "Satoshi-Bold" }}
              >
                {item.title}
              </Text>

              <Text
                className="mt-3 text-[14px] leading-[20px] text-neutral-600 text-center"
                style={{ fontFamily: "Satoshi-Regular" }}
              >
                {item.body}
              </Text>
            </View>
          </View>
        )}
      />

      {/* dots */}
      <View className="flex-row items-center justify-center gap-2 pb-4">
        {slides.map((_, i) => {
          const active = i === index;
          return (
            <View
              key={i}
              className={`h-2 rounded-full ${
                active ? "w-8 bg-[#076D3A]" : "w-2 bg-neutral-300"
              }`}
            />
          );
        })}
      </View>

      {/* actions */}
      <View className="px-5 pb-6">
        <Pressable
          onPress={() => (isLast ? finish("auth") : goNext())}
          className="h-14 rounded-2xl bg-[#076D3A] items-center justify-center"
        >
          <Text
            className="text-white text-base"
            style={{ fontFamily: "Satoshi-Medium" }}
          >
            {isLast ? "Get Started" : "Next"}
          </Text>
        </Pressable>

        {isLast && (
          <Pressable
            onPress={() => finish("guest")}
            className="mt-3 h-14 rounded-2xl bg-neutral-100 items-center justify-center"
          >
            <Text
              className="text-neutral-800 text-base"
              style={{ fontFamily: "Satoshi-Medium" }}
            >
              Continue as Guest
            </Text>
          </Pressable>
        )}
      </View>
    </SafeAreaView>
  );
}
