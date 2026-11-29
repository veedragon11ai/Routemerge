import { Pressable, StyleSheet, Text, View } from 'react-native';
import { theme } from '@/constants/theme';
import { formatINR } from '@/lib/currency';
import type { Experience } from '@/data/types';
import { experienceStats } from '@/lib/experience';

type Props = {
  experience: Experience;
  onPress: () => void;
};

const categoryLabel: Record<Experience['category'], string> = {
  trek: 'Trek',
  weekend: 'Weekend',
  pilgrimage: 'Pilgrimage',
  beach: 'Beach',
  heritage: 'Heritage',
  wildlife: 'Wildlife',
  backwaters: 'Backwaters',
};

export function ExperienceCard({ experience, onPress }: Props) {
  const { fromPrice, operatorCount } = experienceStats(experience);
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.badgeRow}>
        <Text style={styles.badge}>{categoryLabel[experience.category]}</Text>
        {experience.difficulty ? (
          <Text style={styles.badgeMuted}>{experience.difficulty}</Text>
        ) : null}
      </View>
      <Text style={styles.title}>{experience.name}</Text>
      <Text style={styles.state}>{experience.state}</Text>
      <View style={styles.metaRow}>
        <Text style={styles.meta}>{experience.durationLabel}</Text>
        {experience.maxElevationM ? (
          <Text style={styles.meta}>{experience.maxElevationM} m</Text>
        ) : null}
      </View>
      <View style={styles.footer}>
        <Text style={styles.from}>from {formatINR(fromPrice)}</Text>
        <Text style={styles.ops}>{operatorCount} providers</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 200,
    marginRight: 12,
    backgroundColor: theme.white,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: theme.border,
  },
  badgeRow: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  badge: {
    fontSize: 10,
    fontWeight: '700',
    color: theme.brown,
    backgroundColor: theme.creamDark,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    overflow: 'hidden',
  },
  badgeMuted: { fontSize: 10, color: theme.inkMuted, alignSelf: 'center' },
  title: { fontSize: 15, fontWeight: '700', color: theme.ink },
  state: { fontSize: 12, color: theme.inkMuted, marginTop: 2 },
  metaRow: { flexDirection: 'row', gap: 10, marginTop: 8 },
  meta: { fontSize: 11, color: theme.inkMuted },
  footer: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  from: { fontSize: 14, fontWeight: '700', color: theme.teal },
  ops: { fontSize: 11, color: theme.inkMuted },
});