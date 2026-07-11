# Plan de implementación — Rehavital Cerca (React Native)

> Implementación de `specs_geriatrico.md` en **React Native (Expo + TypeScript)**, iOS primero.
> Principio rector: **YAGNI** — solo UI + lógica local; sin backend, sin push real, sin TTS de servidor.
> Cada paso termina con una verificación antes de pasar al siguiente.

## Decisiones de alcance (v0)

- **Expo (managed) + expo-router + TypeScript.** Un solo proyecto exportable a iOS y Android; empezamos con iOS.
- **Solo el tema senior ("Cerca").** La app base de `SPEC.md` no se implementa; el spec geriátrico es la fuente de verdad.
- **Sin backend.** Estado local (React context) + persistencia con AsyncStorage. El modelo de datos/API del spec (§6–7) queda como contrato futuro.
- **"Escuchar" = TTS local** con `expo-speech` (cumple la función de accesibilidad sin servidor).
- **Datos de ejemplo** (ejercicios del día, pacientes del fisio) como constantes locales.
- Fuera de alcance: portal del cuidador, notificaciones push reales, modo oscuro, Android build (después).

## Pasos

### Paso 0 — Scaffold ✅ HECHO — la app arranca y `tsc --noEmit` pasa
- [x] `create-expo-app` (template default con expo-router), limpiar pantallas de ejemplo.
- [x] Dependencias: `react-native-svg`, `@expo-google-fonts/atkinson-hyperlegible`, `expo-font`, `expo-speech`, `@react-native-async-storage/async-storage`.

### Paso 1 — Sistema de diseño (tokens SR + primitivas) ✅ HECHO — galería renderiza; botones 68px medidos; texto ≥20px
- [x] `src/design/tokens.ts` — paleta SR (§2.1), escala tipográfica (§2.2), radios/espaciado.
- [x] Primitivas: `SIcon`, `SButton` (minHeight 68), `SListen`, `SBottomNav` (3 tabs, ícono+etiqueta), `SAvatar`, `SRing` (+ `SText`, `SCard`).
- [x] Ruta dev `/galeria` para inspección visual de componentes.

### Paso 2 — Gate de primer uso: registro + tamizaje ACSM ✅ HECHO — verificado: usuario nuevo forzado al intake; alto riesgo bloquea y deriva; el bloqueo aguanta navegación directa
- [x] Lógica pura de estratificación (§5.3) en `src/domain/screening.ts` + 6 tests (`npm test`).
- [x] Estado de intake (context + AsyncStorage): perfil, respuestas, `risk_level`, `requires_referral`.
- [x] 6 pantallas (§4.1): Registro, Actividad, Enfermedad, Síntomas, Riesgo, Funcional + `IntakeScaffold`/`BigChoice`/`CheckRow`/`Stepper`.
- [x] Gate en `index` y en el layout de tabs: sin tamizaje ⇒ `/intake`; `requires_referral` ⇒ bloqueado en resultado con derivación.

### Paso 3 — Uso diario del paciente ✅ HECHO — 3 tabs con etiqueta, una acción por pantalla, "Escuchar" en todas
- [x] Tabs: **Hoy · Mi avance · Ayuda** con `SBottomNav`.
- [x] `SeniorWelcome`, `SeniorToday` (tarjeta "Ahora toca" + anillo), `SeniorExercise` ("Ya terminé" 84px), `SeniorProgress` (semana en checks + "Mandar a Ana, su hija"), `SeniorReminder` (mock oscuro en `/recordatorio`).
- [x] "Escuchar" funcional con `expo-speech` en cada pantalla.

### Paso 4 — Fisio ✅ HECHO — el fisio ve riesgo del tamizaje y cuidador antes de prescribir
- [x] `SeniorTherapistPatients` (riesgo + cuidador + alerta de inactividad), `SeniorTherapistVoice` (transcripción + "Detecté"), `SeniorTherapistAssign` (lenguaje llano + leer en voz alta + aviso al cuidador + estado Enviado).
- [x] Punto de entrada: "Soy fisioterapeuta" en la pestaña Ayuda; "Salir" regresa al modo paciente.

### Paso 5 — Build iOS + pulido ✅ HECHO — corre nativo en simulador iPhone 16 Pro
- [x] Respeto a Dynamic Type (`allowFontScaling` por defecto en todos los `Text`).
- [x] `expo run:ios` en simulador. Nota: Xcode 16.4 (Swift 6.1) no soporta Expo SDK 57 (pide Swift 6.2 / Xcode 26); se fijó **Expo SDK 54** (RN 0.81), verificado sin cambios de código.
- [ ] Pase visual contra el proyecto de Claude Design (**bloqueado**: requiere `/design-login` en una terminal interactiva de Claude Code).
- [ ] Ícono de la app: hoy es un cuadrado verde generado; falta el ícono real de marca.
