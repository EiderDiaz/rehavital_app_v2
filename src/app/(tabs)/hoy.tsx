import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SCard } from '@/design/SCard';
import { SIcon } from '@/design/SIcon';
import { SListen } from '@/design/SListen';
import { SRing } from '@/design/SRing';
import { SText } from '@/design/SText';
import { radius, SR, target } from '@/design/tokens';
import { todayPlan } from '@/data/mock';
import { useDay } from '@/state/day';
import { useIntake } from '@/state/intake';

// SeniorToday (§4.2): 1 tarjeta dominante "Ahora toca", el resto en filas
// grandes, hora en palabras. "Plan" vive fusionado aquí (§3.1).

function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Buenos días';
  if (h < 19) return 'Buenas tardes';
  return 'Buenas noches';
}

export default function SeniorToday() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { profile } = useIntake();
  const { completed } = useDay();

  const next = todayPlan.find((e) => !completed.includes(e.id));
  const rest = todayPlan.filter((e) => e.id !== next?.id);
  const doneCount = completed.length;

  const listenText = next
    ? `${greeting()}, ${profile?.name}. Hoy lleva ${doneCount} de ${todayPlan.length} ejercicios. Ahora toca: ${next.name}, ${next.timeLabel.toLowerCase()}. Toque el botón verde grande para empezar.`
    : `${greeting()}, ${profile?.name}. Ya terminó todos sus ejercicios de hoy. Muy bien. Descanse.`;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
    >
      <SText v="title">
        {greeting()},{'\n'}
        {profile?.name}
      </SText>
      <View style={styles.topRow}>
        <SRing progress={doneCount / todayPlan.length} size={96} stroke={11}>
          <SText v="action" color={SR.green}>
            {doneCount}/{todayPlan.length}
          </SText>
        </SRing>
        <SListen text={listenText} />
      </View>

      {next ? (
        <Pressable
          onPress={() => router.push(`/ejercicio/${next.id}`)}
          accessibilityRole="button"
          accessibilityLabel={`Ahora toca: ${next.name}. Empezar.`}
          style={({ pressed }) => [styles.nextCard, { opacity: pressed ? 0.9 : 1 }]}
        >
          <SText v="bodyBold" color={SR.greenSoft}>
            AHORA TOCA
          </SText>
          <SText v="titleSm" color={SR.onDark}>
            {next.name}
          </SText>
          <View style={styles.nextTime}>
            <SIcon name="clock" size={24} color={SR.greenSoft} />
            <SText v="bodyLg" color={SR.greenSoft}>
              {next.timeLabel}
            </SText>
          </View>
          <View style={styles.nextCta}>
            <SIcon name="play" size={26} color={SR.green} />
            <SText v="action" color={SR.green}>
              Empezar
            </SText>
          </View>
        </Pressable>
      ) : (
        <SCard style={styles.doneCard}>
          <SIcon name="check" size={44} color={SR.green} />
          <SText v="titleSm" color={SR.green}>
            ¡Terminó por hoy!
          </SText>
          <SText v="bodyLg" color={SR.inkSoft}>
            Ya hizo todos sus ejercicios. Descanse.
          </SText>
        </SCard>
      )}

      {rest.length > 0 ? (
        <>
          <SText v="bodyBold" color={SR.inkSoft}>
            Lo demás de hoy
          </SText>
          {rest.map((e) => {
            const done = completed.includes(e.id);
            return (
              <Pressable
                key={e.id}
                onPress={done ? undefined : () => router.push(`/ejercicio/${e.id}`)}
                accessibilityRole="button"
                accessibilityLabel={done ? `${e.name}: ya terminado` : `${e.name}, ${e.timeLabel}`}
                style={({ pressed }) => [styles.row, { opacity: pressed && !done ? 0.85 : 1 }]}
              >
                <View style={[styles.rowIcon, done && styles.rowIconDone]}>
                  <SIcon
                    name={done ? 'check' : 'clock'}
                    size={26}
                    color={done ? SR.onDark : SR.inkSoft}
                  />
                </View>
                <View style={styles.rowText}>
                  <SText
                    v="action"
                    color={done ? SR.inkSoft : SR.ink}
                    style={done ? styles.strike : undefined}
                  >
                    {e.name}
                  </SText>
                  <SText v="body" color={SR.inkSoft}>
                    {done ? 'Ya terminado' : e.timeLabel}
                  </SText>
                </View>
                {!done ? <SIcon name="chevR" size={26} color={SR.inkSoft} /> : null}
              </Pressable>
            );
          })}
        </>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: SR.bg },
  content: {
    padding: 20,
    gap: 18,
    paddingBottom: 32,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  nextCard: {
    backgroundColor: SR.green,
    borderRadius: radius.card,
    padding: 24,
    gap: 10,
  },
  nextTime: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  nextCta: {
    marginTop: 8,
    backgroundColor: SR.card,
    borderRadius: radius.control,
    minHeight: target.button,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  doneCard: { alignItems: 'center', gap: 8, paddingVertical: 32 },
  row: {
    backgroundColor: SR.card,
    borderRadius: radius.control,
    borderWidth: 1,
    borderColor: SR.hairline,
    padding: 16,
    minHeight: 84,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  rowIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: SR.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowIconDone: { backgroundColor: SR.green },
  rowText: { flex: 1, gap: 2 },
  strike: { textDecorationLine: 'line-through' },
});
