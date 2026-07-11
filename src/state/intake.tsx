import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';

import {
  ScreeningAnswers,
  Stratification,
  stratifyRisk,
} from '@/domain/screening';

// Estado de primer uso (registro + tamizaje + línea base), persistido localmente.
// Equivale a patient_profiles.risk_level / screenings / functional_baselines del spec §6.

export interface Profile {
  name: string;
  age: number;
  sex: 'female' | 'male';
  weightKg?: number;
  heightCm?: number;
}

export interface Screening extends Stratification {
  answers: ScreeningAnswers;
  completedAt: string;
}

export interface Baseline {
  sitToStandReps: number;
  walk6MinMeters: number;
  singleLegBalanceSec: number;
  borgScale: number;
  measuredAt: string;
}

interface StoredIntake {
  profile?: Profile;
  screening?: Screening;
  baseline?: Baseline;
}

interface IntakeContextValue {
  ready: boolean;
  profile?: Profile;
  screening?: Screening;
  baseline?: Baseline;
  saveProfile: (p: Profile) => void;
  saveScreening: (answers: ScreeningAnswers) => Stratification;
  saveBaseline: (b: Omit<Baseline, 'measuredAt'>) => void;
  resetIntake: () => void;
}

const STORAGE_KEY = 'rehavital.intake.v1';

const IntakeContext = createContext<IntakeContextValue | null>(null);

export function IntakeProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [data, setData] = useState<StoredIntake>({});

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) setData(JSON.parse(raw));
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  const persist = useCallback((next: StoredIntake) => {
    setData(next);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
  }, []);

  const saveProfile = useCallback(
    (profile: Profile) => persist({ ...data, profile }),
    [data, persist],
  );

  const saveScreening = useCallback(
    (answers: ScreeningAnswers): Stratification => {
      const result = stratifyRisk(answers);
      persist({
        ...data,
        screening: { answers, ...result, completedAt: new Date().toISOString() },
      });
      return result;
    },
    [data, persist],
  );

  const saveBaseline = useCallback(
    (b: Omit<Baseline, 'measuredAt'>) =>
      persist({ ...data, baseline: { ...b, measuredAt: new Date().toISOString() } }),
    [data, persist],
  );

  const resetIntake = useCallback(() => {
    setData({});
    AsyncStorage.removeItem(STORAGE_KEY).catch(() => {});
  }, []);

  return (
    <IntakeContext.Provider
      value={{
        ready,
        profile: data.profile,
        screening: data.screening,
        baseline: data.baseline,
        saveProfile,
        saveScreening,
        saveBaseline,
        resetIntake,
      }}
    >
      {children}
    </IntakeContext.Provider>
  );
}

export function useIntake(): IntakeContextValue {
  const ctx = useContext(IntakeContext);
  if (!ctx) throw new Error('useIntake debe usarse dentro de <IntakeProvider>');
  return ctx;
}
