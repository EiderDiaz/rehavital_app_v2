import { ScrollView, Share, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SButton } from '@/design/SButton';
import { SCard } from '@/design/SCard';
import { SIcon } from '@/design/SIcon';
import { SListen } from '@/design/SListen';
import { SText } from '@/design/SText';
import { SR } from '@/design/tokens';
import { caregiver, mockStreak, mockWeek, todayPlan } from '@/data/mock';
import { useDay } from '@/state/day';
import { useIntake } from '@/state/intake';

// SeniorProgress (§4.2): racha gigante + semana como checks (sin gráficas
// densas) + "Mandar a mi hija" (aviso al cuidador).

const dayLetters = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

export default function SeniorProgress() {
  const insets = useSafeAreaInsets();
  const { profile } = useIntake();
  const { completed } = useDay();

  const todayDone = completed.length === todayPlan.length;
  // La semana mock termina en "hoy": los días previos vienen de mockWeek.
  const todayIndex = mockWeek.findIndex((d) => d === null);
  const week = mockWeek.map((d, i) => (i === todayIndex ? todayDone : d));
  const streak = todayDone ? mockStreak + 1 : mockStreak;

  const share = () => {
    Share.share({
      message: `${profile?.name} lleva ${streak} días seguidos con sus ejercicios de Rehavital. Hoy completó ${completed.length} de ${todayPlan.length}. 🌿`,
    }).catch(() => {});
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
    >
      <SText v="title">Mi avance</SText>
      <SListen
        text={`Su avance. Lleva ${streak} días seguidos haciendo sus ejercicios. Muy bien. Esta semana ha cumplido ${week.filter(Boolean).length} días. Si quiere, puede mandarle su avance a ${caregiver.name}, ${caregiver.relationship}.`}
      />

      <SCard style={styles.streakCard}>
        <SIcon name="flame" size={52} color={SR.amber} />
        <SText v="dataXL" color={SR.ink}>
          {streak}
        </SText>
        <SText v="action" color={SR.inkSoft}>
          días seguidos
        </SText>
        <SText v="body" color={SR.inkSoft}>
          ¡Qué constancia! Siga así.
        </SText>
      </SCard>

      <SCard style={styles.weekCard}>
        <SText v="bodyBold">Esta semana</SText>
        <View style={styles.weekRow}>
          {week.map((done, i) => (
            <View key={i} style={styles.dayCol}>
              <View
                style={[
                  styles.dayCircle,
                  done === true && styles.dayDone,
                  i === todayIndex && styles.dayToday,
                ]}
              >
                {done === true ? (
                  <SIcon name="check" size={24} color={SR.onDark} />
                ) : (
                  <SText v="bodyBold" color={SR.inkSoft}>
                    {dayLetters[i]}
                  </SText>
                )}
              </View>
              <SText v="navLabel" color={SR.inkSoft}>
                {dayLetters[i]}
              </SText>
            </View>
          ))}
        </View>
      </SCard>

      <SButton
        label={`Mandar a ${caregiver.name}, ${caregiver.relationship}`}
        variant="care"
        icon="send"
        onPress={share}
      />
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
  streakCard: { alignItems: 'center', gap: 4, paddingVertical: 28 },
  weekCard: { gap: 14 },
  weekRow: { flexDirection: 'row', justifyContent: 'space-between' },
  dayCol: { alignItems: 'center', gap: 6 },
  dayCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: SR.bg,
    borderWidth: 2,
    borderColor: SR.hairline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayDone: { backgroundColor: SR.green, borderColor: SR.green },
  dayToday: { borderColor: SR.amber, borderWidth: 3 },
});
