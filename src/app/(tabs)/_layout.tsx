import { Redirect, Tabs } from 'expo-router';

import { SBottomNav, SNavItem } from '@/design/SBottomNav';
import { SR } from '@/design/tokens';
import { useIntake } from '@/state/intake';

// Tab bar de 3 pestañas (§3.1): Hoy · Mi avance · Ayuda. Ícono + etiqueta siempre.

const items: SNavItem[] = [
  { key: 'hoy', label: 'Hoy', icon: 'sun' },
  { key: 'avance', label: 'Mi avance', icon: 'flame' },
  { key: 'ayuda', label: 'Ayuda', icon: 'help' },
];

export default function TabsLayout() {
  // El uso diario está bloqueado hasta completar el tamizaje sin derivación pendiente (§3.2).
  const { ready, screening, baseline } = useIntake();
  if (!ready) return null;
  if (!screening || screening.requiresReferral || !baseline) return <Redirect href="/" />;

  return (
    <Tabs
      tabBar={({ state, navigation }) => (
        <SBottomNav
          items={items}
          activeKey={state.routes[state.index]?.name ?? 'hoy'}
          onSelect={(key) => navigation.navigate(key)}
        />
      )}
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: SR.bg },
      }}
    >
      <Tabs.Screen name="hoy" />
      <Tabs.Screen name="avance" />
      <Tabs.Screen name="ayuda" />
    </Tabs>
  );
}
