import { StatusBar } from 'expo-status-bar';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { theme } from '@/constants/theme';

export default function ModalScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>How Routemerge verifies listings</Text>
      <Text style={styles.body}>
        Providers are indexed from publicly listed prices. We date-stamp checks and flag verified
        operators when documentation matches. Nobody pays for placement in merge-compare — ordering
        is by price, batch size, or verification only.
      </Text>
      <Text style={styles.body}>
        Before you pay anyone, confirm dates, inclusions, and cancellation on the provider&apos;s own page.
      </Text>
      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.cream,
    padding: 24,
    paddingTop: 32,
  },
  title: { fontSize: 22, fontWeight: '800', color: theme.ink, marginBottom: 16 },
  body: { fontSize: 15, color: theme.inkMuted, lineHeight: 22, marginBottom: 12 },
});