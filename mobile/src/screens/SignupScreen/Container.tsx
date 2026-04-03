import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import React, { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { CustomLoader } from "../../components/feedback/CustomLoader";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { AuthStackParamList } from "../../navigation/types";
import { SignupFormValues, SignupScreenView } from "./View";

const SignupScreenContainerComponent = (): React.JSX.Element => {
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const { signUp } = useAuth();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);

  const { control, handleSubmit, watch } = useForm<SignupFormValues>({
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: ""
    }
  });

  const handleSignup = useCallback(
    handleSubmit(async (values) => {
      setLoading(true);

      try {
        await signUp(values.fullName, values.email, values.password, values.confirmPassword);
        showToast("Account created", "success");
      } catch (error) {
        const message = error instanceof Error ? error.message : "Signup failed";
        showToast(message, "error");
      } finally {
        setLoading(false);
      }
    }),
    [handleSubmit, showToast, signUp]
  );

  const handleGoLogin = useCallback(() => {
    navigation.navigate("Login");
  }, [navigation]);

  return (
    <>
      <SignupScreenView
        control={control}
        loading={loading}
        getPassword={() => watch("password")}
        onSignup={() => {
          handleSignup().catch(() => undefined);
        }}
        onGoLogin={handleGoLogin}
      />
      <CustomLoader visible={loading} message="Creating account..." />
    </>
  );
};

export const SignupScreenContainer = React.memo(SignupScreenContainerComponent);
