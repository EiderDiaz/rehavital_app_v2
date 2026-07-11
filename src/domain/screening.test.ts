import assert from 'node:assert/strict';
import { test } from 'node:test';

import { bmi, stratifyRisk, type ScreeningAnswers } from './screening.ts';

const base: ScreeningAnswers = {
  activity: 'most_days',
  diseases: { cardiovascular: false, metabolic: false, renal: false },
  symptoms: {
    chestPain: false,
    dyspnea: false,
    dizziness: false,
    palpitations: false,
    edema: false,
    fatigue: false,
  },
  tookMedication: true,
};

test('sin enfermedad ni síntomas ⇒ riesgo bajo, sin derivación', () => {
  assert.deepEqual(stratifyRisk(base), { riskLevel: 'low', requiresReferral: false });
});

test('enfermedad diagnosticada sin síntomas ⇒ moderado, sin derivación', () => {
  const r = stratifyRisk({ ...base, diseases: { ...base.diseases, metabolic: true } });
  assert.deepEqual(r, { riskLevel: 'moderate', requiresReferral: false });
});

test('cualquier síntoma activo ⇒ alto + derivación obligatoria', () => {
  for (const key of Object.keys(base.symptoms) as (keyof typeof base.symptoms)[]) {
    const r = stratifyRisk({ ...base, symptoms: { ...base.symptoms, [key]: true } });
    assert.deepEqual(r, { riskLevel: 'high', requiresReferral: true }, `síntoma: ${key}`);
  }
});

test('síntoma manda sobre enfermedad: sigue siendo alto', () => {
  const r = stratifyRisk({
    ...base,
    diseases: { cardiovascular: true, metabolic: true, renal: true },
    symptoms: { ...base.symptoms, dizziness: true },
  });
  assert.deepEqual(r, { riskLevel: 'high', requiresReferral: true });
});

test('ser sedentario no cambia la estratificación por sí solo', () => {
  assert.equal(stratifyRisk({ ...base, activity: 'rarely' }).riskLevel, 'low');
});

test('IMC: 70kg / 160cm ⇒ 27.3; datos inválidos ⇒ null', () => {
  assert.equal(bmi(70, 160), 27.3);
  assert.equal(bmi(0, 160), null);
  assert.equal(bmi(70, 0), null);
});
