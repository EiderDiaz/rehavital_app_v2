import { useRouter } from 'expo-router';
import { Linking, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SButton } from '@/design/SButton';
import { SCard } from '@/design/SCard';
import { SListen } from '@/design/SListen';
import { SText } from '@/design/SText';
import { SR } from '@/design/tokens';
import { caregiver, fisio } from '@/data/mock';
import { useIntake } from '@/state/intake';

// Pestaña "Ayuda" (§3.1): contacto con el fisio y con el familiar. La red de
// seguridad (cuidador + emergencia) como elementos de primera clase (§1.9).

export default function Ayuda() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { resetIntake } = useIntake();

  const call = (phone: string) => Linking.openURL(`tel:${phone.replace(/\s/g, '')}`).catch(() => {});

  const restart = () => {
    resetIntake();
    router.replace('/');
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
    >
      <SText v="title">Ayuda</SText>
      <SListen
        text={`Ayuda. Aquí puede llamar a su fisio, ${fisio.name}, o avisarle a ${caregiver.name}, ${caregiver.relationship}. Si se siente mal, use el botón rojo para llamar a su médico.`}
      />

      <SCard style={styles.group}>
        <SText v="bodyBold" color={SR.inkSoft}>
          Su fisio
        </SText>
        <SButton label={`Llamar a ${fisio.name}`} icon="phone" onPress={() => call(fisio.phone)} />
      </SCard>

      <SCard style={styles.group}>
        <SText v="bodyBold" color={SR.inkSoft}>
          Su familiar
        </SText>
        <SButton
          label={`Llamar a ${caregiver.name}, ${caregiver.relationship}`}
          variant="care"
          icon="phone"
          onPress={() => call(caregiver.phone)}
        />
      </SCard>

      <SCard style={styles.group}>
        <SText v="bodyBold" color={SR.inkSoft}>
          Si se siente mal
        </SText>
        <SButton label="Llamar a mi médico" variant="alert" icon="phone" onPress={() => call(fisio.phone)} />
        <SText v="body" color={SR.inkSoft}>
          Si es una emergencia, llame al número de emergencias de su país.
        </SText>
      </SCard>

      <SButton
        label="Soy fisioterapeuta"
        variant="secondary"
        icon="user"
        onPress={() => router.push('/fisio')}
        style={styles.reset}
      />
      <SButton
        label="Borrar mis datos y empezar de nuevo"
        variant="secondary"
        icon="x"
        onPress={restart}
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
  group: { gap: 12 },
  reset: { marginTop: 12 },
});
