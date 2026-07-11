import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SAvatar } from '@/design/SAvatar';
import { SBottomNav } from '@/design/SBottomNav';
import { SButton } from '@/design/SButton';
import { SCard } from '@/design/SCard';
import { SIcon, IconName } from '@/design/SIcon';
import { SListen } from '@/design/SListen';
import { SRing } from '@/design/SRing';
import { SText } from '@/design/SText';
import { SR } from '@/design/tokens';

// Galería de desarrollo — inspección visual de las primitivas SR. No es parte de la app.

const swatches = Object.entries(SR).filter(([, v]) => v.startsWith('#'));
const iconNames: IconName[] = [
  'check', 'x', 'chevR', 'chevL', 'chevDn', 'back', 'plus', 'speaker', 'stop', 'mic',
  'phone', 'heart', 'pulse', 'lungs', 'pill', 'walk', 'warn', 'timer', 'ruler', 'flame',
  'sun', 'chart', 'help', 'user', 'home', 'bell', 'send', 'cal', 'clock', 'play', 'msg', 'sparkle',
];

export default function Galeria() {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={{ backgroundColor: SR.bg }}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 20 }]}
    >
      <SText v="title">Galería SR</SText>

      <SText v="titleSm">Color</SText>
      <View style={styles.row}>
        {swatches.map(([name, hex]) => (
          <View key={name} style={styles.swatchBox}>
            <View style={[styles.swatch, { backgroundColor: hex }]} />
            <SText v="navLabel" color={SR.inkSoft}>{name}</SText>
          </View>
        ))}
      </View>

      <SText v="titleSm">Tipografía</SText>
      <SCard style={styles.gap8}>
        <SText v="titleXL">Título XL 44</SText>
        <SText v="title">Título 36</SText>
        <SText v="action">Acción 22 bold</SText>
        <SText v="bodyLg">Cuerpo grande 22</SText>
        <SText v="body">Cuerpo 20 — Il1 O0 (hiperlegible)</SText>
        <SText v="data" color={SR.green}>12</SText>
      </SCard>

      <SText v="titleSm">Botones</SText>
      <View style={styles.gap12}>
        <SButton label="Ya terminé" icon="check" />
        <SButton label="Repetir más tarde" variant="secondary" />
        <SButton label="Ver mi semana" variant="amber" icon="chart" />
        <SButton label="Avisar a mi hija" variant="care" icon="send" />
        <SButton label="Llamar a mi médico" variant="alert" icon="phone" />
        <SButton label="Deshabilitado" disabled />
      </View>

      <SText v="titleSm">Escuchar</SText>
      <SListen text="Hola. Esta es la lectura en voz alta de la pantalla." />

      <SText v="titleSm">Avatar y anillo</SText>
      <View style={[styles.row, { alignItems: 'center' }]}>
        <SAvatar name="Carmen Reyes" />
        <SAvatar name="Luis Ortega" tone="amber" />
        <SAvatar name="Marta Silva" tone="care" size={72} />
        <SRing progress={0.66} size={110}>
          <SText v="action" color={SR.green}>2/3</SText>
        </SRing>
      </View>

      <SText v="titleSm">Íconos (siempre con etiqueta)</SText>
      <SCard>
        <View style={styles.row}>
          {iconNames.map((n) => (
            <View key={n} style={styles.iconBox}>
              <SIcon name={n} size={30} />
              <SText v="navLabel" color={SR.inkSoft}>{n}</SText>
            </View>
          ))}
        </View>
      </SCard>

      <SText v="titleSm">Nav inferior (3 pestañas)</SText>
      <View style={styles.navWrap}>
        <SBottomNav
          items={[
            { key: 'hoy', label: 'Hoy', icon: 'sun' },
            { key: 'avance', label: 'Mi avance', icon: 'flame' },
            { key: 'ayuda', label: 'Ayuda', icon: 'help' },
          ]}
          activeKey="hoy"
          onSelect={() => {}}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 20,
    gap: 20,
    paddingBottom: 60,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 14 },
  gap8: { gap: 8 },
  gap12: { gap: 12 },
  swatchBox: { alignItems: 'center', gap: 4 },
  swatch: {
    width: 56,
    height: 56,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: SR.hairline,
  },
  iconBox: { alignItems: 'center', gap: 4, width: 72 },
  navWrap: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: SR.hairline,
  },
});
