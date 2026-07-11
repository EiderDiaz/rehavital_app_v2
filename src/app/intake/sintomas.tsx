import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { BigChoice, CheckRow, IntakeScaffold } from '@/components/intake';
import { SText } from '@/design/SText';
import { SR } from '@/design/tokens';
import { ScreeningAnswers, Symptoms } from '@/domain/screening';
import { useIntake } from '@/state/intake';
import { draft, resetDraft } from '@/state/intakeDraft';

// Pantalla 4 — ACSM Paso 3: signos/síntomas activos + adherencia a medicación.
// Al confirmar se calcula la estratificación y se persiste el tamizaje.

const noSymptoms: Symptoms = {
  chestPain: false,
  dyspnea: false,
  dizziness: false,
  palpitations: false,
  edema: false,
  fatigue: false,
};

const rows: { key: keyof Symptoms; label: string }[] = [
  { key: 'chestPain', label: 'Dolor o presión en el pecho' },
  { key: 'dyspnea', label: 'Falta de aire estando en reposo' },
  { key: 'dizziness', label: 'Mareo o desmayo' },
  { key: 'palpitations', label: 'Corazón acelerado sin razón' },
  { key: 'edema', label: 'Hinchazón en piernas o tobillos' },
  { key: 'fatigue', label: 'Cansancio fuera de lo normal' },
];

export default function SeniorScreenSymptoms() {
  const router = useRouter();
  const { saveScreening } = useIntake();
  const [symptoms, setSymptoms] = useState<Symptoms>(noSymptoms);
  const [none, setNone] = useState(false);
  const [tookMeds, setTookMeds] = useState<boolean | null>(null);

  const anyChecked = Object.values(symptoms).some(Boolean);
  const answered = (anyChecked || none) && tookMeds !== null;

  const toggle = (key: keyof Symptoms) => {
    setSymptoms((s) => ({ ...s, [key]: !s[key] }));
    setNone(false);
  };

  const toggleNone = () => {
    setNone((n) => !n);
    setSymptoms(noSymptoms);
  };

  const finish = () => {
    if (!answered || tookMeds === null || !draft.activity || !draft.diseases) return;
    const answers: ScreeningAnswers = {
      activity: draft.activity,
      diseases: draft.diseases,
      symptoms: none ? noSymptoms : symptoms,
      tookMedication: tookMeds,
    };
    saveScreening(answers);
    resetDraft();
    router.replace('/intake/riesgo');
  };

  return (
    <IntakeScaffold
      step={4}
      title="Últimamente, ¿ha sentido algo de esto?"
      listenText="Últimamente, ¿ha sentido algo de esto? Dolor o presión en el pecho. Falta de aire estando en reposo. Mareo o desmayo. Corazón acelerado. Hinchazón en piernas. Cansancio fuera de lo normal. Marque lo que haya sentido, o marque: ninguno. Después díganos si hoy tomó sus medicamentos."
      onBack={() => router.back()}
      cta={{ label: 'Ver mi resultado', icon: 'chevR', onPress: finish, disabled: !answered }}
    >
      {rows.map((r) => (
        <CheckRow key={r.key} label={r.label} checked={symptoms[r.key]} onToggle={() => toggle(r.key)} />
      ))}
      <CheckRow label="Ninguno de estos" checked={none} onToggle={toggleNone} />
      <SText v="bodyBold" style={styles.medsQuestion}>
        ¿Hoy tomó sus medicamentos?
      </SText>
      <View style={styles.row}>
        <View style={styles.half}>
          <BigChoice label="Sí" selected={tookMeds === true} onPress={() => setTookMeds(true)} />
        </View>
        <View style={styles.half}>
          <BigChoice label="No" selected={tookMeds === false} onPress={() => setTookMeds(false)} />
        </View>
      </View>
      <SText v="body" color={SR.inkSoft}>
        Si no toma medicamentos, marque Sí.
      </SText>
    </IntakeScaffold>
  );
}

const styles = StyleSheet.create({
  medsQuestion: { marginTop: 10 },
  row: { flexDirection: 'row', gap: 12 },
  half: { flex: 1 },
});
