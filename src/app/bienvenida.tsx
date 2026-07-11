import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SButton } from '@/design/SButton';
import { SListen } from '@/design/SListen';
import { SText } from '@/design/SText';
import { SR } from '@/design/tokens';
import { useIntake } from '@/state/intake';

// SeniorWelcome (§4.2): saludo por nombre, una sola acción, "Escuchar".

export default function SeniorWelcome() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { profile } = useIntake();
  const name = profile?.name ?? '';

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 20 }]}>
      <View style={styles.body}>
        <SText v="titleXL">Hola, {name}</SText>
        <SText v="bodyLg" color={SR.inkSoft}>
          Su plan de ejercicios está listo.{'\n'}Vamos con calma: un ejercicio a la vez, todos los
          días un poquito.
        </SText>
        <SListen
          text={`Hola, ${name}. Su plan de ejercicios está listo. Vamos con calma: un ejercicio a la vez, todos los días un poquito. Toque el botón verde que dice: Empezar.`}
        />
      </View>
      <SButton label="Empezar" icon="chevR" onPress={() => router.replace('/hoy')} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: SR.bg,
    padding: 24,
    justifyContent: 'space-between',
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  body: { gap: 20, marginTop: 40 },
});
