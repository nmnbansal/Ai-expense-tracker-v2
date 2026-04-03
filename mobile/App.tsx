import "react-native-gesture-handler";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import {
  DMSans_400Regular,
  DMSans_400Regular_Italic,
  DMSans_500Medium,
  DMSans_500Medium_Italic,
  DMSans_700Bold,
  DMSans_700Bold_Italic
} from "@expo-google-fonts/dm-sans";
import { AuthProvider } from "./src/context/AuthContext";
import { ExpenseProvider } from "./src/context/ExpenseContext";
import { ToastProvider } from "./src/context/ToastContext";
import { AppNavigator } from "./src/navigation/AppNavigator";
import { Colors } from "./src/utilities/constants/colors";
import { DMSans } from "./src/utilities/theme";

export default function App(): React.JSX.Element {
  const [fontsLoaded, fontError] = useFonts({
    [DMSans.regular]: DMSans_400Regular,
    [DMSans.regularItalic]: DMSans_400Regular_Italic,
    [DMSans.medium]: DMSans_500Medium,
    [DMSans.mediumItalic]: DMSans_500Medium_Italic,
    [DMSans.bold]: DMSans_700Bold,
    [DMSans.boldItalic]: DMSans_700Bold_Italic
  });

  const [fontTimeoutReached, setFontTimeoutReached] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setFontTimeoutReached(true);
    }, 3500);

    return () => clearTimeout(timeout);
  }, []);

  const canRenderApp = fontsLoaded || Boolean(fontError) || fontTimeoutReached;

  if (!canRenderApp) {
    return (
      <View style={styles.loaderWrap}>
        <ActivityIndicator color={Colors.light.primary} size="large" />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <AuthProvider>
          <ToastProvider>
            <ExpenseProvider>
              <StatusBar style="dark" />
              <AppNavigator />
            </ExpenseProvider>
          </ToastProvider>
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1
  },
  loaderWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.light.background
  }
});
