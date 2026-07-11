// Datos de ejemplo del plan diario (sin backend en v0). Nombres en lenguaje
// llano (§1.8): nada de jerga clínica en lo que ve el paciente.

export interface ExerciseItem {
  id: string;
  name: string;
  detail: string; // pauta en palabras simples
  timeLabel: string; // hora en palabras (§4.2)
  advice: string; // consejo del fisio, con su voz
}

export const todayPlan: ExerciseItem[] = [
  {
    id: 'silla',
    name: 'Sentarse y pararse',
    detail: 'Párese y siéntese 10 veces. Descanse un poco. Repita otra vez.',
    timeLabel: 'Después del desayuno',
    advice: 'Apóyese en los brazos de la silla si lo necesita. Sin prisa.',
  },
  {
    id: 'caminar',
    name: 'Caminar en casa',
    detail: 'Camine 6 minutos a su paso, por el pasillo o el patio.',
    timeLabel: 'Antes de la comida',
    advice: 'Use sus zapatos cómodos. Si se cansa, pare y descanse.',
  },
  {
    id: 'brazos',
    name: 'Estirar los brazos',
    detail: 'Suba cada brazo 5 veces, despacio.',
    timeLabel: 'Por la tarde',
    advice: 'Hasta donde no duela. Respire despacio.',
  },
];

export const fisio = { name: 'Dr. Yepez', phone: '+52 55 1234 5678' };

export const caregiver = { name: 'Ana', relationship: 'su hija', phone: '+52 55 8765 4321' };

// Racha y semana de ejemplo (lunes a domingo; null = día futuro).
export const mockStreak = 12;
export const mockWeek: (boolean | null)[] = [true, true, true, true, null, null, null];

// Vista del fisio (§4.3): la ficha muestra riesgo del tamizaje y cuidador.
export interface TherapistPatient {
  id: string;
  name: string;
  age: number;
  condition: string;
  risk: 'low' | 'moderate' | 'high';
  adherence: number; // 0–100
  streak: number;
  caregiverLabel: string;
  inactiveDays?: number;
}

export const therapistPatients: TherapistPatient[] = [
  {
    id: 'carmen',
    name: 'Carmen Reyes',
    age: 72,
    condition: 'Recuperación de cadera',
    risk: 'low',
    adherence: 86,
    streak: 12,
    caregiverLabel: 'Ana (hija)',
  },
  {
    id: 'luis',
    name: 'Luis Ortega',
    age: 78,
    condition: 'Del corazón (estable)',
    risk: 'moderate',
    adherence: 64,
    streak: 3,
    caregiverLabel: 'Marta (esposa)',
  },
  {
    id: 'rosa',
    name: 'Rosa Peña',
    age: 81,
    condition: 'Artrosis de rodilla',
    risk: 'high',
    adherence: 31,
    streak: 0,
    caregiverLabel: 'Jorge (hijo)',
    inactiveDays: 3,
  },
];
