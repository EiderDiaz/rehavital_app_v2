import { useRouter } from 'expo-router';
import { Linking, StyleSheet, View } from 'react-native';

import { IntakeScaffold } from '@/components/intake';
import { SButton } from '@/design/SButton';
import { SCard } from '@/design/SCard';
import { SIcon, IconName } from '@/design/SIcon';
import { SText } from '@/design/SText';
import { SR } from '@/design/tokens';
import { RiskLevel } from '@/domain/screening';
import { useIntake } from '@/state/intake';

// Pantalla 5 — Estratificación de riesgo (SeniorRiskResult).
// Alto riesgo BLOQUEA el paso a la evaluación funcional y deriva al médico (§5.3).

const content: Record<
  RiskLevel,
  { icon: IconName; color: string; soft: string; title: string; body: string; listen: string }
> = {
  low: {
    icon: 'check',
    color: SR.green,
    soft: SR.greenSoft,
    title: 'Puede empezar',
    body: 'Sus respuestas no muestran señales de peligro. Ahora vamos a conocer su fuerza y su equilibrio.',
    listen:
      'Buenas noticias. Sus respuestas no muestran señales de peligro. Puede empezar. Ahora vamos a conocer su fuerza y su equilibrio.',
  },
  moderate: {
    icon: 'warn',
    color: SR.amber,
    soft: SR.amberSoft,
    title: 'Puede empezar, con cuidado',
    body: 'Como tiene una enfermedad controlada, su fisio va a revisar sus respuestas y le recomendará ver a su médico. Puede continuar con calma.',
    listen:
      'Puede empezar, con cuidado. Como tiene una enfermedad controlada, su fisio va a revisar sus respuestas y le recomendará ver a su médico. Puede continuar con calma.',
  },
  high: {
    icon: 'warn',
    color: SR.alert,
    soft: '#f3ded9',
    title: 'Primero, su médico',
    body: 'Sus respuestas muestran señales que un médico debe revisar antes de que haga ejercicio. Por su seguridad, la app no puede continuar todavía.',
    listen:
      'Por su seguridad, primero tiene que verlo un médico. Sus respuestas muestran señales que un médico debe revisar antes de que haga ejercicio. Llame a su médico. Cuando él le diga que puede, volvemos a empezar.',
  },
};

export default function SeniorRiskResult() {
  const router = useRouter();
  const { screening } = useIntake();

  if (!screening) return null;
  const c = content[screening.riskLevel];
  const blocked = screening.requiresReferral;

  return (
    <IntakeScaffold
      title={c.title}
      listenText={c.listen}
      cta={
        blocked
          ? undefined
          : { label: 'Continuar', icon: 'chevR', onPress: () => router.push('/intake/funcional') }
      }
    >
      <View style={[styles.badge, { backgroundColor: c.soft }]}>
        <SIcon name={c.icon} size={44} color={c.color} />
        <SText v="bodyBold" color={c.color}>
          {screening.riskLevel === 'low'
            ? 'Riesgo bajo'
            : screening.riskLevel === 'moderate'
              ? 'Riesgo moderado'
              : 'Necesita revisión médica'}
        </SText>
      </View>
      <SCard>
        <SText v="bodyLg">{c.body}</SText>
      </SCard>
      {blocked ? (
        <View style={styles.blockedActions}>
          <SButton
            label="Llamar a mi médico"
            variant="alert"
            icon="phone"
            onPress={() => Linking.openURL('tel:').catch(() => {})}
          />
          <SButton
            label="Volver a responder"
            variant="secondary"
            icon="back"
            onPress={() => router.replace('/intake/actividad')}
          />
        </View>
      ) : null}
    </IntakeScaffold>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  blockedActions: { gap: 14, marginTop: 6 },
});
