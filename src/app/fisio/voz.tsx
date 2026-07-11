import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SButton } from '@/design/SButton';
import { SCard } from '@/design/SCard';
import { SIcon } from '@/design/SIcon';
import { SText } from '@/design/SText';
import { radius, SR, target } from '@/design/tokens';

// SeniorTherapistVoice (§4.3): dictado con transcripción en vivo (maqueta) y
// promesa de traducción a lenguaje llano.

export default function SeniorTherapistVoice() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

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
        <View style={styles.recChip}>
          <View style={styles.recDot} />
          <SText v="bodyBold" color={SR.alert}>
            Grabando · 0:18
          </SText>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <SText v="titleSm">Dicte el ejercicio</SText>
        <SCard style={styles.transcript}>
          <SText v="bodyLg" color={SR.inkSoft}>
            …para Carmen, que haga{' '}
            <SText v="bodyLg" color={SR.green} style={styles.hl}>
              sit-to-stand
            </SText>
            ,{' '}
            <SText v="bodyLg" color={SR.green} style={styles.hl}>
              dos series de diez
            </SText>
            , después del desayuno. Que se apoye en los brazos de la silla si lo necesita, sin
            prisa…
          </SText>
        </SCard>

        <SCard style={styles.detected}>
          <View style={styles.detectedHeader}>
            <SIcon name="sparkle" size={24} color={SR.green} />
            <SText v="bodyBold" color={SR.green}>
              Detecté
            </SText>
          </View>
          <SText v="bodyLg">Sit-to-Stand · 2 series × 10 · después del desayuno</SText>
          <View style={styles.promise}>
            <SIcon name="speaker" size={22} color={SR.care} />
            <SText v="body" color={SR.care} style={styles.promiseText}>
              Se traducirá a lenguaje llano y se leerá en voz alta para Carmen
            </SText>
          </View>
        </SCard>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <SButton label="Listo" icon="check" onPress={() => router.push('/fisio/asignar')} />
        <SText v="body" color={SR.inkSoft} style={styles.hint}>
          También puede decir “listo” para terminar
        </SText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: SR.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    minHeight: 48,
  },
  back: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: target.min,
    paddingRight: 16,
  },
  recChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#f3ded9',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  recDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: SR.alert,
  },
  content: {
    padding: 20,
    gap: 18,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  transcript: { paddingVertical: 24 },
  hl: { fontWeight: 'bold' },
  detected: { gap: 10, borderWidth: 2, borderColor: SR.greenSoft },
  detectedHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  promise: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: SR.careSoft,
    borderRadius: radius.control,
    padding: 14,
  },
  promiseText: { flex: 1 },
  footer: { padding: 20, paddingTop: 12, gap: 10 },
  hint: { textAlign: 'center' },
});
