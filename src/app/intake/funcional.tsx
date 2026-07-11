import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { IntakeScaffold, Stepper } from '@/components/intake';
import { SButton } from '@/design/SButton';
import { SCard } from '@/design/SCard';
import { SText } from '@/design/SText';
import { SR } from '@/design/tokens';
import { useIntake } from '@/state/intake';

// Pantalla 6 — Evaluación funcional (SeniorFunctional): línea base.
// Sit-to-Stand 30s (timer + conteo), marcha 6', equilibrio monopodal, Borg 0–10.

export default function SeniorFunctional() {
  const router = useRouter();
  const { saveBaseline } = useIntake();

  const [reps, setReps] = useState(0);
  const [meters, setMeters] = useState(0);
  const [balance, setBalance] = useState(0);
  const [borg, setBorg] = useState(0);

  const [secondsLeft, setSecondsLeft] = useState(30);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const startTimer = () => {
    setSecondsLeft(30);
    setRunning(true);
  };

  const finish = () => {
    saveBaseline({
      sitToStandReps: reps,
      walk6MinMeters: meters,
      singleLegBalanceSec: balance,
      borgScale: borg,
    });
    router.replace('/bienvenida');
  };

  return (
    <IntakeScaffold
      step={5}
      title="Conozcamos su fuerza"
      listenText="Vamos a conocer su fuerza. Primero: siéntese en una silla firme. Cuando empiece el reloj, párese y siéntese tantas veces pueda en 30 segundos. Después cuente cuántos metros camina en 6 minutos, y cuántos segundos aguanta parado en un solo pie. Al final díganos qué tan cansado terminó, del 0 al 10."
      onBack={() => router.back()}
      cta={{ label: 'Terminar', icon: 'check', onPress: finish }}
    >
      <SCard style={styles.timerCard}>
        <SText v="bodyBold">Sentarse y pararse</SText>
        <SText v="body" color={SR.inkSoft}>
          Desde una silla firme, párese y siéntese tantas veces pueda en 30 segundos.
        </SText>
        <SText v="dataXL" color={running ? SR.green : SR.ink} style={styles.timerText}>
          {secondsLeft}
        </SText>
        <SText v="body" color={SR.inkSoft} style={styles.timerUnit}>
          segundos
        </SText>
        <SButton
          label={running ? 'Parar' : 'Empezar a contar'}
          variant={running ? 'secondary' : 'primary'}
          icon={running ? 'stop' : 'timer'}
          onPress={running ? () => setRunning(false) : startTimer}
        />
      </SCard>
      <Stepper label="¿Cuántas veces se paró?" value={reps} onChange={setReps} max={60} unit="veces" />
      <Stepper
        label="Caminata de 6 minutos"
        hint="¿Cuántos metros caminó sin parar?"
        value={meters}
        onChange={setMeters}
        max={800}
        step={10}
        unit="metros"
      />
      <Stepper
        label="Equilibrio en un pie"
        hint="¿Cuántos segundos aguantó?"
        value={balance}
        onChange={setBalance}
        max={60}
        step={5}
        unit="segundos"
      />
      <Stepper
        label="¿Qué tan cansado terminó?"
        hint="0 es nada cansado, 10 es muchísimo"
        value={borg}
        onChange={setBorg}
        max={10}
      />
      <View style={styles.spacer} />
    </IntakeScaffold>
  );
}

const styles = StyleSheet.create({
  timerCard: { alignItems: 'center', gap: 8 },
  timerText: { marginTop: 4 },
  timerUnit: { marginBottom: 8 },
  spacer: { height: 8 },
});
