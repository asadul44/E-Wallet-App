import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EwalletScreenHeader } from './EwalletScreenHeader';

type ContactItem = {
  id: string;
  name: string;
  bankAccount: string;
  color: string;
};

const contacts: ContactItem[] = [
  { id: '1', name: 'Clarissa Bates', bankAccount: 'Bank - 0002 1887 2532', color: '#D8E2DF' },
  { id: '2', name: 'Thomas Diwantara', bankAccount: 'Bank - 0002 1333 2572', color: '#C2DDF9' },
  { id: '3', name: 'Mark Johnson', bankAccount: 'Bank - 0002 1487 2522', color: '#D2D4DD' },
  { id: '4', name: 'Anisa Bella', bankAccount: 'Bank - 0202 1587 2511', color: '#F5D2D2' },
  { id: '5', name: 'Angelina Johnson', bankAccount: 'Bank - 0002 1227 2451', color: '#DBD7FA' },
  { id: '6', name: 'Johan Crafton', bankAccount: 'Bank - 0002 1111 5122', color: '#CBE8F6' },
  { id: '7', name: 'Ariana Marnisa', bankAccount: 'Bank - 1102 1637 0230', color: '#F3D7CB' },
];

function ContactRow({ item }: { item: ContactItem }) {
  const initials = item.name
    .split(' ')
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

  return (
    <View style={styles.contactRow}>
      <View style={[styles.avatar, { backgroundColor: item.color }]}>
        <Text style={styles.avatarText}>{initials}</Text>
      </View>
      <View style={styles.contactInfo}>
        <Text style={styles.contactName}>{item.name}</Text>
        <Text style={styles.contactAccount}>{item.bankAccount}</Text>
      </View>
    </View>
  );
}

export function ContactScreen() {
  const router = useRouter();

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
        <EwalletScreenHeader onLeftPress={handleBack} title="Contact" />
        <View style={styles.searchWrap}>
          <Feather color="#141038" name="search" size={20} />
          <TextInput placeholder="Search contact" placeholderTextColor="#B7B7C4" style={styles.searchInput} />
        </View>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.sectionTitle}>Recent Contact</Text>
          {contacts.slice(0, 4).map((item) => (
            <ContactRow item={item} key={item.id} />
          ))}
          <View style={styles.divider} />
          <Text style={styles.sectionTitle}>Recent Contact</Text>
          {contacts.slice(4).map((item) => (
            <ContactRow item={item} key={item.id} />
          ))}
          <View style={styles.bottomSpace} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  container: {
    backgroundColor: '#FFFFFF',
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 8,
  },
  searchWrap: {
    alignItems: 'center',
    backgroundColor: '#FAFAFD',
    borderRadius: 16,
    flexDirection: 'row',
    gap: 10,
    marginTop: 26,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  searchInput: {
    color: '#130F3A',
    flex: 1,
    fontSize: 16,
    padding: 0,
  },
  sectionTitle: {
    color: '#8D8D9F',
    fontSize: 31 / 2,
    fontWeight: '500',
    marginBottom: 12,
    marginTop: 22,
  },
  contactRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 16,
  },
  avatar: {
    alignItems: 'center',
    borderRadius: 22,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  avatarText: {
    color: '#130F3A',
    fontSize: 13,
    fontWeight: '700',
  },
  contactInfo: {
    marginLeft: 12,
  },
  contactName: {
    color: '#120D3A',
    fontSize: 36 / 2,
    fontWeight: '700',
  },
  contactAccount: {
    color: '#9A99A8',
    fontSize: 14,
    marginTop: 3,
  },
  divider: {
    backgroundColor: '#F0EEFB',
    height: 1,
    marginTop: 8,
  },
  bottomSpace: {
    height: 50,
  },
});
