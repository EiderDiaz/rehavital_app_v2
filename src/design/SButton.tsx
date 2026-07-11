import { Pressable, StyleSheet, ViewStyle } from 'react-native';

import { IconName, SIcon } from '@/design/SIcon';
import { SText } from '@/design/SText';
import { radius, SR, target, type } from '@/design/tokens';

// La variante `alert` es solo para emergencias y debe llevar ícono + etiqueta (§1.3).
type Variant = 'primary' | 'secondary' | 'amber' | 'care' | 'alert';

const palette: Record<Variant, { bg: string; fg: string; border?: string }> = {
  primary: { bg: SR.green, fg: SR.onDark },
  secondary: { bg: SR.card, fg: SR.green, border: SR.green },
  amber: { bg: SR.amber, fg: SR.onDark },
  care: { bg: SR.care, fg: SR.onDark },
  alert: { bg: SR.alert, fg: SR.onDark },
};

export interface SButtonProps {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  icon?: IconName;
  disabled?: boolean;
  style?: ViewStyle;
}

export function SButton({ label, onPress, variant = 'primary', icon, disabled, style }: SButtonProps) {
  const c = palette[variant];
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: c.bg,
          borderColor: c.border ?? c.bg,
          opacity: disabled ? 0.45 : pressed ? 0.85 : 1,
        },
        style,
      ]}
    >
      {icon ? <SIcon name={icon} size={26} color={c.fg} /> : null}
      <SText v="action" color={c.fg} style={styles.label}>
        {label}
      </SText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: target.button,
    borderRadius: radius.control,
    borderWidth: 2,
    paddingHorizontal: 24,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  label: {
    fontSize: type.action,
    textAlign: 'center',
    flexShrink: 1,
  },
});
