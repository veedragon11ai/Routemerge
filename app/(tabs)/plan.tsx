import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton } from '@/components/PrimaryButton';
import { theme } from '@/constants/theme';
import { sampleStays, sampleTransport } from '@/data/plan-mock';
import { formatINR } from '@/lib/currency';
import { router } from 'expo-router';

export default function PlanTripScreen() {
  const [from, setFrom] = useState('Delhi');
  const [to, setTo] = useState('Uttarakhand');
  const [travelers, setTravelers] = useState('4');
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const transportTotal = sampleTransport[1]?.price ?? 0;
  const stayTotal = (sampleStays[1]?.pricePerNight ?? 0) * 2;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Plan your trip</Text>
        <Text style={styles.sub}>All-India routes with merge-compare on every leg.</Text>

        {step === 1 && (
          <View style={styles.card}>
            <Text style={styles.label}>From</Text>
            <TextInput style={styles.input} value={from} onChangeText={setFrom} />
            <Text style={styles.label}>To</Text>
            <TextInput style={styles.input} value={to} onChangeText={setTo} />
            <Text style={styles.label}>Travelers</Text>
            <TextInput style={styles.input} value={travelers} onChangeText={setTravelers} keyboardType="number-pad" />
            <PrimaryButton label="Compare transport" onPress={() => setStep(2)} style={{ marginTop: 16 }} />
          </View>
        )}

        {step === 2 && (
          <View>
            <Text style={styles.section}>Transport comparison</Text>
            {sampleTransport.map((t) => (
              <View key={t.id} style={styles.rowCard}>
                <Text style={styles.rowTitle}>{t.operator}</Text>
                <Text style={styles.rowMeta}>
                  {t.mode.toUpperCase()} · {t.route} · {t.duration}
                </Text>
                <Text style={styles.price}>{formatINR(t.price)}</Text>
              </View>
            ))}
            <PrimaryButton label="Pick stays" onPress={() => setStep(3)} style={{ marginTop: 12 }} />
          </View>
        )}

        {step === 3 && (
          <View>
            <Text style={styles.section}>Curated stays</Text>
            {sampleStays.map((s) => (
              <View key={s.id} style={styles.rowCard}>
                <Text style={styles.rowTitle}>{s.name}</Text>
                <Text style={styles.rowMeta}>
                  {s.location} · {s.tag} · ★ {s.rating}
                </Text>
                <Text style={styles.price}>{formatINR(s.pricePerNight)}/night</Text>
              </View>
            ))}
            <View style={styles.summary}>
              <Text style={styles.summaryTitle}>Trip summary (estimate)</Text>
              <Text style={styles.summaryLine}>Transport: {formatINR(transportTotal)} × {travelers} pax</Text>
              <Text style={styles.summaryLine}>Stays: {formatINR(stayTotal)} × {travelers} nights approx.</Text>
            </View>
            <PrimaryButton
              label="Save to My Trips"
              onPress={() => router.push('/(tabs)/trips')}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.cream },
  scroll: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 24, fontWeight: '800', color: theme.ink },
  sub: { fontSize: 14, color: theme.inkMuted, marginTop: 6, marginBottom: 20 },
  card: {
    backgroundColor: theme.white,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.border,
  },
  label: { fontSize: 12, fontWeight: '600', color: theme.inkMuted, marginTop: 12 },
  input: {
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 10,
    padding: 12,
    marginTop: 6,
    fontSize: 16,
    color: theme.ink,
    backgroundColor: theme.cream,
  },
  section: { fontSize: 17, fontWeight: '700', color: theme.ink, marginBottom: 12 },
  rowCard: {
    backgroundColor: theme.white,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: theme.border,
  },
  rowTitle: { fontSize: 16, fontWeight: '700', color: theme.ink },
  rowMeta: { fontSize: 12, color: theme.inkMuted, marginTop: 4 },
  price: { fontSize: 16, fontWeight: '700', color: theme.teal, marginTop: 8 },
  summary: {
    marginTop: 16,
    padding: 16,
    backgroundColor: theme.brown,
    borderRadius: 14,
  },
  summaryTitle: { color: theme.white, fontWeight: '700', fontSize: 16 },
  summaryLine: { color: theme.creamDark, marginTop: 6, fontSize: 13 },
});