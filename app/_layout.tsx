import "react-native-gesture-handler";
import React, { useEffect } from "react";
import { Appearance, Platform, View } from "react-native";
import { Slot } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";
import Toast from "react-native-toast-message";
import "@/global.css"
import { GestureHandlerRootView } from "react-native-gesture-handler";


export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "Satoshi-Regular": require("../assets/fonts/Satoshi-Regular.otf"),
    "Satoshi-Black": require("../assets/fonts/Satoshi-Black.otf"),
    "Satoshi-BlackItalic": require("../assets/fonts/Satoshi-BlackItalic.otf"),
    "Satoshi-Italic": require("../assets/fonts/Satoshi-Italic.otf"),
    "Satoshi-Medium": require("../assets/fonts/Satoshi-Medium.otf"),
    "Satoshi-MediumItalic": require("../assets/fonts/Satoshi-MediumItalic.otf"),
    "Satoshi-Light": require("../assets/fonts/Satoshi-Light.otf"),
    "Satoshi-Bold": require("../assets/fonts/Satoshi-Bold.otf"),
  });


  useEffect(() => {
    (async () => {
      try {
        if (!fontsLoaded) return;

      } catch {
        // no-op
      } finally {
        SplashScreen.hideAsync().catch(() => {});
      }
    })();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
      <View style={{ flex: 1 }}>
        <Slot />
        <Toast
          topOffset={Platform.select({ ios: 60, android: 40 })}
          visibilityTime={2500}
        />
      </View>
  );
}
