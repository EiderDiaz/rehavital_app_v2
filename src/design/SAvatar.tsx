import { StyleSheet, View } from 'react-native';

import { SText } from '@/design/SText';
import { font, SR } from '@/design/tokens';

type Tone = 'green' | 'amber' | 'care';

const tones: Record<Tone, { bg: string; fg: string }> = {
  green: { bg: SR.greenSoft, fg: SR.green },
  amber: { bg: SR.amberSoft, fg: SR.amber },
  care: { bg: SR.careSoft, fg: SR.care },
};

export interface SAvatarProps {
  name: string;
  tone?: Tone;
  size?: number;
}

export function SAvatar({ name, tone = 'green', size = 56 }: SAvatarProps) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('');
  const t = tones[tone];
  return (
    <View
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: t.bg },
      ]}
    >
      <SText color={t.fg} style={{ fontSize: size * 0.38, fontFamily: font.bold }}>
        {initials}
      </SText>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
