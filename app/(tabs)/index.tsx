import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SearchBar } from '@/components/SearchBar';
import { ExperienceCard } from '@/components/ExperienceCard';
import { PriceSpreadCard } from '@/components/PriceSpreadCard';
import { theme } from '@/constants/theme';
import { indiaRegions } from '@/data/india-regions';
import { popularByOperatorCount, searchExperiences } from '@/lib/experience';

export default function ExploreScreen() {
  const [query, setQuery] = useState('');
  const popular = popularByOperatorCount(6);
  const spreadPicks = popular.slice(0, 3);
  const filtered = searchExperiences(query);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.brand}>Routemerge</Text>
        <Text style={styles.headline}>Every route. Every provider. One honest merge.</Text>
        <Text style={styles.sub}>
          Compare trips, transport, and stays across India — prices sourced from public listings.
        </Text>

        <SearchBar value={query} onChangeText={setQuery} />

        {!query ? (
          <>
            <Text style={styles.sectionTitle}>Explore India</Text>
            <Text style={styles.sectionHint}>States we cover and how much choice you have.</Text>
            <View style={styles.regionGrid}>
              {indiaRegions.map((r) => (
                <Pressable
                  key={r.id}
                  style={styles.regionCard}
                  onPress={() => router.push({ pathname: '/regions/[id]', params: { id: r.id, name: r.name } })}
                >
                  <Text style={styles.regionName}>{r.name}</Text>
                  <Text style={styles.regionMeta}>
                    {r.experienceCount} routes · up to {r.maxOperators} providers
                  </Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.sectionTitle}>Popular routes</Text>
            <Text style={styles.sectionHint}>More providers means more to compare.</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hScroll}>
              {popular.map((exp) => (
                <ExperienceCard
                  key={exp.id}
                  experience={exp}
                  onPress={() => router.push(`/experience/${exp.id}`)}
                />
              ))}
            </ScrollView>

            <Text style={styles.sectionTitle}>Same route. Not the same price.</Text>
            {spreadPicks.map((exp) => (
              <PriceSpreadCard
                key={exp.id}
                experience={exp}
                onPress={() => router.push(`/experience/${exp.id}/merge`)}
              />
            ))}
          </>
        ) : (
          <>
            <Text style={styles.sectionTitle}>Results</Text>
            {filtered.length === 0 ? (
              <Text style={styles.empty}>No routes match yet — try a state or trek name.</Text>
            ) : (
              filtered.map((exp) => (
                <PriceSpreadCard
                  key={exp.id}
                  experience={exp}
                  onPress={() => router.push(`/experience/${exp.id}`)}
                />
              ))
            )}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.cream },
  scroll: { padding: 20, paddingBottom: 40 },
  brand: { fontSize: 14, fontWeight: '700', color: theme.terracotta, letterSpacing: 1, textTransform: 'uppercase' },
  headline: { fontSize: 26, fontWeight: '800', color: theme.ink, marginTop: 8, lineHeight: 32 },
  sub: { fontSize: 14, color: theme.inkMuted, marginTop: 8, marginBottom: 20, lineHeight: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: theme.ink, marginTop: 24, marginBottom: 4 },
  sectionHint: { fontSize: 13, color: theme.inkMuted, marginBottom: 12 },
  regionGrid: { gap: 10 },
  regionCard: {
    backgroundColor: theme.white,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: theme.border,
  },
  regionName: { fontSize: 16, fontWeight: '700', color: theme.ink },
  regionMeta: { fontSize: 12, color: theme.inkMuted, marginTop: 4 },
  hScroll: { marginHorizontal: -20, paddingHorizontal: 20 },
  empty: { color: theme.inkMuted, fontSize: 14, marginTop: 8 },
});