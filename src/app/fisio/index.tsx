import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SAvatar } from '@/design/SAvatar';
import { SCard } from '@/design/SCard';
import { SIcon, IconName } from '@/design/SIcon';
import { SText } from '@/design/SText';
import { radius, SR, target } from '@/design/tokens';
import { therapistPatients, TherapistPatient } from '@/data/mock';

// SeniorTherapistPatients (§4.3): fichas con edad, riesgo del tamizaje,
// cuidador visible y alerta con ícono + etiqueta. FAB de dictado con etiqueta.

const riskChip: Record<
  TherapistPatient['risk'],
  { icon: IconName; label: string; fg: string; bg: string }
> = {
  low: { icon: 'check', label: 'Riesgo bajo', fg: SR.green, bg: SR.greenSoft },
  moderate: { icon: 'warn', label: 'Riesgo moderado', fg: SR.amber, bg: SR.amberSoft },
  high: { icon: 'warn', label: 'Ver médico', fg: SR.alert, bg: '#f3ded9' },
};

const avatarTones = ['green', 'amber', 'care'] as const;

export default function SeniorTherapistPatients() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const alerted = therapistPatients.find((p) => p.inactiveDays);

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}>
        <View style={styles.header}>
          <View>
            <SText v="title">Pacientes</SText>
            <SText v="body" color={SR.inkSoft}>
              Modo fisioterapeuta
            </SText>
          </View>
          <Pressable
            onPress={() => router.replace('/')}
            accessibilityRole="button"
            accessibilityLabel="Salir del modo fisio"
            style={({ pressed }) => [styles.exit, { opacity: pressed ? 0.7 : 1 }]}
          >
            <SIcon name="x" size={24} color={SR.inkSoft} />
            <SText v="bodyBold" color={SR.inkSoft}>
              Salir
            </SText>
          </Pressable>
        </View>

        {alerted ? (
          <View style={styles.alertBanner}>
            <SIcon name="warn" size={28} color={SR.amber} />
            <SText v="bodyBold" color={SR.amber} style={styles.alertText}>
              {alerted.name} lleva {alerted.inactiveDays} días sin actividad — se avisó a{' '}
              {alerted.caregiverLabel}
            </SText>
          </View>
        ) : null}

        {therapistPatients.map((p, i) => {
          const chip = riskChip[p.risk];
          const adherenceColor = p.adherence < 50 ? SR.amber : SR.green;
          return (
            <SCard key={p.id} style={styles.card}>
              <View style={styles.cardTop}>
                <SAvatar name={p.name} tone={avatarTones[i % avatarTones.length]} size={60} />
                <View style={styles.cardTitle}>
                  <SText v="action">
                    {p.name} · {p.age}
                  </SText>
                  <SText v="body" color={SR.inkSoft}>
                    {p.condition}
                  </SText>
                </View>
              </View>
              <View style={[styles.chip, { backgroundColor: chip.bg }]}>
                <SIcon name={chip.icon} size={22} color={chip.fg} />
                <SText v="bodyBold" color={chip.fg}>
                  {chip.label}
                </SText>
              </View>
              <View style={styles.careRow}>
                <SIcon name="user" size={22} color={SR.care} />
                <SText v="body" color={SR.care}>
                  Cuida: {p.caregiverLabel}
                </SText>
              </View>
              <View style={styles.adherenceRow}>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.barFill,
                      { width: `${p.adherence}%`, backgroundColor: adherenceColor },
                    ]}
                  />
                </View>
                <SText v="bodyBold" color={adherenceColor}>
                  {p.adherence}%
                </SText>
              </View>
            </SCard>
          );
        })}
      </ScrollView>

      <Pressable
        onPress={() => router.push('/fisio/voz')}
        accessibilityRole="button"
        accessibilityLabel="Dictar un ejercicio"
        style={({ pressed }) => [
          styles.fab,
          { bottom: insets.bottom + 20, opacity: pressed ? 0.9 : 1 },
        ]}
      >
        <SIcon name="mic" size={28} color={SR.onDark} />
        <SText v="action" color={SR.onDark}>
          Dictar
        </SText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: SR.bg },
  content: {
    padding: 20,
    gap: 16,
    paddingBottom: 120,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  exit: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 48,
    paddingLeft: 12,
  },
  alertBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: SR.amberSoft,
    borderRadius: radius.control,
    padding: 16,
  },
  alertText: { flex: 1 },
  card: { gap: 12 },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  cardTitle: { flex: 1, gap: 2 },
  chip: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  careRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  adherenceRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  barTrack: {
    flex: 1,
    height: 12,
    borderRadius: 6,
    backgroundColor: SR.bg,
  },
  barFill: { height: 12, borderRadius: 6 },
  fab: {
    position: 'absolute',
    right: 20,
    minHeight: target.button,
    borderRadius: 999,
    backgroundColor: SR.green,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 24,
    shadowColor: SR.green,
    shadowOpacity: 0.4,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
});
