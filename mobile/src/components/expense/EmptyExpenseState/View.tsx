import { Wallet } from "lucide-react-native";
import React from "react";
import { View } from "react-native";
import { Colors } from "../../../utilities/constants/colors";
import { iconSize } from "../../../utilities/constants/responsive-theme";
import { Strings } from "../../../utilities/strings";
import { CustomText } from "../../ui/CustomText";
import { styles } from "./Styles";

const EmptyExpenseStateViewComponent = (): React.JSX.Element => {
  return (
    <View style={styles.card}>
      <View style={styles.iconWrap}>
        <Wallet color={Colors.light.primary} size={iconSize.xl} />
      </View>

      <CustomText variant="subheading" style={styles.title}>
        {Strings.home.emptyTitle}
      </CustomText>

      <CustomText variant="caption" style={styles.subtitle}>
        {Strings.home.emptySubtitle}
      </CustomText>
    </View>
  );
};

export const EmptyExpenseStateView = React.memo(EmptyExpenseStateViewComponent);
