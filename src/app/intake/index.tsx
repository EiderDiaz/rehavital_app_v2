import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Field, IntakeScaffold } from '@/components/intake';
import { BigChoice } from '@/components/intake';
import { SText } from '@/design/SText';
import { SR } from '@/design/tokens';
import { bmi } from '@/domain/screening';
import { useIntake } from '@/state/intake';

// Pantalla 1 — Registro rápido (SeniorRegister): historia clínica básica.

export default function SeniorRegister() {
  const router = useRouter();
  const { profile, saveProfile } = useIntake();

  const [name, setName] = useState(profile?.name ?? '');
  const [age, setAge] = useState(profile ? String(profile.age) : '');
  const [sex, setSex] = useState<'female' | 'male' | null>(profile?.sex ?? null);
  const [weight, setWeight] = useState(profile?.weightKg ? String(profile.weightKg) : '');
  const [height, setHeight] = useState(profile?.heightCm ? String(profile.heightCm) : '');

  const ageNum = parseInt(age, 10);
  const imc = bmi(parseFloat(weight) || 0, parseFloat(height) || 0);
  const valid = name.trim().length > 0 && ageNum > 0 && sex !== null;

  const next = () => {
    if (!valid || sex === null) return;
    saveProfile({
      name: name.trim(),
      age: ageNum,
      sex,
      weightKg: parseFloat(weight) || undefined,
      heightCm: parseFloat(height) || undefined,
    });
    router.push('/intake/actividad');
  };

  return (
    <IntakeScaffold
      step={1}
      title="Cuéntenos de usted"
      listenText="Cuéntenos de usted. Escriba su nombre, su edad, y si puede, su peso y estatura. Con esto preparamos su plan."
      cta={{ label: 'Continuar', icon: 'chevR', onPress: next, disabled: !valid }}
    >
      <Field
        label="Su nombre"
        value={name}
        onChangeText={setName}
        placeholder="Por ejemplo: Carmen"
        autoCapitalize="words"
      />
      <Field
        label="Su edad"
        value={age}
        onChangeText={setAge}
        placeholder="Por ejemplo: 72"
        keyboardType="number-pad"
        maxLength={3}
      />
      <View style={styles.field}>
        <SText v="bodyBold">Sexo</SText>
        <View style={styles.row}>
          <View style={styles.half}>
            <BigChoice label="Mujer" selected={sex === 'female'} onPress={() => setSex('female')} />
          </View>
          <View style={styles.half}>
            <BigChoice label="Hombre" selected={sex === 'male'} onPress={() => setSex('male')} />
          </View>
        </View>
      </View>
      <View style={styles.row}>
        <View style={styles.half}>
          <Field
            label="Peso (kilos)"
            value={weight}
            onChangeText={setWeight}
            placeholder="70"
            keyboardType="decimal-pad"
            maxLength={5}
          />
        </View>
        <View style={styles.half}>
          <Field
            label="Estatura (cm)"
            value={height}
            onChangeText={setHeight}
            placeholder="160"
            keyboardType="number-pad"
            maxLength={3}
          />
        </View>
      </View>
      {imc ? (
        <SText v="body" color={SR.inkSoft}>
          Su índice de masa corporal (IMC) es {imc}.
        </SText>
      ) : null}
    </IntakeScaffold>
  );
}

const styles = StyleSheet.create({
  field: { gap: 6 },
  row: { flexDirection: 'row', gap: 12 },
  half: { flex: 1 },
});
