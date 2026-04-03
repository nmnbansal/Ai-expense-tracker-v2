import { LinearGradient } from "expo-linear-gradient";
import { ChevronRight, LogOut, Mail, Phone, User } from "lucide-react-native";
import React from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "../../components/ui/Button";
import { AppHeader } from "../../components/ui/AppHeader";
import { CustomText } from "../../components/ui/CustomText";
import { Colors } from "../../utilities/constants/colors";
import { iconSize } from "../../utilities/constants/responsive-theme";
import { Strings } from "../../utilities/strings";
import { styles } from "./Styles";

interface ProfileScreenViewProps {
  userName: string;
  email: string;
  phone: string;
  totalExpenses: number;
  thisMonthExpenses: number;
  onSignOut: () => void;
}

const ProfileScreenViewComponent = ({
  userName,
  email,
  phone,
  totalExpenses,
  thisMonthExpenses,
  onSignOut
}: ProfileScreenViewProps): React.JSX.Element => {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <View style={styles.root}>
        <View style={styles.headerWrap}>
          <AppHeader title={Strings.profile.title} />
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.profileCard}>
            <View style={styles.avatarWrap}>
              <User color={Colors.light.white} size={iconSize.xl} />
            </View>

            <CustomText variant="heading" align="center" style={styles.profileName}>
              {userName}
            </CustomText>

            <CustomText variant="caption" align="center" style={styles.profileRole}>
              {Strings.profile.userType}
            </CustomText>

            <View style={styles.infoCard}>
              <Mail color={Colors.light.primary} size={iconSize.md} />
              <View style={styles.infoContent}>
                <CustomText variant="caption" style={styles.infoLabel}>
                  {Strings.signup.emailLabel}
                </CustomText>
                <CustomText variant="body" style={styles.infoValue}>
                  {email}
                </CustomText>
              </View>
              <ChevronRight color={Colors.light.textTertiary} size={iconSize.md} />
            </View>

            <View style={styles.infoCard}>
              <Phone color={Colors.light.primary} size={iconSize.md} />
              <View style={styles.infoContent}>
                <CustomText variant="caption" style={styles.infoLabel}>
                  Phone Number
                </CustomText>
                <CustomText variant="body" style={styles.infoValue}>
                  {phone}
                </CustomText>
              </View>
              <ChevronRight color={Colors.light.textTertiary} size={iconSize.md} />
            </View>
          </View>

          <LinearGradient
            style={styles.statsCard}
            colors={[Colors.light.cardGradientStart, Colors.light.cardGradientMiddle, Colors.light.cardGradientEnd]}
          >
            <CustomText variant="heading" style={styles.statsTitle}>
              {Strings.profile.accountStats}
            </CustomText>

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <CustomText variant="caption" style={styles.statLabel}>
                  {Strings.profile.totalExpenses}
                </CustomText>
                <CustomText variant="heading" style={styles.statValue}>
                  {`${Math.round(totalExpenses)}`}
                </CustomText>
              </View>

              <View style={styles.statSpacer} />

              <View style={styles.statItem}>
                <CustomText variant="caption" style={styles.statLabel}>
                  {Strings.profile.thisMonth}
                </CustomText>
                <CustomText variant="heading" style={styles.statValue}>
                  {`${Math.round(thisMonthExpenses)}`}
                </CustomText>
              </View>
            </View>
          </LinearGradient>

          <View style={styles.signOutButtonWrap}>
            <Button title={Strings.profile.signOut} variant="danger" icon={LogOut} onPress={onSignOut} />
          </View>

          <CustomText variant="caption" style={styles.footerText}>
            {Strings.profile.appVersion}
          </CustomText>

          <CustomText variant="caption" style={styles.footerText}>
            {Strings.profile.appTagline}
          </CustomText>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export const ProfileScreenView = React.memo(ProfileScreenViewComponent);
