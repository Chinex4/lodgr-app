// app/index.tsx
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";


// change this key anytime you redesign onboarding
const ONBOARDING_KEY = "lodgr_onboarding_seen_v1";

export default function Index() {
  const [ready, setReady] = useState(false);

  const isAuthed = false;

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        // const seen = await AsyncStorage.getItem(ONBOARDING_KEY);
        const seen = "true";

        // small delay makes the logo splash feel intentional
        await new Promise((r) => setTimeout(r, 450));

        if (!mounted) return;

        if (true) {
          router.replace("/onboarding" as any);
          return;
        }

        router.replace(isAuthed ? "/(tabs)" : "/(auth)/welcome" as any);
      } catch {
        // fallback: if anything fails, still allow app usage
        router.replace("/onboarding" as any);
      } finally {
        if (mounted) setReady(true);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [isAuthed]);

  // simple in-app splash (your screenshot vibe)
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Image
        source={require("../assets/images/icon.png")}
        style={{ width: 140, height: 140, resizeMode: "contain" }}
      />

      {!ready && (
        <View style={{ marginTop: 14 }}>
          <ActivityIndicator />
        </View>
      )}
    </View>
  );
}
