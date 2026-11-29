import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PriceSpreadCard } from '@/components/PriceSpreadCard';
import { PrimaryButton } from '@/components/PrimaryButton';
import { theme } from '@/constants/theme';
import { experiences } from '@/data/experiences';
import { experienceStats } from '@/lib/experience';
import { formatINR, priceSpreadRatio } from '@/lib/currency';

export default function MergeCompareScreen() {
  const ranked = [...experiences].sort(
    (a, b) => experienceStats(b).priciest / experienceStats(b).cheapest - experienceStats(a).priciest / experienceStats(a).cheapest
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.kicker}>Merge Compare</Text>
        <Text style={styles.title}>Line up every provider on the same route</Text>
        <Text style={styles.body}>
          Pick a trip, see cheapest vs highest published price, batch sizes, and verified operators —
          built for all-India travel decisions.
        </Text>

        <View style={styles.statCard}>
          <Text style={styles.statValue}>{experiences.length}</Text>
          <Text style={styles.statLabel}>routes indexed (sample data)</Text>
        </View>

        <Text style={styles.section}>Widest price spreads</Text>
        {ranked.slice(0, 5).map((exp) => {
          const { cheapest, priciest } = experienceStats(exp);
          return (
            <View key={exp.id} style={styles.spreadRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.spreadName}>{exp.name}</Text>
                <Text style={styles.spreadMeta}>{exp.state}</Text>
              </View>
              <Text style={styles.spreadRatio}>{priceSpreadRatio(cheapest, priciest)}</Text>
              <Text style={styles.spreadRange}>
                {formatINR(cheapest)} – {formatINR(priciest)}
              </Text>
            </View>
          );
        })}

        <Text style={styles.section}>Compare a route</Text>
        {experiences.map((exp) => (
          <PriceSpreadCard
            key={exp.id}
            experience={exp}
            onPress={() => router.push(`/experience/${exp.id}/merge`)}
          />
        ))}

        <PrimaryButton
          label="How we verify prices"
          variant="outline"
          onPress={() => router.push('/modal')}
          style={{ marginTop: 8 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.cream },
  scroll: { padding: 20, paddingBottom: 40 },
  kicker: { fontSize: 12, fontWeight: '700', color: theme.teal, textTransform: 'uppercase', letterSpacing: 0.8 },
  title: { fontSize: 24, fontWeight: '800', color: theme.ink, marginTop: 6, lineHeight: 30 },
  body: { fontSize: 14, color: theme.inkMuted, marginTop: 10, lineHeight: 20 },
  statCard: {
    marginTop: 20,
    backgroundColor: theme.brown,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  statValue: { fontSize: 36, fontWeight: '800', color: theme.white },
  statLabel: { fontSize: 13, color: theme.creamDark, marginTop: 4 },
  section: { fontSize: 17, fontWeight: '700', color: theme.ink, marginTop: 24, marginBottom: 12 },
  spreadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.white,
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: theme.border,
    gap: 8,
  },
  spreadName: { fontSize: 14, fontWeight: '600', color: theme.ink },
  spreadMeta: { fontSize: 11, color: theme.inkMuted },
  spreadRatio: { fontSize: 14, fontWeight: '800', color: theme.teal },
  spreadRange: { fontSize: 11, color: theme.inkMuted, maxWidth: 90, textAlign: 'right' },
});