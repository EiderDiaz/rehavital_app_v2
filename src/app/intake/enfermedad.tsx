import { useRouter } from 'expo-router';
import { useState } from 'react';

import { CheckRow, IntakeScaffold } from '@/components/intake';
import { SText } from '@/design/SText';
import { SR } from '@/design/tokens';
import { Diseases } from '@/domain/screening';
import { draft } from '@/state/intakeDraft';

// Pantalla 3 — ACSM Paso 2: enfermedad cardiovascular, metabólica o renal diagnosticada.

const noDiseases: Diseases = { cardiovascular: false, metabolic: false, renal: false };

const rows: { key: keyof Diseases; label: string }[] = [
  { key: 'cardiovascular', label: 'Del corazón o de la presión' },
  { key: 'metabolic', label: 'Azúcar alta (diabetes)' },
  { key: 'renal', label: 'De los riñones' },
];

export default function SeniorScreenDisease() {
  const router = useRouter();
  const [diseases, setDiseases] = useState<Diseases>(draft.diseases ?? noDiseases);
  const [none, setNone] = useState(
    draft.diseases ? !Object.values(draft.diseases).some(Boolean) : false,
  );

  const anyChecked = Object.values(diseases).some(Boolean);
  const answered = anyChecked || none;

  const toggle = (key: keyof Diseases) => {
    setDiseases((d) => ({ ...d, [key]: !d[key] }));
    setNone(false);
  };

  const toggleNone = () => {
    setNone((n) => !n);
    setDiseases(noDiseases);
  };

  const next = () => {
    if (!answered) return;
    draft.diseases = none ? noDiseases : diseases;
    router.push('/intake/sintomas');
  };

  return (
    <IntakeScaffold
      step={3}
      title="¿Un médico le ha dicho que tiene alguna de estas?"
      listenText="¿Un médico le ha dicho que tiene alguna de estas enfermedades? Del corazón o de la presión. Azúcar alta, es decir diabetes. De los riñones. Marque las que tenga, o marque: ninguna."
      onBack={() => router.back()}
      cta={{ label: 'Continuar', icon: 'chevR', onPress: next, disabled: !answered }}
    >
      <SText v="body" color={SR.inkSoft}>
        Marque todas las que le hayan dicho.
      </SText>
      {rows.map((r) => (
        <CheckRow key={r.key} label={r.label} checked={diseases[r.key]} onToggle={() => toggle(r.key)} />
      ))}
      <CheckRow label="Ninguna de estas" checked={none} onToggle={toggleNone} />
    </IntakeScaffold>
  );
}
