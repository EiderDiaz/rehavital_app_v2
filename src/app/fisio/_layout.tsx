import { Stack } from 'expo-router';

import { SR } from '@/design/tokens';

export default function FisioLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: SR.bg },
      }}
    />
  );
}
