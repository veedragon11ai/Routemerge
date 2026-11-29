import { Pressable, StyleSheet, Text, View } from 'react-native';
import { theme } from '@/constants/theme';
import { formatINR } from '@/lib/currency';
import type { OperatorOffer } from '@/data/types';

type Props = {
  operator: OperatorOffer;
  rank: number;
  selected: boolean;
  onToggle: () => void;
};

export function OperatorRow({ operator, rank, selected, onToggle }: Props) {
  return (
    <Pressable
      style={[styles.row, selected && styles.rowSelected]}
      onPress={onToggle}
    >
      <View style={styles.rank}>
        <Text style={styles.rankText}>#{rank}</Text>
      </View>
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.name}>{operator.name}</Text>
          {operator.verified ? (
            <Text style={styles.verified}>Verified</Text>
          ) : null}
        </View>
        <Text style={styles.batch}>
          Batches {operator.batchMin}–{operator.batchMax} · {operator.highlights.join(' · ')}
        </Text>
      </View>
      <Text style={styles.price}>{formatINR(operator.price)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    backgroundColor: theme.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.border,
    marginBottom: 8,
  },
  rowSelected: {
    borderColor: theme.teal,
    backgroundColor: theme.cream,
  },
  rank: {
    width: 36,
    alignItems: 'center',
  },
  rankText: { fontSize: 12, fontWeight: '700', color: theme.inkMuted },
  body: { flex: 1, paddingRight: 8 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  name: { fontSize: 15, fontWeight: '600', color: theme.ink, flexShrink: 1 },
  verified: {
    fontSize: 10,
    fontWeight: '700',
    color: theme.success,
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  batch: { marginTop: 4, fontSize: 12, color: theme.inkMuted },
  price: { fontSize: 15, fontWeight: '700', color: theme.brown },
});