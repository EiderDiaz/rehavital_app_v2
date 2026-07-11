import { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, TextInputProps, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SButton, SButtonProps } from '@/design/SButton';
import { SIcon } from '@/design/SIcon';
import { SListen } from '@/design/SListen';
import { SText } from '@/design/SText';
import { font, radius, SR, target, type } from '@/design/tokens';

// Auxiliares del flujo de intake (§4.1): IntakeHeader/BigChoice/CheckRow (+ Stepper y Field).

const TOTAL_STEPS = 5;

export interface IntakeScaffoldProps {
  step?: number; // 1..5; sin paso = pantalla de resultado
  title: string;
  listenText: string;
  onBack?: () => void;
  cta?: SButtonProps;
  children: ReactNode;
}

export function IntakeScaffold({ step, title, listenText, onBack, cta, children }: IntakeScaffoldProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.screen, { paddingTop: insets.top + 12 }]}>
      <View style={styles.header}>
        {onBack ? (
          <Pressable
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="Atrás"
            style={({ pressed }) => [styles.back, { opacity: pressed ? 0.7 : 1 }]}
          >
            <SIcon name="back" size={26} color={SR.green} />
            <SText v="bodyBold" color={SR.green}>
              Atrás
            </SText>
          </Pressable>
        ) : (
          <View />
        )}
        {step ? (
          <SText v="bodyBold" color={SR.inkSoft}>
            Paso {step} de {TOTAL_STEPS}
          </SText>
        ) : null}
      </View>
      {step ? (
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${(step / TOTAL_STEPS) * 100}%` }]} />
        </View>
      ) : null}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <SText v="titleSm">{title}</SText>
        <SListen text={listenText} />
        {children}
      </ScrollView>
      {cta ? (
        <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
          <SButton {...cta} />
        </View>
      ) : null}
    </View>
  );
}

export interface BigChoiceProps {
  label: string;
  sublabel?: string;
  selected: boolean;
  onPress: () => void;
}

export function BigChoice({ label, sublabel, selected, onPress }: BigChoiceProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.choice,
        selected && styles.choiceSelected,
        { opacity: pressed ? 0.85 : 1 },
      ]}
    >
      <View style={styles.choiceText}>
        <SText v="action" color={selected ? SR.green : SR.ink}>
          {label}
        </SText>
        {sublabel ? (
          <SText v="body" color={SR.inkSoft}>
            {sublabel}
          </SText>
        ) : null}
      </View>
      {selected ? <SIcon name="check" size={28} color={SR.green} /> : null}
    </Pressable>
  );
}

export interface CheckRowProps {
  label: string;
  checked: boolean;
  onToggle: () => void;
}

export function CheckRow({ label, checked, onToggle }: CheckRowProps) {
  return (
    <Pressable
      onPress={onToggle}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      style={({ pressed }) => [
        styles.checkRow,
        checked && styles.choiceSelected,
        { opacity: pressed ? 0.85 : 1 },
      ]}
    >
      <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
        {checked ? <SIcon name="check" size={22} color={SR.onDark} /> : null}
      </View>
      <SText v="bodyLg" color={SR.ink} style={styles.checkLabel}>
        {label}
      </SText>
    </Pressable>
  );
}

export interface StepperProps {
  label: string;
  hint?: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
}

export function Stepper({ label, hint, value, onChange, min = 0, max = 99, step = 1, unit }: StepperProps) {
  return (
    <View style={styles.stepper}>
      <SText v="bodyBold">{label}</SText>
      {hint ? (
        <SText v="body" color={SR.inkSoft}>
          {hint}
        </SText>
      ) : null}
      <View style={styles.stepperRow}>
        <Pressable
          onPress={() => onChange(Math.max(min, value - step))}
          accessibilityRole="button"
          accessibilityLabel={`Menos ${label}`}
          style={({ pressed }) => [styles.stepBtn, { opacity: pressed ? 0.8 : 1 }]}
        >
          <SText v="title" color={SR.green}>
            −
          </SText>
        </Pressable>
        <View style={styles.stepValue}>
          <SText v="data" color={SR.ink}>
            {value}
          </SText>
          {unit ? (
            <SText v="body" color={SR.inkSoft}>
              {unit}
            </SText>
          ) : null}
        </View>
        <Pressable
          onPress={() => onChange(Math.min(max, value + step))}
          accessibilityRole="button"
          accessibilityLabel={`Más ${label}`}
          style={({ pressed }) => [styles.stepBtn, { opacity: pressed ? 0.8 : 1 }]}
        >
          <SText v="title" color={SR.green}>
            +
          </SText>
        </Pressable>
      </View>
    </View>
  );
}

export interface FieldProps extends TextInputProps {
  label: string;
}

export function Field({ label, style, ...rest }: FieldProps) {
  return (
    <View style={styles.field}>
      <SText v="bodyBold">{label}</SText>
      <TextInput
        {...rest}
        accessibilityLabel={label}
        placeholderTextColor={SR.inkSoft}
        style={[styles.input, style]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: SR.bg,
  },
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
  progressTrack: {
    height: 10,
    borderRadius: 5,
    backgroundColor: SR.greenSoft,
    marginHorizontal: 20,
    marginTop: 4,
  },
  progressFill: {
    height: 10,
    borderRadius: 5,
    backgroundColor: SR.green,
  },
  scroll: { flex: 1 },
  content: {
    padding: 20,
    gap: 18,
    paddingBottom: 32,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: SR.bg,
    borderTopWidth: 1,
    borderTopColor: SR.hairline,
  },
  choice: {
    minHeight: 76,
    borderRadius: radius.control,
    borderWidth: 2,
    borderColor: SR.hairline,
    backgroundColor: SR.card,
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  choiceSelected: {
    borderColor: SR.green,
    backgroundColor: SR.greenSoft,
  },
  choiceText: { flex: 1, gap: 2 },
  checkRow: {
    minHeight: target.min,
    borderRadius: radius.control,
    borderWidth: 2,
    borderColor: SR.hairline,
    backgroundColor: SR.card,
    paddingHorizontal: 18,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  checkbox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    borderWidth: 2.5,
    borderColor: SR.inkSoft,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: SR.card,
  },
  checkboxChecked: {
    backgroundColor: SR.green,
    borderColor: SR.green,
  },
  checkLabel: { flex: 1 },
  stepper: {
    backgroundColor: SR.card,
    borderRadius: radius.card,
    padding: 18,
    gap: 6,
  },
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  stepBtn: {
    width: target.min,
    height: target.min,
    borderRadius: radius.control,
    backgroundColor: SR.greenSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepValue: { alignItems: 'center' },
  field: { gap: 6 },
  input: {
    minHeight: target.min,
    borderRadius: radius.control,
    borderWidth: 2,
    borderColor: SR.hairline,
    backgroundColor: SR.card,
    paddingHorizontal: 18,
    fontSize: type.bodyLg,
    fontFamily: font.regular,
    color: SR.ink,
  },
});
