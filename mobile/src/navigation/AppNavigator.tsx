import { DefaultTheme, NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { Colors } from "../utilities/constants/colors";
import { useAuth } from "../context/AuthContext";
import { SplashScreen } from "../screens/SplashScreen";
import { navigationRef } from "./NavigationService";
import { RootStackParamList } from "./types";
import { AuthStack } from "./AuthStack";
import { MainTabs } from "./MainTabs";

const RootStack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: Colors.light.background
  }
};

export const AppNavigator = (): React.JSX.Element => {
  const { isAuthenticated, isHydrating } = useAuth();

  return (
    <NavigationContainer ref={navigationRef} theme={navTheme}>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {isHydrating ? (
          <RootStack.Screen name="Splash" component={SplashScreen} />
        ) : isAuthenticated ? (
          <RootStack.Screen name="Main" component={MainTabs} />
        ) : (
          <RootStack.Screen name="Auth" component={AuthStack} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
};
