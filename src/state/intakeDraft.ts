import { ScreeningAnswers } from '@/domain/screening';

// Borrador en memoria de las respuestas del tamizaje mientras se avanza por el
// wizard. Se vuelca a IntakeProvider (persistente) al terminar el paso 4.

export const draft: Partial<ScreeningAnswers> = {};

export function resetDraft() {
  delete draft.activity;
  delete draft.diseases;
  delete draft.symptoms;
  delete draft.tookMedication;
}
