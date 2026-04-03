import React from "react";
import { ActivityIndicator, Modal, View } from "react-native";
import { Colors } from "../../../utilities/constants/colors";
import { CustomText } from "../../ui/CustomText";
import { styles } from "./Styles";

interface CustomLoaderViewProps {
  visible: boolean;
  message: string;
}

const CustomLoaderViewComponent = ({ visible, message }: CustomLoaderViewProps): React.JSX.Element => {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.card}>
          <ActivityIndicator size="large" color={Colors.light.primary} />
          <CustomText variant="caption" style={styles.text}>
            {message}
          </CustomText>
        </View>
      </View>
    </Modal>
  );
};

export const CustomLoaderView = React.memo(CustomLoaderViewComponent);
