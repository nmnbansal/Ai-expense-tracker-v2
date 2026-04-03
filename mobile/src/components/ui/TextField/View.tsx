import { Eye, EyeOff, LucideIcon } from "lucide-react-native";
import React from "react";
import { Pressable, TextInput, View } from "react-native";
import { Colors } from "../../../utilities/constants/colors";
import { iconSize } from "../../../utilities/constants/responsive-theme";
import { CustomText } from "../CustomText";
import { styles } from "./Styles";

interface TextFieldViewProps {
  label: string;
  placeholder: string;
  value: string;
  errorMessage?: string;
  secure: boolean;
  showSecureToggle: boolean;
  leftIcon?: LucideIcon;
  multiline: boolean;
  onChangeText: (value: string) => void;
  onToggleSecure: () => void;
}

const TextFieldViewComponent = ({
  label,
  placeholder,
  value,
  errorMessage,
  secure,
  showSecureToggle,
  leftIcon: LeftIcon,
  multiline,
  onChangeText,
  onToggleSecure
}: TextFieldViewProps): React.JSX.Element => {
  return (
    <View style={styles.container}>
      <CustomText variant="label" style={styles.label}>
        {label}
      </CustomText>

      <View
        style={[
          styles.inputWrap,
          multiline ? styles.inputWrapMultiline : undefined,
          errorMessage ? styles.inputWrapError : undefined
        ]}
      >
        {LeftIcon ? (
          <View style={styles.iconLeftWrap}>
            <LeftIcon color={Colors.light.textTertiary} size={iconSize.md} />
          </View>
        ) : null}

        <TextInput
          style={[styles.textInput, multiline ? styles.textInputMultiline : undefined]}
          placeholder={placeholder}
          placeholderTextColor={Colors.light.textTertiary}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secure}
          multiline={multiline}
          autoCapitalize="none"
          textAlignVertical={multiline ? "top" : "center"}
        />

        {showSecureToggle ? (
          <Pressable onPress={onToggleSecure} style={styles.iconRightWrap}>
            {secure ? (
              <Eye color={Colors.light.textTertiary} size={iconSize.md} />
            ) : (
              <EyeOff color={Colors.light.textTertiary} size={iconSize.md} />
            )}
          </Pressable>
        ) : null}
      </View>

      {errorMessage ? (
        <CustomText variant="caption" style={styles.error}>
          {errorMessage}
        </CustomText>
      ) : null}
    </View>
  );
};

export const TextFieldView = React.memo(TextFieldViewComponent);
