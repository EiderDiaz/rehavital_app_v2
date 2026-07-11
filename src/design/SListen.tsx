import * as Speech from 'expo-speech';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, ViewStyle } from 'react-native';

import { SIcon } from '@/design/SIcon';
import { SText } from '@/design/SText';
import { radius, SR, target } from '@/design/tokens';

// Píldora "Escuchar" (§2.3): lectura en voz alta del contenido de la pantalla.
// Debe estar presente en cada pantalla del tema Cerca.

export interface SListenProps {
  text: string;
  style?: ViewStyle;
}

export function SListen({ text, style }: SListenProps) {
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      Speech.stop();
    };
  }, []);

  const toggle = () => {
    if (speaking) {
      Speech.stop();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    Speech.speak(text, {
      language: 'es-MX',
      onDone: () => setSpeaking(false),
      onStopped: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });
  };

  return (
    <Pressable
      onPress={toggle}
      accessibilityRole="button"
      accessibilityLabel={speaking ? 'Dejar de escuchar' : 'Escuchar esta pantalla'}
      style={({ pressed }) => [styles.pill, { opacity: pressed ? 0.85 : 1 }, style]}
    >
      <SIcon name={speaking ? 'stop' : 'speaker'} size={24} color={SR.green} />
      <SText v="bodyBold" color={SR.green}>
        {speaking ? 'Parar' : 'Escuchar'}
      </SText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    minHeight: target.min,
    borderRadius: radius.pill,
    backgroundColor: SR.greenSoft,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    alignSelf: 'flex-start',
  },
});
