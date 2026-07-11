import { StyleSheet, View, ViewProps } from 'react-native';

import { radius, SR } from '@/design/tokens';

export function SCard({ style, ...rest }: ViewProps) {
  return <View {...rest} style={[styles.card, style]} />;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: SR.card,
    borderRadius: radius.card,
    padding: 20,
    shadowColor: SR.ink,
    shadowOpacity: 0.06,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
});
