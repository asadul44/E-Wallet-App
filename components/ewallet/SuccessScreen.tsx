import { Feather, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { EwalletScreenHeader } from './EwalletScreenHeader';

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

export function SuccessScreen() {
  const router = useRouter();
  const { bottom } = useSafeAreaInsets();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace('/');
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.topArea}>
          <EwalletScreenHeader onLeftPress={handleBack} rightIcon="share-2" title="Receipt" variant="purple" />
        </View>

        <View style={styles.receiptCard}>
          <View style={styles.statusIconOuter}>
            <View style={styles.statusIconInner}>
              <Ionicons color="#FFFFFF" name="checkmark" size={28} />
            </View>
          </View>
          <Text style={styles.successTitle}>Transfer Successful!</Text>
          <Text style={styles.successSubtitle}>Your money has been transferred successfully!</Text>

          <View style={styles.separator} />

          <InfoRow label="Transfer Amount" value="$120.24" />

          <View style={styles.receiverCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarInitials}>CB</Text>
            </View>
            <View style={styles.receiverInfo}>
              <Text style={styles.receiverName}>Clarissa Bates</Text>
              <Text style={styles.receiverAccount}>Bank - 0002 1887 2532</Text>
            </View>
          </View>

          <InfoRow label="Date & time" value="12 Feb 2022, 10:30 PM" />
          <InfoRow label="No. Ref" value="117888902871" />

          <TouchableOpacity accessibilityRole="button" style={styles.detailRow}>
            <Text style={styles.detailText}>See Detail</Text>
            <Feather color="#16103D" name="chevron-down" size={22} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          accessibilityRole="button"
          onPress={() => router.replace('/')}
          style={[styles.doneButton, { marginBottom: Math.max(bottom, 12) }]}>
          <Text style={styles.doneButtonText}>Done</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#261CC1',
    flex: 1,
  },
  container: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  topArea: {
    backgroundColor: '#261CC1',
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 20,
  },
  receiptCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    marginHorizontal: 20,
    marginTop: -8,
    paddingBottom: 18,
    shadowColor: '#1A114A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 24,
  },
  statusIconOuter: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#E5FBF4',
    borderRadius: 38,
    height: 76,
    justifyContent: 'center',
    marginTop: 18,
    width: 76,
  },
  statusIconInner: {
    alignItems: 'center',
    backgroundColor: '#2ED9A5',
    borderRadius: 26,
    height: 52,
    justifyContent: 'center',
    width: 52,
  },
  successTitle: {
    alignSelf: 'center',
    color: '#100D35',
    fontSize: 42 / 2,
    fontWeight: '800',
    marginTop: 14,
  },
  successSubtitle: {
    alignSelf: 'center',
    color: '#9A98A9',
    fontSize: 14,
    marginTop: 6,
    textAlign: 'center',
    width: '72%',
  },
  separator: {
    backgroundColor: '#F2F1FA',
    height: 1,
    marginTop: 16,
  },
  infoRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
    paddingHorizontal: 20,
  },
  infoLabel: {
    color: '#9A99A8',
    fontSize: 31 / 2,
  },
  infoValue: {
    color: '#120E3A',
    fontSize: 35 / 2,
    fontWeight: '700',
  },
  receiverCard: {
    alignItems: 'center',
    borderColor: '#ECE9FF',
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    marginHorizontal: 20,
    marginTop: 14,
    padding: 12,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: '#DDE6E2',
    borderRadius: 21,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  avatarInitials: {
    color: '#140F3A',
    fontSize: 13,
    fontWeight: '700',
  },
  receiverInfo: {
    marginLeft: 12,
  },
  receiverName: {
    color: '#120D3A',
    fontSize: 35 / 2,
    fontWeight: '700',
  },
  receiverAccount: {
    color: '#9A99A8',
    fontSize: 14,
    marginTop: 2,
  },
  detailRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  detailText: {
    color: '#150F3D',
    fontSize: 36 / 2,
    fontWeight: '700',
  },
  doneButton: {
    alignItems: 'center',
    backgroundColor: '#5A2DFF',
    borderRadius: 15,
    marginHorizontal: 24,
    marginTop: 'auto',
    paddingVertical: 16,
  },
  doneButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});
