import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export type PaymentItem = {
  id: string;
  label: string;
  icon: 'internet' | 'electricity' | 'voucher' | 'assurance' | 'mobile-credit' | 'bill' | 'merchant' | 'more';
  onPress?: () => void;
};

type HomePaymentListProps = {
  items?: PaymentItem[];
};

const defaultItems: PaymentItem[] = [
  { id: 'internet', label: 'Internet', icon: 'internet' },
  { id: 'electricity', label: 'Electricity', icon: 'electricity' },
  { id: 'voucher', label: 'Voucher', icon: 'voucher' },
  { id: 'assurance', label: 'Assurance', icon: 'assurance' },
  { id: 'mobile-credit', label: 'Mobile Credit', icon: 'mobile-credit' },
  { id: 'bill', label: 'Bill', icon: 'bill' },
  { id: 'merchant', label: 'Merchant', icon: 'merchant' },
  { id: 'more', label: 'More', icon: 'more' },
];

function PaymentIcon({ icon }: Pick<PaymentItem, 'icon'>) {
  if (icon === 'internet') {
    return <MaterialCommunityIcons color="#F44336" name="wifi" size={22} />;
  }
  if (icon === 'electricity') {
    return <FontAwesome5 color="#FFB300" name="bolt" size={18} />;
  }
  if (icon === 'voucher') {
    return <MaterialCommunityIcons color="#76C043" name="ticket-percent" size={22} />;
  }
  if (icon === 'assurance') {
    return <MaterialCommunityIcons color="#25C6F7" name="briefcase-outline" size={20} />;
  }
  if (icon === 'mobile-credit') {
    return <Ionicons color="#5A2DFF" name="phone-portrait-outline" size={20} />;
  }
  if (icon === 'bill') {
    return <MaterialCommunityIcons color="#1A4FFF" name="message-text-outline" size={20} />;
  }
  if (icon === 'merchant') {
    return <MaterialCommunityIcons color="#EC35FF" name="cart-outline" size={20} />;
  }
  return <MaterialCommunityIcons color="#663CFF" name="view-grid-outline" size={20} />;
}

export function HomePaymentList({ items = defaultItems }: HomePaymentListProps) {
  return (
    <View style={styles.grid}>
      {items.map((item) => (
        <TouchableOpacity
          accessibilityRole="button"
          key={item.id}
          onPress={item.onPress}
          style={styles.itemButton}>
          <View style={styles.iconWrap}>
            <PaymentIcon icon={item.icon} />
          </View>
          <Text style={styles.label}>{item.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 18,
  },
  itemButton: {
    alignItems: 'center',
    width: '23%',
  },
  iconWrap: {
    alignItems: 'center',
    backgroundColor: '#F8F7FF',
    borderRadius: 14,
    height: 54,
    justifyContent: 'center',
    width: 54,
  },
  label: {
    color: '#201F34',
    fontSize: 11,
    fontWeight: '500',
    marginTop: 8,
    textAlign: 'center',
  },
});
