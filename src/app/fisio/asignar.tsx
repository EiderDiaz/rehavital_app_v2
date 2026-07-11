import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CheckRow } from '@/components/intake';
import { SAvatar } from '@/design/SAvatar';
import { SButton } from '@/design/SButton';
import { SCard } from '@/design/SCard';
import { SIcon } from '@/design/SIcon';
import { SText } from '@/design/SText';
import { SR, target } from '@/design/tokens';

// SeniorTherapistAssign (§4.3): revisión con nombre clínico → lenguaje llano,
// hora del recordatorio, lectura en voz alta ON y aviso al cuidador.

export default function SeniorTherapistAssign() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [readAloud, setReadAloud] = useState(true);
  const [notifyCaregiver, setNotifyCaregiver] = useState(true);
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <View style={[styles.screen, styles.sentScreen, { paddingBottom: insets.bottom + 20 }]}>
        <View style={styles.sentBody}>
          <View style={styles.sentBadge}>
            <SIcon name="check" size={52} color={SR.onDark} />
          </View>
          <SText v="title" style={styles.center}>
            Enviado a Carmen
          </SText>
          <SText v="bodyLg" color={SR.inkSoft} style={styles.center}>
            Lo verá hoy después del desayuno, con lectura en voz alta.
            {notifyCaregiver ? ' Ana (hija) recibirá aviso si no lo hace en 2 días.' : ''}
          </SText>
        </View>
        <View style={styles.sentActions}>
          <SButton label="Dictar otro" icon="mic" onPress={() => router.replace('/fisio/voz')} />
          <SButton
            label="Volver a pacientes"
            variant="secondary"
            onPress={() => router.dismissTo('/fisio')}
          />
        </View>
      </View>
    );
  }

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
        <SText v="titleSm">Revisar y asignar</SText>

        <SCard style={styles.group}>
          <View style={styles.rowBetween}>
            <SText v="body" color={SR.inkSoft}>
              Nombre clínico
            </SText>
            <View style={styles.iaChip}>
              <SIcon name="sparkle" size={18} color={SR.green} />
              <SText v="navLabel" color={SR.green}>
                IA
              </SText>
            </View>
          </View>
          <SText v="bodyBold">Sit-to-Stand · 2 × 10</SText>
          <View style={styles.divider} />
          <SText v="body" color={SR.inkSoft}>
            Como lo verá Carmen (lenguaje llano)
          </SText>
          <SText v="action" color={SR.green}>
            Sentarse y pararse — Párese y siéntese 10 veces. Descanse un poco. Repita otra vez.
          </SText>
        </SCard>

        <SCard style={styles.group}>
          <View style={styles.reminderRow}>
            <SIcon name="clock" size={26} color={SR.ink} />
            <SText v="bodyBold">Recordatorio: después del desayuno</SText>
          </View>
        </SCard>

        <CheckRow
          label="Leer en voz alta para Carmen"
          checked={readAloud}
          onToggle={() => setReadAloud((v) => !v)}
        />
        <CheckRow
          label="Avisar a Ana (hija) si pasan 2 días sin actividad"
          checked={notifyCaregiver}
          onToggle={() => setNotifyCaregiver((v) => !v)}
        />

        <View style={styles.assignRow}>
          <SAvatar name="Carmen Reyes" size={52} />
          <SText v="bodyBold">Asignar a Carmen Reyes · 72</SText>
        </View>
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <SButton label="Asignar a Carmen" icon="send" onPress={() => setSent(true)} />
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
    gap: 16,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  group: { gap: 8 },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: SR.greenSoft,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  divider: { height: 1, backgroundColor: SR.hairline, marginVertical: 8 },
  reminderRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  assignRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 4,
  },
  footer: {
    padding: 20,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: SR.hairline,
    backgroundColor: SR.bg,
  },
  sentScreen: { justifyContent: 'space-between', padding: 24 },
  sentBody: { alignItems: 'center', gap: 14, marginTop: 60 },
  sentBadge: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: SR.green,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  center: { textAlign: 'center' },
  sentActions: { gap: 12, maxWidth: 480, width: '100%', alignSelf: 'center' },
});
