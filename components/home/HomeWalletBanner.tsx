import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type HomeWalletBannerProps = {
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  onPress?: () => void;
};

export function HomeWalletBanner({
  title = 'Smart Wallet Protection',
  subtitle = 'Enable secure transfer shield and get instant fraud alerts for every payment.',
  ctaLabel = 'Activate Now',
  onPress,
}: HomeWalletBannerProps) {
  return (
    <View style={styles.banner}>
      <View style={styles.glowTop} />
      <View style={styles.glowBottom} />

      <View style={styles.badge}>
        <Feather color="#FFFFFF" name="shield" size={13} />
        <Text style={styles.badgeText}>Secure Plus</Text>
      </View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>

      <TouchableOpacity accessibilityRole="button" onPress={onPress} style={styles.button}>
        <Text style={styles.buttonText}>{ctaLabel}</Text>
        <Feather color="#261CC1" name="arrow-right" size={16} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: '#261CC1',
    borderRadius: 20,
    overflow: 'hidden',
    padding: 18,
  },
  glowTop: {
    backgroundColor: '#5D7BFF',
    borderRadius: 90,
    height: 170,
    opacity: 0.24,
    position: 'absolute',
    right: -28,
    top: -42,
    width: 170,
  },
  glowBottom: {
    backgroundColor: '#00C2FF',
    borderRadius: 80,
    height: 120,
    left: -30,
    opacity: 0.18,
    position: 'absolute',
    top: 84,
    width: 120,
  },
  badge: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF26',
    borderRadius: 999,
    flexDirection: 'row',
    gap: 6,
    marginBottom: 12,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 32 / 2,
    fontWeight: '800',
    maxWidth: '75%',
  },
  subtitle: {
    color: '#E8E4FF',
    fontSize: 13,
    lineHeight: 18,
    marginTop: 8,
    maxWidth: '82%',
  },
  button: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  buttonText: {
    color: '#261CC1',
    fontSize: 13,
    fontWeight: '700',
  },
});
