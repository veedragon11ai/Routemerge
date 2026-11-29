import { Stack, useLocalSearchParams, router } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { PriceSpreadCard } from '@/components/PriceSpreadCard';
import { theme } from '@/constants/theme';
import { indiaRegions } from '@/data/india-regions';
import { searchExperiences } from '@/lib/experience';

export default function RegionScreen() {
  const { id, name } = useLocalSearchParams<{ id: string; name?: string }>();
  const region = indiaRegions.find((r) => r.id === id);
  const title = name ?? region?.name ?? 'India';
  const list = searchExperiences('', title);

  return (
    <>
      <Stack.Screen options={{ title, headerTintColor: theme.brown }} />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text style={styles.hint}>
          {list.length > 0
            ? `${list.length} routes with provider merge-compare in this region.`
            : 'More routes coming soon — browse all India from Explore.'}
        </Text>
        {list.map((exp) => (
          <PriceSpreadCard
            key={exp.id}
            experience={exp}
            onPress={() => router.push(`/experience/${exp.id}`)}
          />
        ))}
        {list.length === 0 && (
          <Text style={styles.hint}>
            Tap Explore to see all indexed India routes.
          </Text>
        )}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: theme.cream },
  content: { padding: 20, paddingBottom: 40 },
  hint: { fontSize: 14, color: theme.inkMuted, marginBottom: 16 },
});