import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/useColorScheme";
import { Provider } from "react-redux";

import store from "../redux/store";
import { GestureHandlerRootView } from "react-native-gesture-handler";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    // SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    PoppinsRegular: require("../assets/fonts/Poppins-Regular.ttf"),
    PoppinsBold: require("../assets/fonts/Poppins-Bold.ttf"),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <Provider store={store}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <ThemeProvider
          value={colorScheme === "dark" ? DarkTheme : DefaultTheme}
        >
          <Stack>
            {/* <Stack.Screen name="(tabs)" options={{
         headerShown: false }} /> */}
            <Stack.Screen
              name="index"
              options={{ title: "Home", headerShown: false }}
            />
            {/* <Stack.Screen name="explore" options={{ title: "Add", headerShown: false}}/> */}
            <Stack.Screen
              name="addTransaction"
              options={{ title: "Add", headerShown: false }}
            />
            <Stack.Screen
              name="transactionDetails"
              options={{ title: "Details", headerShown: false }}
            />
            <Stack.Screen name="+not-found" />
          </Stack>
          <StatusBar backgroundColor="#323232" />
        </ThemeProvider>
      </GestureHandlerRootView>
    </Provider>
  );
}
