// Tamizaje ACSM (specs_geriatrico.md §5) — lógica clínica pura, sin dependencias.
// La app PROPONE el nivel de riesgo; el fisio/médico decide. Alto riesgo bloquea y deriva.

export type RiskLevel = 'low' | 'moderate' | 'high';

export type ActivityLevel = 'most_days' | 'sometimes' | 'rarely';

export interface Diseases {
  cardiovascular: boolean;
  metabolic: boolean;
  renal: boolean;
}

export interface Symptoms {
  chestPain: boolean;
  dyspnea: boolean;
  dizziness: boolean;
  palpitations: boolean;
  edema: boolean;
  fatigue: boolean;
}

export interface ScreeningAnswers {
  activity: ActivityLevel;
  diseases: Diseases;
  symptoms: Symptoms;
  tookMedication: boolean;
}

export interface Stratification {
  riskLevel: RiskLevel;
  requiresReferral: boolean;
}

// Regla dura (§5.3): cualquier síntoma activo ⇒ alto riesgo + derivación médica
// obligatoria. Enfermedad diagnosticada sin síntomas ⇒ moderado (el fisio
// recomienda ver al médico pero no bloquea). Sin enfermedad ni síntomas ⇒ bajo.
export function stratifyRisk(answers: ScreeningAnswers): Stratification {
  const anySymptom = Object.values(answers.symptoms).some(Boolean);
  if (anySymptom) {
    return { riskLevel: 'high', requiresReferral: true };
  }
  const anyDisease = Object.values(answers.diseases).some(Boolean);
  if (anyDisease) {
    return { riskLevel: 'moderate', requiresReferral: false };
  }
  return { riskLevel: 'low', requiresReferral: false };
}

export function bmi(weightKg: number, heightCm: number): number | null {
  if (weightKg <= 0 || heightCm <= 0) return null;
  const h = heightCm / 100;
  return Math.round((weightKg / (h * h)) * 10) / 10;
}
