import { createContext, ReactNode, useCallback, useContext, useState } from 'react';

// Cumplimiento del día (en memoria, datos de demo — sin backend en v0).

interface DayContextValue {
  completed: string[];
  complete: (exerciseId: string) => void;
}

const DayContext = createContext<DayContextValue | null>(null);

export function DayProvider({ children }: { children: ReactNode }) {
  const [completed, setCompleted] = useState<string[]>([]);

  const complete = useCallback((exerciseId: string) => {
    setCompleted((c) => (c.includes(exerciseId) ? c : [...c, exerciseId]));
  }, []);

  return <DayContext.Provider value={{ completed, complete }}>{children}</DayContext.Provider>;
}

export function useDay(): DayContextValue {
  const ctx = useContext(DayContext);
  if (!ctx) throw new Error('useDay debe usarse dentro de <DayProvider>');
  return ctx;
}
