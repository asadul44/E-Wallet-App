import { View } from "react-native";
import { HomeAnimatedLayout } from "./HomeAnimatedLayout";
import { HomeBalanceHeader } from "./HomeBalanceHeader";
import { HomeBottomNavigation } from "./HomeBottomNavigation";
import { HomePaymentList } from "./HomePaymentList";
import { HomePromoSection } from "./HomePromoSection";
import { HomeQuickActions } from "./HomeQuickActions";
import { HomeSectionHeader } from "./HomeSectionHeader";
import { HomeWalletBanner } from "./HomeWalletBanner";

export function WalletHomeScreen() {
  return (
    <HomeAnimatedLayout
      renderHeader={(scrollY) => <HomeBalanceHeader scrollY={scrollY} />}
      bottomNavigation={<HomeBottomNavigation />}
    >
      <HomeQuickActions />
      <View>
        <HomeSectionHeader title="Payment List" />
        <HomePaymentList />
      </View>
      <HomePromoSection />
      <HomeWalletBanner />
    </HomeAnimatedLayout>
  );
}
