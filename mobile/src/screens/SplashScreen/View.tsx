import { LinearGradient } from "expo-linear-gradient";
import { Wallet } from "lucide-react-native";
import React from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomText } from "../../components/ui/CustomText";
import { Colors } from "../../utilities/constants/colors";
import { iconSize } from "../../utilities/constants/responsive-theme";
import { Strings } from "../../utilities/strings";
import { styles } from "./Styles";

const SplashScreenViewComponent = (): React.JSX.Element => {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <View style={styles.root}>
        <LinearGradient
          colors={[Colors.light.cardGradientStart, Colors.light.cardGradientMiddle]}
          style={styles.logoCircle}
        >
          <Wallet color={Colors.light.white} size={iconSize.xl} />
        </LinearGradient>

        <CustomText variant="heading" style={styles.title}>
          {Strings.splash.title}
        </CustomText>
      </View>
    </SafeAreaView>
  );
};

export const SplashScreenView = React.memo(SplashScreenViewComponent);
