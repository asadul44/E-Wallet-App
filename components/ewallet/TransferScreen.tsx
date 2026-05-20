import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { EwalletScreenHeader } from './EwalletScreenHeader';

const keypadRows = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['.', '0', '<'],
];

export function TransferScreen() {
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
          <EwalletScreenHeader
            onLeftPress={handleBack}
            rightIcon="chevron-down"
            title="Send Money"
            variant="purple"
          />
        </View>

        <View style={styles.contentCard}>
          <View style={styles.receiverCard}>
            <View style={styles.receiverAvatar}>
              <Text style={styles.avatarInitials}>CB</Text>
            </View>
            <View style={styles.receiverInfo}>
              <Text style={styles.receiverName}>Clarissa Bates</Text>
              <Text style={styles.receiverAccount}>Bank - 0002 1887 2532</Text>
            </View>
            <Feather color="#1A163D" name="chevron-down" size={20} />
          </View>

          <Text style={styles.amount}>$120.24</Text>

          <View style={styles.keypadBlock}>
            {keypadRows.map((row) => (
              <View key={row.join('-')} style={styles.keypadRow}>
                {row.map((key) => (
                  <TouchableOpacity accessibilityRole="button" key={key} style={styles.keyButton}>
                    {key === '<' ? (
                      <View style={styles.backspaceCircle}>
                        <Feather color="#8F90A2" name="chevron-left" size={20} />
                      </View>
                    ) : (
                      <Text style={styles.keyText}>{key}</Text>
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            ))}
          </View>

          <TouchableOpacity
            accessibilityRole="button"
            onPress={() => router.push('/success')}
            style={[styles.continueButton, { marginBottom: Math.max(bottom, 12) }]}>
            <Text style={styles.continueButtonText}>Continue</Text>
          </TouchableOpacity>
        </View>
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
    backgroundColor: '#261CC1',
    flex: 1,
  },
  topArea: {
    paddingHorizontal: 24,
    paddingTop: 8,
  },
  contentCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    flex: 1,
    marginTop: 16,
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  receiverCard: {
    alignItems: 'center',
    borderColor: '#ECE9FF',
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  receiverAvatar: {
    alignItems: 'center',
    backgroundColor: '#DCE5E2',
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
    flex: 1,
    marginLeft: 12,
  },
  receiverName: {
    color: '#110D38',
    fontSize: 18,
    fontWeight: '700',
  },
  receiverAccount: {
    color: '#9A99A8',
    fontSize: 14,
    marginTop: 3,
  },
  amount: {
    alignSelf: 'center',
    color: '#110D38',
    fontSize: 72 / 2,
    fontWeight: '800',
    marginTop: 30,
  },
  keypadBlock: {
    gap: 26,
    marginTop: 32,
  },
  keypadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  keyButton: {
    alignItems: 'center',
    height: 44,
    justifyContent: 'center',
    width: '33%',
  },
  keyText: {
    color: '#9798A7',
    fontSize: 42 / 2,
    fontWeight: '500',
  },
  backspaceCircle: {
    alignItems: 'center',
    borderColor: '#BFC0CE',
    borderRadius: 16,
    borderWidth: 1.5,
    height: 30,
    justifyContent: 'center',
    width: 30,
  },
  continueButton: {
    alignItems: 'center',
    backgroundColor: '#5A2DFF',
    borderRadius: 15,
    marginTop: 'auto',
    paddingVertical: 16,
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});
