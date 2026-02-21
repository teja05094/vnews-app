import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { AudioProvider } from "../src/context/AudioContext";
import FloatingPlayer from "../src/components/FloatingPlayer";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useEffect(() => {
    const prepare = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 1200));
      } finally {
        await SplashScreen.hideAsync();
      }
    };

    prepare();
  }, []);

  return (
    <AudioProvider>
      <Stack screenOptions={{ headerShown: false }} />
      <FloatingPlayer />
    </AudioProvider>
  );
}