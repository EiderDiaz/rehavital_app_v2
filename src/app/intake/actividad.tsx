import { useRouter } from 'expo-router';
import { useState } from 'react';

import { BigChoice, IntakeScaffold } from '@/components/intake';
import { SText } from '@/design/SText';
import { SR } from '@/design/tokens';
import { ActivityLevel } from '@/domain/screening';
import { draft } from '@/state/intakeDraft';

// Pantalla 2 — ACSM Paso 1: nivel de actividad física, en lenguaje llano.

const options: { value: ActivityLevel; label: string; sublabel: string }[] = [
  { value: 'most_days', label: 'Casi todos los días', sublabel: 'Media hora o más de caminar o moverse' },
  { value: 'sometimes', label: 'A veces', sublabel: 'Uno o dos días por semana' },
  { value: 'rarely', label: 'Casi nada', sublabel: 'Muy poco o nada de ejercicio' },
];

export default function SeniorScreenActivity() {
  const router = useRouter();
  const [choice, setChoice] = useState<ActivityLevel | null>(draft.activity ?? null);

  const next = () => {
    if (!choice) return;
    draft.activity = choice;
    router.push('/intake/enfermedad');
  };

  return (
    <IntakeScaffold
      step={2}
      title="¿Qué tanto se mueve en la semana?"
      listenText="¿Qué tanto se mueve en la semana? Piense en caminar, hacer quehaceres o ejercicio. Elija una opción: casi todos los días, a veces, o casi nada."
      onBack={() => router.back()}
      cta={{ label: 'Continuar', icon: 'chevR', onPress: next, disabled: !choice }}
    >
      <SText v="body" color={SR.inkSoft}>
        Piense en caminar, hacer quehaceres o ejercicio.
      </SText>
      {options.map((o) => (
        <BigChoice
          key={o.value}
          label={o.label}
          sublabel={o.sublabel}
          selected={choice === o.value}
          onPress={() => setChoice(o.value)}
        />
      ))}
    </IntakeScaffold>
  );
}
