# Rehavital Cerca

App móvil de fisioterapia para adultos mayores (60+), implementación de [`specs_geriatrico.md`](specs_geriatrico.md) en **React Native (Expo SDK 54 + expo-router + TypeScript)**. iOS primero; exportable a Android después.

El plan de implementación y su estado están en [`PLAN.md`](PLAN.md).

## Correr

```bash
npm install
npm run ios      # simulador iOS (requiere Xcode; genera ios/ con prebuild)
npm run web      # vista rápida en navegador
npm test         # tests de la lógica de tamizaje (node --test)
```

## Estructura

```
src/app/                 # rutas (expo-router)
  intake/                # primer uso: registro + tamizaje ACSM (bloqueante)
  (tabs)/                # Hoy · Mi avance · Ayuda
  ejercicio/[id].tsx     # pantalla de ejercicio ("Ya terminé")
  fisio/                 # modo fisioterapeuta (pacientes, voz, asignar)
  bienvenida.tsx         # bienvenida post-intake
  recordatorio.tsx       # maqueta del recordatorio
  galeria.tsx            # galería dev del sistema de diseño
src/design/              # tokens SR + primitivas (SText, SIcon, SButton, SListen…)
src/components/intake.tsx# IntakeScaffold, BigChoice, CheckRow, Stepper, Field
src/domain/screening.ts  # estratificación de riesgo ACSM (pura, con tests)
src/state/               # intake persistente (AsyncStorage) + día en memoria
src/data/mock.ts         # plan diario y pacientes de ejemplo (sin backend en v0)
```

## Notas de alcance (v0)

- Sin backend: el tamizaje y el perfil persisten localmente; el modelo de datos/API del spec queda como contrato futuro.
- "Escuchar" usa `expo-speech` (TTS local del sistema).
- Riesgo **alto** en el tamizaje bloquea el uso diario y deriva al médico; el gate se aplica en el router.
