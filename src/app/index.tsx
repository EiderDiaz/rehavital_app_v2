import { Redirect } from 'expo-router';

import { useIntake } from '@/state/intake';

// Gate de primer uso (§3.2): sin tamizaje completado no se llega a ninguna otra
// pantalla. Riesgo alto (derivación pendiente) queda bloqueado en el resultado.

export default function Index() {
  const { ready, screening, baseline } = useIntake();

  if (!ready) return null;
  if (!screening) return <Redirect href="/intake" />;
  if (screening.requiresReferral || !baseline) return <Redirect href="/intake/riesgo" />;
  return <Redirect href="/hoy" />;
}
