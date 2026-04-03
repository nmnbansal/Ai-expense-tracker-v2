import { LinearGradient } from "expo-linear-gradient";
import { Lock, Mail, User, Wallet } from "lucide-react-native";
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

export interface SignupFormValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface SignupScreenViewProps {
  control: Control<SignupFormValues>;
  loading: boolean;
  getPassword: () => string;
  onSignup: () => void;
  onGoLogin: () => void;
}

const SignupScreenViewComponent = ({
  control,
  loading,
  getPassword,
  onSignup,
  onGoLogin
}: SignupScreenViewProps): React.JSX.Element => {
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
              {Strings.signup.title}
            </CustomText>

            <TextField
              control={control}
              name="fullName"
              rules={validation.required<SignupFormValues, "fullName">(Strings.signup.fullNameLabel)}
              label={Strings.signup.fullNameLabel}
              placeholder={Strings.signup.fullNamePlaceholder}
              leftIcon={User}
            />

            <TextField
              control={control}
              name="email"
              rules={validation.email<SignupFormValues, "email">()}
              label={Strings.signup.emailLabel}
              placeholder={Strings.signup.emailPlaceholder}
              leftIcon={Mail}
            />

            <TextField
              control={control}
              name="password"
              rules={validation.password<SignupFormValues, "password">()}
              label={Strings.signup.passwordLabel}
              placeholder={Strings.signup.passwordPlaceholder}
              leftIcon={Lock}
              secureTextEntry
            />

            <TextField
              control={control}
              name="confirmPassword"
              rules={validation.confirmPassword<SignupFormValues, "confirmPassword">(getPassword)}
              label={Strings.signup.confirmPasswordLabel}
              placeholder={Strings.signup.confirmPasswordPlaceholder}
              leftIcon={Lock}
              secureTextEntry
            />

            <Button title={Strings.signup.button} onPress={onSignup} loading={loading} />

            <View style={styles.footerWrap}>
              <CustomText variant="caption" style={styles.footerText}>
                {Strings.signup.haveAccount}
              </CustomText>

              <Pressable onPress={onGoLogin}>
                <CustomText variant="caption" style={styles.linkText}>
                  {` ${Strings.signup.loginLink}`}
                </CustomText>
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export const SignupScreenView = React.memo(SignupScreenViewComponent);
