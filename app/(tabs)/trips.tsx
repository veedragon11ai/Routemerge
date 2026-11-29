import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '@/constants/theme';
import { formatINR } from '@/lib/currency';

export default function TripsScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.wrap}>
        <Text style={styles.title}>My trips</Text>
        <View style={styles.card}>
          <Text style={styles.tripName}>Delhi → Uttarakhand</Text>
          <Text style={styles.meta}>4 travelers · Draft</Text>
          <Text style={styles.estimate}>Est. transport + stay from {formatINR(11840)}</Text>
          <Text style={styles.hint}>Open Plan to edit legs or merge-compare providers.</Text>
        </View>
        <View style={styles.expenseCard}>
          <Text style={styles.expenseTitle}>Grouped expenses</Text>
          <Text style={styles.expenseLine}>Food · split 4 ways</Text>
          <Text style={styles.expenseLine}>Local cab · ₹2,400</Text>
          <Text style={styles.expenseTotal}>Your share ≈ {formatINR(2860)}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.cream },
  wrap: { padding: 20 },
  title: { fontSize: 24, fontWeight: '800', color: theme.ink, marginBottom: 16 },
  card: {
    backgroundColor: theme.white,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.border,
  },
  tripName: { fontSize: 17, fontWeight: '700', color: theme.ink },
  meta: { fontSize: 13, color: theme.inkMuted, marginTop: 4 },
  estimate: { fontSize: 15, fontWeight: '700', color: theme.teal, marginTop: 12 },
  hint: { fontSize: 12, color: theme.inkMuted, marginTop: 8 },
  expenseCard: {
    marginTop: 16,
    backgroundColor: theme.creamDark,
    borderRadius: 16,
    padding: 16,
  },
  expenseTitle: { fontSize: 16, fontWeight: '700', color: theme.ink },
  expenseLine: { fontSize: 13, color: theme.inkMuted, marginTop: 6 },
  expenseTotal: { fontSize: 15, fontWeight: '700', color: theme.brown, marginTop: 12 },
});