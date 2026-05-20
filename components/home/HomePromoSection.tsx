import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { HomeSectionHeader } from './HomeSectionHeader';

export type PromoItem = {
  id: string;
  title: string;
  subtitle: string;
  primaryColor: string;
  secondaryColor: string;
  badge: string;
};

type HomePromoSectionProps = {
  title?: string;
  actionLabel?: string;
  items?: PromoItem[];
};

const defaultItems: PromoItem[] = [
  {
    id: 'special-offer',
    title: "Top Up Today, Get 30% Instant Bonus",
    subtitle: 'Premium reward for users who complete transactions before 8 PM.',
    primaryColor: '#261CC1',
    secondaryColor: '#4A39F8',
    badge: 'LIMITED OFFER',
  },
  {
    id: 'cashback',
    title: 'Pay Bills & Unlock Cashback Rewards',
    subtitle: 'Professional savings plan with trusted partners and monthly benefits.',
    primaryColor: '#0B6BFF',
    secondaryColor: '#00B8FF',
    badge: 'PRO BENEFIT',
  },
];

export function HomePromoSection({
  title = 'Promo & Discount',
  actionLabel = 'See more',
  items = defaultItems,
}: HomePromoSectionProps) {
  return (
    <View style={styles.wrapper}>
      <HomeSectionHeader actionLabel={actionLabel} title={title} />
      <ScrollView
        contentContainerStyle={styles.list}
        horizontal
        showsHorizontalScrollIndicator={false}>
        {items.map((item) => (
          <View key={item.id} style={styles.cardWrap}>
            <View style={[styles.card, { backgroundColor: item.primaryColor }]}>
              <View style={[styles.mixCircleLarge, { backgroundColor: item.secondaryColor }]} />
              <View style={styles.mixCircleSoft} />
              <Text style={styles.badge}>{item.badge}</Text>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 14,
  },
  list: {
    columnGap: 12,
    gap: 12,
    paddingRight: 20,
  },
  cardWrap: {
    width: 310,
  },
  card: {
    borderRadius: 18,
    minHeight: 176,
    overflow: 'hidden',
    padding: 20,
  },
  mixCircleLarge: {
    borderRadius: 80,
    height: 150,
    opacity: 0.32,
    position: 'absolute',
    right: -35,
    top: -30,
    width: 150,
  },
  mixCircleSoft: {
    backgroundColor: '#FFFFFF',
    borderRadius: 50,
    height: 90,
    opacity: 0.12,
    position: 'absolute',
    right: 44,
    top: 68,
    width: 90,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF29',
    borderRadius: 999,
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 12,
    overflow: 'hidden',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 32 / 2,
    fontWeight: '800',
    lineHeight: 40 / 2,
    maxWidth: '88%',
  },
  cardSubtitle: {
    color: '#FFFFFFE3',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 10,
    maxWidth: '84%',
  },
});
