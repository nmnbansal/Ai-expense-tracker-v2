import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Home, User } from "lucide-react-native";
import React from "react";
import { Colors } from "../utilities/constants/colors";
import {
  fontSizes,
  horizontalScale,
  iconSize,
  scale,
  spacing,
  verticalScale
} from "../utilities/constants/responsive-theme";
import { HomeScreen } from "../screens/HomeScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import { MainTabParamList } from "./types";

const Tab = createBottomTabNavigator<MainTabParamList>();

export const MainTabs = (): React.JSX.Element => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: Colors.light.primary,
        tabBarInactiveTintColor: Colors.light.textSecondary,
        tabBarLabelStyle: {
          fontSize: fontSizes.xs
        },
        tabBarStyle: {
          borderTopWidth: scale(1),
          borderTopColor: Colors.light.border,
          backgroundColor: Colors.light.surface,
          height: verticalScale(66),
          paddingTop: verticalScale(spacing.xxs),
          paddingBottom: verticalScale(spacing.xxs)
        },
        tabBarItemStyle: {
          borderRadius: scale(16),
          marginHorizontal: horizontalScale(spacing.xs),
          marginVertical: verticalScale(spacing.xxs)
        },
        tabBarIcon: ({ color }) => {
          if (route.name === "Profile") {
            return <User color={color} size={iconSize.md} />;
          }

          return <Home color={color} size={iconSize.md} />;
        }
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};
