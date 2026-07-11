import { Stack } from 'expo-router';

import { SR } from '@/design/tokens';

export default function IntakeLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: SR.bg },
      }}
    />
  );
}
