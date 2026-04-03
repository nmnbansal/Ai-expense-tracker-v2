import { LinearGradient } from "expo-linear-gradient";
import { Lock, Mail, Wallet } from "lucide-react-native";
import React from "react";
import { KeyboardAvoidingView, Platform, Pressable, View } from "react-native";
import { Control } from "react-hook-form";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "../../components/ui/Button";
import { CustomText } from "../../components/ui/CustomText";
import { TextField } from "../../components/ui/TextField";
import { Colors } from "../../utilities/constants/colors";
import { iconSize } from "../../utilities/constants/responsive-theme";
import { Strings } from "../../utilities/strings";
import { validation } from "../../utilities/validation";
import { styles } from "./Styles";

export interface LoginFormValues {
  email: string;
  password: string;
}

interface LoginScreenViewProps {
  control: Control<LoginFormValues>;
  loading: boolean;
  onLogin: () => void;
  onGoSignup: () => void;
}

const LoginScreenViewComponent = ({
  control,
  loading,
  onLogin,
  onGoSignup
}: LoginScreenViewProps): React.JSX.Element => {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <LinearGradient
        style={styles.root}
        colors={[Colors.light.cardGradientStart, Colors.light.cardGradientMiddle, Colors.light.cardGradientEnd]}
      >
        <KeyboardAvoidingView
          style={styles.keyboardWrap}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <View style={styles.card}>
            <View style={styles.logoWrap}>
              <Wallet color={Colors.light.white} size={iconSize.xl} />
            </View>

            <CustomText variant="heading" style={styles.appName} align="center">
              {Strings.appName}
            </CustomText>

            <CustomText variant="caption" style={styles.title}>
              {Strings.login.title}
            </CustomText>

            <TextField
              control={control}
              name="email"
              rules={validation.email<LoginFormValues, "email">()}
              label={Strings.login.emailLabel}
              placeholder={Strings.login.emailPlaceholder}
              leftIcon={Mail}
            />

            <TextField
              control={control}
              name="password"
              rules={validation.password<LoginFormValues, "password">()}
              label={Strings.login.passwordLabel}
              placeholder={Strings.login.passwordPlaceholder}
              leftIcon={Lock}
              secureTextEntry
            />

            <Button title={Strings.login.button} onPress={onLogin} loading={loading} />

            <View style={styles.demoBanner}>
              <CustomText variant="caption" style={styles.demoText}>
                {Strings.login.demo}
              </CustomText>
            </View>

            <View style={styles.footerWrap}>
              <CustomText variant="caption" style={styles.footerText}>
                {Strings.login.noAccount}
              </CustomText>

              <Pressable onPress={onGoSignup}>
                <CustomText variant="caption" style={styles.linkText}>
                  {` ${Strings.login.signupLink}`}
                </CustomText>
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export const LoginScreenView = React.memo(LoginScreenViewComponent);
