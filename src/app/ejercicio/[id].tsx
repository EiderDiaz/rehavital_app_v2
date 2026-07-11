import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SButton } from '@/design/SButton';
import { SCard } from '@/design/SCard';
import { SIcon } from '@/design/SIcon';
import { SListen } from '@/design/SListen';
import { SText } from '@/design/SText';
import { SR, target } from '@/design/tokens';
import { todayPlan } from '@/data/mock';
import { useDay } from '@/state/day';
import { useIntake } from '@/state/intake';

// SeniorExercise (§4.2): una acción por pantalla. Botón gigante "Ya terminé",
// "Escuchar instrucciones", consejo del fisio en grande.

export default function SeniorExercise() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { ready, screening, baseline } = useIntake();
  const { complete } = useDay();

  if (!ready) return null;
  if (!screening || screening.requiresReferral || !baseline) return <Redirect href="/" />;

  const exercise = todayPlan.find((e) => e.id === id);
  if (!exercise) return <Redirect href="/hoy" />;

  const finish = () => {
    complete(exercise.id);
    router.back();
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 12 }]}>
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Atrás"
          style={({ pressed }) => [styles.back, { opacity: pressed ? 0.7 : 1 }]}
        >
          <SIcon name="back" size={26} color={SR.green} />
          <SText v="bodyBold" color={SR.green}>
            Atrás
          </SText>
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <SText v="title">{exercise.name}</SText>
        <SListen
          text={`${exercise.name}. ${exercise.detail} Consejo de su fisio: ${exercise.advice} Cuando acabe, toque el botón verde grande que dice: Ya terminé.`}
        />
        <SCard style={styles.detailCard}>
          <SText v="titleSm" color={SR.green}>
            {exercise.detail}
          </SText>
        </SCard>
        <View style={styles.advice}>
          <View style={styles.adviceHeader}>
            <SIcon name="msg" size={24} color={SR.amber} />
            <SText v="bodyBold" color={SR.amber}>
              Su fisio le dice
            </SText>
          </View>
          <SText v="bodyLg">{exercise.advice}</SText>
        </View>
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <SButton label="Ya terminé" icon="check" onPress={finish} style={styles.bigCta} />
        <SButton label="Ahora no puedo" variant="secondary" onPress={() => router.back()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: SR.bg },
  header: { paddingHorizontal: 20, minHeight: 48, justifyContent: 'center' },
  back: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: target.min,
    alignSelf: 'flex-start',
    paddingRight: 16,
  },
  content: {
    padding: 20,
    gap: 18,
    paddingBottom: 24,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  detailCard: { paddingVertical: 28 },
  advice: {
    backgroundColor: SR.amberSoft,
    borderRadius: 20,
    padding: 20,
    gap: 10,
  },
  adviceHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  footer: {
    padding: 20,
    paddingTop: 12,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: SR.hairline,
    backgroundColor: SR.bg,
  },
  bigCta: { minHeight: 84 },
});
