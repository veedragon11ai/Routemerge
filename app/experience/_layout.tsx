import { Stack } from 'expo-router';
import { theme } from '@/constants/theme';

export default function ExperienceLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: theme.cream },
        headerTintColor: theme.brown,
        contentStyle: { backgroundColor: theme.cream },
      }}
    />
  );
}