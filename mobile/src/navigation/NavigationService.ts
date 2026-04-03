import {
  CommonActions,
  createNavigationContainerRef,
  StackActions
} from "@react-navigation/native";
import { RootStackParamList } from "./types";

export const navigationRef = createNavigationContainerRef<RootStackParamList>();

export const NavigationService = {
  navigate<RouteName extends keyof RootStackParamList>(
    routeName: RouteName,
    params?: RootStackParamList[RouteName]
  ): void {
    if (navigationRef.isReady()) {
      const ref = navigationRef as unknown as {
        navigate: (name: string, routeParams?: unknown) => void;
      };
      ref.navigate(routeName as string, params);
    }
  },

  push<RouteName extends keyof RootStackParamList>(
    routeName: RouteName,
    params?: RootStackParamList[RouteName]
  ): void {
    if (navigationRef.isReady()) {
      navigationRef.dispatch(StackActions.push(routeName as string, params));
    }
  },

  resetTo<RouteName extends keyof RootStackParamList>(
    routeName: RouteName,
    params?: RootStackParamList[RouteName]
  ): void {
    if (navigationRef.isReady()) {
      navigationRef.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: routeName as string, params }]
        })
      );
    }
  },

  goBack(): void {
    if (navigationRef.isReady() && navigationRef.canGoBack()) {
      navigationRef.goBack();
    }
  }
};
