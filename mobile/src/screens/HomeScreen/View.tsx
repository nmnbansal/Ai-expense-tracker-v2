import { LinearGradient } from "expo-linear-gradient";
import { LogOut, Plus } from "lucide-react-native";
import React, { useCallback } from "react";
import { FlatList, ListRenderItem, Pressable, RefreshControl, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AddExpenseBottomSheet } from "../../components/expense/AddExpenseBottomSheet";
import { EmptyExpenseState } from "../../components/expense/EmptyExpenseState";
import { ExpenseItem } from "../../components/expense/ExpenseItem";
import { CustomLoader } from "../../components/feedback/CustomLoader";
import { AppHeader } from "../../components/ui/AppHeader";
import { CustomText } from "../../components/ui/CustomText";
import { Colors } from "../../utilities/constants/colors";
import { iconSize } from "../../utilities/constants/responsive-theme";
import { Strings } from "../../utilities/strings";
import { Expense } from "../../types/expense";
import { styles } from "./Styles";

interface HomeScreenViewProps {
  userName: string;
  totalExpenses: number;
  expenses: Expense[];
  refreshing: boolean;
  loading: boolean;
  addSheetVisible: boolean;
  addSheetLoading: boolean;
  onRefresh: () => void;
  onOpenAddSheet: () => void;
  onCloseAddSheet: () => void;
  onSubmitExpense: (input: string) => Promise<void>;
  onDeleteExpense: (id: number) => void;
  onSignOut: () => void;
}

const HomeScreenViewComponent = ({
  userName,
  totalExpenses,
  expenses,
  refreshing,
  loading,
  addSheetVisible,
  addSheetLoading,
  onRefresh,
  onOpenAddSheet,
  onCloseAddSheet,
  onSubmitExpense,
  onDeleteExpense,
  onSignOut
}: HomeScreenViewProps): React.JSX.Element => {
  const renderItem = useCallback<ListRenderItem<Expense>>(
    ({ item }) => <ExpenseItem item={item} onDelete={onDeleteExpense} />,
    [onDeleteExpense]
  );

  const keyExtractor = useCallback((item: Expense) => String(item.id), []);

  const listHeader = (
    <>
      <LinearGradient
        style={styles.summaryCard}
        colors={[Colors.light.cardGradientStart, Colors.light.cardGradientMiddle, Colors.light.cardGradientEnd]}
      >
        <CustomText variant="heading" style={styles.greetingText}>
          {`${Strings.home.greetingPrefix}, ${userName}!`}
        </CustomText>

        <CustomText variant="caption" style={styles.subtitleText}>
          {Strings.home.subtitle}
        </CustomText>

        <View style={styles.totalWrap}>
          <CustomText variant="caption" style={styles.totalLabel}>
            {Strings.home.totalExpenses}
          </CustomText>

          <CustomText variant="title" style={styles.totalAmount}>
            {`₹${totalExpenses.toFixed(2)}`}
          </CustomText>
        </View>
      </LinearGradient>

      <CustomText variant="heading" style={styles.sectionTitle}>
        {Strings.home.recentExpenses}
      </CustomText>
    </>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <View style={styles.root}>
        <View style={styles.headerWrap}>
          <AppHeader
            title={Strings.appName}
            rightIcon={LogOut}
            rightIconColor={Colors.light.danger}
            onRightPress={onSignOut}
          />
        </View>

        <FlatList
          data={expenses}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          ListHeaderComponent={listHeader}
          ListEmptyComponent={EmptyExpenseState}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        />

        <Pressable style={styles.addButton} onPress={onOpenAddSheet}>
          <Plus size={iconSize.lg} color={Colors.light.white} />
        </Pressable>

        <AddExpenseBottomSheet
          visible={addSheetVisible}
          loading={addSheetLoading}
          onClose={onCloseAddSheet}
          onSubmitExpense={onSubmitExpense}
        />

        <CustomLoader visible={loading} />
      </View>
    </SafeAreaView>
  );
};

export const HomeScreenView = React.memo(HomeScreenViewComponent);
