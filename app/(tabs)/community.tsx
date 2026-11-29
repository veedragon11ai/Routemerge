import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '@/constants/theme';

const posts = [
  {
    id: '1',
    user: 'Ananya',
    route: 'Kedarkantha',
    text: 'Compared 5 providers on Routemerge — saved ₹1,400 vs the first quote I got.',
  },
  {
    id: '2',
    user: 'Rohit',
    route: 'Goa Monsoon',
    text: 'Batch size mattered more than price for our group. Merge view made that obvious.',
  },
  {
    id: '3',
    user: 'Priya',
    route: 'Alleppey',
    text: 'Houseboat spread was 3× between operators. Booked after checking verified tag.',
  },
];

export default function CommunityScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Voyage community</Text>
        <Text style={styles.sub}>Trips, tips, and honest price finds across India.</Text>
        {posts.map((p) => (
          <View key={p.id} style={styles.card}>
            <Text style={styles.user}>{p.user}</Text>
            <Text style={styles.route}>{p.route}</Text>
            <Text style={styles.body}>{p.text}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.cream },
  scroll: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 24, fontWeight: '800', color: theme.ink },
  sub: { fontSize: 14, color: theme.inkMuted, marginTop: 6, marginBottom: 20 },
  card: {
    backgroundColor: theme.white,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: theme.border,
  },
  user: { fontSize: 14, fontWeight: '700', color: theme.brown },
  route: { fontSize: 12, color: theme.teal, marginTop: 2 },
  body: { fontSize: 14, color: theme.ink, marginTop: 8, lineHeight: 20 },
});