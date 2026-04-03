import {
  Car,
  Film,
  HeartPulse,
  LucideIcon,
  Package,
  Plane,
  ReceiptText,
  ShoppingBag,
  Trash2,
  UtensilsCrossed
} from "lucide-react-native";
import React from "react";
import { Pressable, View } from "react-native";
import { Colors } from "../../../utilities/constants/colors";
import { iconSize } from "../../../utilities/constants/responsive-theme";
import { ExpenseCategory } from "../../../types/expense";
import { CustomText } from "../../ui/CustomText";
import { styles } from "./Styles";

interface ExpenseItemViewProps {
  category: ExpenseCategory;
  amount: number;
  description: string;
  relativeTime: string;
  onDelete: () => void;
}

const iconMap: Record<ExpenseCategory, LucideIcon> = {
  "Food & Dining": UtensilsCrossed,
  Transport: Car,
  Shopping: ShoppingBag,
  Entertainment: Film,
  "Bills & Utilities": ReceiptText,
  Health: HeartPulse,
  Travel: Plane,
  Other: Package
};

const ExpenseItemViewComponent = ({
  category,
  amount,
  description,
  relativeTime,
  onDelete
}: ExpenseItemViewProps): React.JSX.Element => {
  const CategoryIcon = iconMap[category];

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.categoryWrap}>
          <CategoryIcon size={iconSize.md} color={Colors.light.primary} />
          <CustomText variant="subheading" style={styles.categoryText}>
            {category}
          </CustomText>
        </View>

        <CustomText variant="subheading" style={styles.amountText}>
          ₹{amount.toFixed(2)}
        </CustomText>
      </View>

      <CustomText variant="caption" style={styles.description}>
        {description}
      </CustomText>

      <View style={styles.bottomRow}>
        <CustomText variant="caption" style={styles.time}>
          {relativeTime}
        </CustomText>

        <Pressable onPress={onDelete} style={styles.deleteButton}>
          <Trash2 color={Colors.light.danger} size={iconSize.md} />
        </Pressable>
      </View>
    </View>
  );
};

export const ExpenseItemView = React.memo(ExpenseItemViewComponent);
