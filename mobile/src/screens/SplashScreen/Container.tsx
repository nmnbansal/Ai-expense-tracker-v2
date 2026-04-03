import React from "react";
import { SplashScreenView } from "./View";

const SplashScreenContainerComponent = (): React.JSX.Element => {
  return <SplashScreenView />;
};

export const SplashScreenContainer = React.memo(SplashScreenContainerComponent);

