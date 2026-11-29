import { Stack, useLocalSearchParams, router } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { OperatorRow } from '@/components/OperatorRow';
import { PrimaryButton } from '@/components/PrimaryButton';
import { theme } from '@/constants/theme';
import { getExperienceById, sortOperators } from '@/lib/experience';

type SortKey = 'price' | 'batch' | 'verified';

export default function MergeProvidersScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const experience = getExperienceById(id ?? '');
  const [sort, setSort] = useState<SortKey>('price');
  const [picked, setPicked] = useState<string[]>([]);

  const operators = useMemo(
    () => (experience ? sortOperators(experience.operators, sort) : []),
    [experience, sort]
  );

  if (!experience) {
    return <Text style={styles.missing}>Route not found.</Text>;
  }

  const toggle = (opId: string) => {
    setPicked((prev) => {
      if (prev.includes(opId)) return prev.filter((x) => x !== opId);
      if (prev.length >= 2) return [prev[1], opId];
      return [...prev, opId];
    });
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Merge compare', headerTintColor: theme.brown }} />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text style={styles.route}>{experience.name}</Text>
        <Text style={styles.hint}>
          Select up to two providers for a side-by-side merge. Sorted by {sort}.
        </Text>

        <View style={styles.sortRow}>
          {(['price', 'batch', 'verified'] as const).map((key) => (
            <PrimaryButton
              key={key}
              label={key === 'price' ? 'Price' : key === 'batch' ? 'Batch size' : 'Verified'}
              variant={sort === key ? 'secondary' : 'outline'}
              onPress={() => setSort(key)}
              style={styles.sortBtn}
            />
          ))}
        </View>

        {operators.map((op, i) => (
          <OperatorRow
            key={op.id}
            operator={op}
            rank={i + 1}
            selected={picked.includes(op.id)}
            onToggle={() => toggle(op.id)}
          />
        ))}

        <PrimaryButton
          label="Side-by-side merge"
          disabled={picked.length !== 2}
          onPress={() =>
            router.push({
              pathname: '/compare',
              params: { experienceId: experience.id, a: picked[0], b: picked[1] },
            })
          }
          style={{ marginTop: 16 }}
        />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: theme.cream },
  content: { padding: 20, paddingBottom: 40 },
  missing: { margin: 20, color: theme.inkMuted },
  route: { fontSize: 20, fontWeight: '800', color: theme.ink },
  hint: { fontSize: 13, color: theme.inkMuted, marginTop: 6, marginBottom: 16 },
  sortRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  sortBtn: { paddingVertical: 8, paddingHorizontal: 12, flexGrow: 1, minWidth: '30%' },
});