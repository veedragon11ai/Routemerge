import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '@/constants/theme';
import { formatINR } from '@/lib/currency';
import { getExperienceById } from '@/lib/experience';

export default function SideBySideCompareScreen() {
  const { experienceId, a, b } = useLocalSearchParams<{
    experienceId: string;
    a: string;
    b: string;
  }>();
  const experience = getExperienceById(experienceId ?? '');
  const opA = experience?.operators.find((o) => o.id === a);
  const opB = experience?.operators.find((o) => o.id === b);

  if (!experience || !opA || !opB) {
    return <Text style={styles.missing}>Could not load comparison.</Text>;
  }

  const diff = opB.price - opA.price;

  return (
    <>
      <Stack.Screen options={{ title: 'Side by side', headerTintColor: theme.brown }} />
      <View style={styles.wrap}>
        <Text style={styles.route}>{experience.name}</Text>
        <View style={styles.columns}>
          <View style={styles.col}>
            <Text style={styles.name}>{opA.name}</Text>
            <Text style={styles.price}>{formatINR(opA.price)}</Text>
            <Text style={styles.line}>Batch {opA.batchMin}–{opA.batchMax}</Text>
            <Text style={styles.line}>{opA.verified ? 'Verified listing' : 'Unverified'}</Text>
            <Text style={styles.line}>{opA.highlights.join(', ')}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.col}>
            <Text style={styles.name}>{opB.name}</Text>
            <Text style={styles.price}>{formatINR(opB.price)}</Text>
            <Text style={styles.line}>Batch {opB.batchMin}–{opB.batchMax}</Text>
            <Text style={styles.line}>{opB.verified ? 'Verified listing' : 'Unverified'}</Text>
            <Text style={styles.line}>{opB.highlights.join(', ')}</Text>
          </View>
        </View>
        <Text style={styles.diff}>
          Difference: {formatINR(Math.abs(diff))} ({diff >= 0 ? 'B costs more' : 'A costs more'})
        </Text>
        <Text style={styles.disclaimer}>
          Prices are sample/illustrative for the app build. Confirm with the provider before booking.
        </Text>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: theme.cream, padding: 20 },
  missing: { margin: 20, color: theme.inkMuted },
  route: { fontSize: 16, fontWeight: '700', color: theme.ink, marginBottom: 16 },
  columns: { flexDirection: 'row', backgroundColor: theme.white, borderRadius: 16, borderWidth: 1, borderColor: theme.border },
  col: { flex: 1, padding: 16 },
  divider: { width: 1, backgroundColor: theme.border },
  name: { fontSize: 14, fontWeight: '700', color: theme.brown },
  price: { fontSize: 22, fontWeight: '800', color: theme.teal, marginTop: 8 },
  line: { fontSize: 12, color: theme.inkMuted, marginTop: 8, lineHeight: 18 },
  diff: { marginTop: 20, fontSize: 15, fontWeight: '600', color: theme.ink },
  disclaimer: { marginTop: 16, fontSize: 11, color: theme.inkMuted, lineHeight: 16 },
});