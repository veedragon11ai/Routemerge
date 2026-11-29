import { Pressable, StyleSheet, Text, View } from 'react-native';
import { theme } from '@/constants/theme';
import { formatINR, priceSpreadRatio } from '@/lib/currency';
import type { Experience } from '@/data/types';
import { experienceStats } from '@/lib/experience';

type Props = {
  experience: Experience;
  onPress: () => void;
};

export function PriceSpreadCard({ experience, onPress }: Props) {
  const { cheapest, priciest, operatorCount } = experienceStats(experience);
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Text style={styles.title}>{experience.name}</Text>
      <Text style={styles.meta}>
        {experience.state} · {operatorCount} providers · {experience.durationLabel}
      </Text>
      <View style={styles.row}>
        <View style={styles.priceCol}>
          <Text style={styles.label}>Lowest</Text>
          <Text style={styles.cheap}>{formatINR(cheapest)}</Text>
        </View>
        <View style={styles.mid}>
          <Text style={styles.ratio}>{priceSpreadRatio(cheapest, priciest)}</Text>
          <Text style={styles.ratioHint}>spread</Text>
        </View>
        <View style={styles.priceCol}>
          <Text style={styles.label}>Highest</Text>
          <Text style={styles.pricey}>{formatINR(priciest)}</Text>
        </View>
      </View>
      <Text style={styles.cta}>Merge compare providers →</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.white,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.border,
    marginBottom: 12,
  },
  title: { fontSize: 17, fontWeight: '700', color: theme.ink },
  meta: { marginTop: 4, fontSize: 13, color: theme.inkMuted },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    justifyContent: 'space-between',
  },
  priceCol: { flex: 1 },
  label: { fontSize: 11, color: theme.inkMuted, textTransform: 'uppercase', letterSpacing: 0.5 },
  cheap: { fontSize: 18, fontWeight: '700', color: theme.success, marginTop: 2 },
  pricey: { fontSize: 18, fontWeight: '700', color: theme.brown, marginTop: 2 },
  mid: { alignItems: 'center', paddingHorizontal: 8 },
  ratio: { fontSize: 16, fontWeight: '700', color: theme.teal },
  ratioHint: { fontSize: 10, color: theme.inkMuted },
  cta: { marginTop: 12, fontSize: 14, fontWeight: '600', color: theme.terracotta },
});