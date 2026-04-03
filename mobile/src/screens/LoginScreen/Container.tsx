import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import React, { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { CustomLoader } from "../../components/feedback/CustomLoader";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { AuthStackParamList } from "../../navigation/types";
import { LoginFormValues, LoginScreenView } from "./View";

const LoginScreenContainerComponent = (): React.JSX.Element => {
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const { signIn } = useAuth();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);

  const { control, handleSubmit } = useForm<LoginFormValues>({
    defaultValues: {
      email: "",
      password: ""
    }
  });

  const handleLogin = useCallback(
    handleSubmit(async (values) => {
      setLoading(true);

      try {
        await signIn(values.email, values.password);
        showToast("Welcome back", "success");
      } catch (error) {
        const message = error instanceof Error ? error.message : "Login failed";
        showToast(message, "error");
      } finally {
        setLoading(false);
      }
    }),
    [handleSubmit, signIn, showToast]
  );

  const handleGoSignup = useCallback(() => {
    navigation.navigate("Signup");
  }, [navigation]);

  return (
    <>
      <LoginScreenView
        control={control}
        loading={loading}
        onLogin={() => {
          handleLogin().catch(() => undefined);
        }}
        onGoSignup={handleGoSignup}
      />
      <CustomLoader visible={loading} message="Logging in..." />
    </>
  );
};

export const LoginScreenContainer = React.memo(LoginScreenContainerComponent);
