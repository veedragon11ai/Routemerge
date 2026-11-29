import { Stack, useLocalSearchParams, router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '@/components/PrimaryButton';
import { theme } from '@/constants/theme';
import { formatINR, priceSpreadRatio } from '@/lib/currency';
import { experienceStats, getExperienceById } from '@/lib/experience';

export default function ExperienceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const experience = getExperienceById(id ?? '');

  if (!experience) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>Route not found.</Text>
      </View>
    );
  }

  const { cheapest, priciest, operatorCount } = experienceStats(experience);

  return (
    <>
      <Stack.Screen options={{ title: experience.name, headerTintColor: theme.brown }} />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text style={styles.state}>{experience.state}</Text>
        <Text style={styles.summary}>{experience.summary}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.meta}>{experience.durationLabel}</Text>
          {experience.maxElevationM ? <Text style={styles.meta}>{experience.maxElevationM} m</Text> : null}
          {experience.difficulty ? <Text style={styles.meta}>{experience.difficulty}</Text> : null}
        </View>

        <View style={styles.spreadBox}>
          <Text style={styles.spreadTitle}>Price spread across {operatorCount} providers</Text>
          <View style={styles.spreadRow}>
            <View>
              <Text style={styles.spreadLabel}>Lowest</Text>
              <Text style={styles.cheap}>{formatINR(cheapest)}</Text>
            </View>
            <Text style={styles.ratio}>{priceSpreadRatio(cheapest, priciest)}</Text>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.spreadLabel}>Highest</Text>
              <Text style={styles.pricey}>{formatINR(priciest)}</Text>
            </View>
          </View>
        </View>

        <PrimaryButton
          label="Merge compare all providers"
          onPress={() => router.push(`/experience/${experience.id}/merge`)}
        />
        <PrimaryButton
          label="Add to trip plan"
          variant="outline"
          onPress={() => router.push('/(tabs)/plan')}
          style={{ marginTop: 10 }}
        />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: theme.cream },
  content: { padding: 20, paddingBottom: 40 },
  missing: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  missingText: { color: theme.inkMuted },
  state: { fontSize: 14, fontWeight: '600', color: theme.teal },
  summary: { fontSize: 16, color: theme.ink, marginTop: 10, lineHeight: 24 },
  metaRow: { flexDirection: 'row', gap: 12, marginTop: 14 },
  meta: { fontSize: 13, color: theme.inkMuted },
  spreadBox: {
    marginTop: 24,
    marginBottom: 24,
    backgroundColor: theme.white,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.border,
  },
  spreadTitle: { fontSize: 15, fontWeight: '700', color: theme.ink },
  spreadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
  },
  spreadLabel: { fontSize: 11, color: theme.inkMuted, textTransform: 'uppercase' },
  cheap: { fontSize: 20, fontWeight: '800', color: theme.success, marginTop: 4 },
  pricey: { fontSize: 20, fontWeight: '800', color: theme.brown, marginTop: 4 },
  ratio: { fontSize: 18, fontWeight: '800', color: theme.teal },
});