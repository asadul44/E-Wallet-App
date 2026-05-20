import { Feather, Ionicons, MaterialCommunityIcons, Octicons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

type HomeBottomNavigationProps = {
  onHomePress?: () => void;
  onStatsPress?: () => void;
  onCenterPress?: () => void;
  onHistoryPress?: () => void;
  onProfilePress?: () => void;
};

export function HomeBottomNavigation({
  onHomePress,
  onStatsPress,
  onCenterPress,
  onHistoryPress,
  onProfilePress,
}: HomeBottomNavigationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const navigateTab = (route: '/' | '/statistic' | '/transfer' | '/success' | '/contact') => {
    if (pathname !== route) {
      router.replace(route);
    }
  };

  const isHomeActive = pathname === '/' || pathname === '/index';
  const isStatsActive = pathname === '/explore' || pathname === '/statistic';
  const isTransferActive = pathname === '/transfer';
  const isHistoryActive = pathname === '/success';
  const isProfileActive = pathname === '/contact';

  return (
    <View style={styles.container}>
      <TouchableOpacity
        accessibilityRole="button"
        onPress={onHomePress ?? (() => navigateTab('/'))}
        style={styles.itemButton}>
        <Ionicons color={isHomeActive ? '#5A2DFF' : '#A2A2B6'} name="home" size={22} />
      </TouchableOpacity>
      <TouchableOpacity
        accessibilityRole="button"
        onPress={onStatsPress ?? (() => navigateTab('/statistic'))}
        style={styles.itemButton}>
        <Octicons color={isStatsActive ? '#5A2DFF' : '#A2A2B6'} name="graph" size={20} />
      </TouchableOpacity>
      <TouchableOpacity
        accessibilityRole="button"
        onPress={onCenterPress ?? (() => navigateTab('/transfer'))}
        style={[styles.centerButton, isTransferActive ? styles.centerButtonActive : null]}>
        <MaterialCommunityIcons color="#FFFFFF" name="qrcode-scan" size={24} />
      </TouchableOpacity>
      <TouchableOpacity
        accessibilityRole="button"
        onPress={onHistoryPress ?? (() => navigateTab('/success'))}
        style={styles.itemButton}>
        <Feather color={isHistoryActive ? '#5A2DFF' : '#A2A2B6'} name="file-text" size={20} />
      </TouchableOpacity>
      <TouchableOpacity
        accessibilityRole="button"
        onPress={onProfilePress ?? (() => navigateTab('/contact'))}
        style={styles.itemButton}>
        <Ionicons color={isProfileActive ? '#5A2DFF' : '#A2A2B6'} name="person-outline" size={22} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    bottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    left: 20,
    paddingHorizontal: 10,
    paddingVertical: 8,
    position: 'absolute',
    right: 20,
    shadowColor: '#1B133B',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 20,
  },
  itemButton: {
    alignItems: 'center',
    borderRadius: 24,
    height: 40,
    justifyContent: 'center',
    width: 44,
  },
  centerButton: {
    alignItems: 'center',
    backgroundColor: '#5A2DFF',
    borderRadius: 28,
    height: 56,
    justifyContent: 'center',
    marginTop: -26,
    width: 56,
  },
  centerButtonActive: {
    shadowColor: '#5A2DFF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.34,
    shadowRadius: 14,
  },
});
