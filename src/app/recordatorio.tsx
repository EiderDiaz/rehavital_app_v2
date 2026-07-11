import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SButton } from '@/design/SButton';
import { SIcon } from '@/design/SIcon';
import { SText } from '@/design/SText';
import { SR } from '@/design/tokens';
import { todayPlan } from '@/data/mock';

// SeniorReminder (§4.2): maqueta del recordatorio. Alto contraste sobre fondo
// oscuro, 2 botones enormes apilados. (Las push reales quedan fuera de v0.)

export default function SeniorReminder() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const exercise = todayPlan[0];

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 24 }]}>
      <View style={styles.body}>
        <View style={styles.bellWrap}>
          <SIcon name="bell" size={44} color="#f2ead9" />
        </View>
        <SText v="title" color="#ffffff" style={styles.center}>
          Es hora de moverse un poquito
        </SText>
        <SText v="titleSm" color="#f2ead9" style={styles.center}>
          {exercise.name}
        </SText>
        <SText v="bodyLg" color="#cfc7b8" style={styles.center}>
          {exercise.timeLabel} · Lleva 12 días seguidos, no la corte 🌿
        </SText>
      </View>
      <View style={styles.actions}>
        <SButton
          label="Empezar ahora"
          icon="play"
          onPress={() => router.replace(`/ejercicio/${exercise.id}`)}
          style={styles.bigCta}
        />
        <SButton
          label="En un ratito"
          variant="secondary"
          icon="clock"
          onPress={() => router.back()}
          style={styles.bigCta}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#181611',
    padding: 24,
    justifyContent: 'space-between',
  },
  body: { alignItems: 'center', gap: 16, marginTop: 30 },
  bellWrap: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  center: { textAlign: 'center' },
  actions: { gap: 14, maxWidth: 480, width: '100%', alignSelf: 'center' },
  bigCta: { minHeight: 80 },
});
