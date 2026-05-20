import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export type QuickActionItem = {
  id: string;
  label: string;
  icon: 'topup' | 'send' | 'request' | 'history';
  onPress?: () => void;
};

type HomeQuickActionsProps = {
  items?: QuickActionItem[];
};

const defaultItems: QuickActionItem[] = [
  { id: 'top-up', label: 'Top Up', icon: 'topup' },
  { id: 'send', label: 'Send', icon: 'send' },
  { id: 'request', label: 'Request', icon: 'request' },
  { id: 'history', label: 'History', icon: 'history' },
];

function QuickActionIcon({ icon }: Pick<QuickActionItem, 'icon'>) {
  if (icon === 'topup') {
    return <Ionicons color="#5A2DFF" name="wallet-outline" size={20} />;
  }
  if (icon === 'send') {
    return <Feather color="#5A2DFF" name="send" size={20} />;
  }
  if (icon === 'request') {
    return <MaterialCommunityIcons color="#5A2DFF" name="cash-refund" size={20} />;
  }
  return <Ionicons color="#5A2DFF" name="time-outline" size={20} />;
}

export function HomeQuickActions({ items = defaultItems }: HomeQuickActionsProps) {
  return (
    <View style={styles.container}>
      {items.map((item) => (
        <TouchableOpacity
          accessibilityRole="button"
          key={item.id}
          onPress={item.onPress}
          style={styles.actionButton}>
          <View style={styles.iconWrap}>
            <QuickActionIcon icon={item.icon} />
          </View>
          <Text style={styles.label}>{item.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 2,
    paddingHorizontal: 10,
    paddingVertical: 12,
    shadowColor: '#180B4A',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  actionButton: {
    alignItems: 'center',
    flex: 1,
    gap: 8,
    justifyContent: 'center',
    paddingVertical: 4,
  },
  iconWrap: {
    alignItems: 'center',
    backgroundColor: '#EFE9FF',
    borderRadius: 18,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  label: {
    color: '#1A1733',
    fontSize: 14,
    fontWeight: '500',
  },
});
