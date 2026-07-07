# Rehavital — Especificación técnica y de diseño

> App móvil iOS de seguimiento de fisioterapia. Dos roles: **fisioterapeuta (admin)** que registra ejercicios por voz/texto y los asigna; **paciente** que recibe la rutina con recordatorios tipo to-do.
>
> Este documento es la referencia de implementación para Claude Code. Sistema visual: **"Recovery Editorial"**. Idioma de producto: **español (Latam)**.
>
> `v0.1 · 11 jun 2026`

---

## 1. Resumen del producto

Rehavital convierte el seguimiento de fisioterapia en un loop de tres pasos:

1. **El fisio dicta** un ejercicio en lenguaje natural (voz) o lo escribe.
2. **La IA estructura** ese dictado en campos: nombre, series, repeticiones/duración, frecuencia, nota.
3. **El paciente recibe** los ejercicios como una rutina diaria, con recordatorios push y un streak que premia la adherencia.

### Objetivos de diseño (principios)
1. Crear adherencia con **calor, no con presión**. Tono motivacional/wellness, nunca clínico-frío ni gamificado en exceso.
2. **El fisio dicta — la IA estructura — el paciente recibe.** Minimizar fricción en cada paso.
3. **Cada ejercicio cabe en una tarjeta.** Cero ruido visual.
4. **El streak motiva sin gamificar de más.** Una llama y un número, sin badges chillones ni puntos.

### Decisiones de alcance (v0.1)
- Plataforma: **iOS** únicamente (iPhone, Dynamic Island, 402×874 pt @ design).
- Detalle de ejercicio para el paciente: **mínimo** — nombre + series/reps + check. Sin video ni descripción larga (decisión explícita del usuario; ver §6.3).
- Entrada de voz del fisio: **botón flotante secundario (FAB)**, no pantalla principal ni tab.
- Progreso del paciente: **streak de días + porcentaje de adherencia semanal** (ambos visibles).
- Una sola dirección visual sólida (sin variantes A/B en esta entrega).

---

## 2. Sistema de diseño — "Recovery Editorial"

### 2.1 Paleta de color

Definida con chroma baja (oklch ~0.08–0.13) para mantener calidez editorial. **No introducir colores nuevos fuera de esta lista**; si se necesita un tono intermedio, derivarlo en oklch dentro de la misma familia.

| Token | Hex | Uso |
|---|---|---|
| `bg` | `#f1ece1` | Fondo principal (crema cálida) |
| `bgDeep` | `#e8e1d2` | Bandas de sección / divisores |
| `card` | `#fbf8f1` | Tarjeta elevada |
| `cardAlt` | `#ffffff` | Tarjeta sobre fondo coloreado |
| `ink` | `#1c1a17` | Texto principal (casi negro cálido) |
| `inkSoft` | `#5a544c` | Texto secundario |
| `inkMute` | `#9b9489` | Texto terciario / labels |
| `hairline` | `rgba(28,26,23,0.08)` | Bordes y separadores |
| `hairline2` | `rgba(28,26,23,0.16)` | Bordes más marcados |
| `sage` | `#6f8b6e` | Verde rehab (secundario) |
| `sageDeep` | `#3f5742` | Verde rehab primario (CTAs, acentos) |
| `sageSoft` | `#dbe4d6` | Relleno suave |
| `sageTint` | `#eef1e8` | Relleno muy suave (chips, fondos) |
| `ember` | `#c87a3d` | Terracota — streak / energía |
| `emberSoft` | `#f3e3d2` | Relleno terracota (notas, alertas suaves) |
| `danger` | `#a85a52` | Alertas / grabación activa |

**Escala de adherencia (barras y heatmap):** `<50%` → `danger`; `50–74%` → `ember`; `≥75%` → `sageDeep`. Heatmap mensual: vacío `#ece6d8`, parcial `sageSoft`, medio `sage`, completo `sageDeep`.

### 2.2 Tipografía

- **Display / titulares:** `Instrument Serif` (con itálica para la palabra-acento). Cargada desde Google Fonts. Fallbacks: `"Cormorant Garamond", Georgia, serif`.
- **UI / cuerpo / datos numéricos:** SF Pro (`-apple-system, "SF Pro Text", "SF Pro Display", system-ui, sans-serif`).
- **Mono (timestamps, tokens, código):** `ui-monospace, "SF Mono", Menlo, monospace`.

Convención de titular: frase corta en serif, con **una palabra clave en itálica `sageDeep`**. Datos numéricos siempre en serif grande (`series 4`, `30s`, streak `12`) con `font-variant-numeric: tabular-nums` cuando se alinean.

### 2.3 Espaciado, radios y sombras
- Radios: tarjetas grandes `22–28`, tarjetas internas `16–18`, chips/botones `999` (pill).
- Botones: alturas `36 / 48 / 56` (sm/md/lg), siempre pill.
- Sombra de tarjeta flotante: `0 4px 18px rgba(28,26,23,0.06)`. FAB: `0 10px 24px rgba(63,87,66,0.4)`.
- Hit targets mínimos **44×44 pt** (FAB 62–64, tab items con padding generoso).
- Separadores: `hairline` de 1px, nunca líneas duras negras.

### 2.4 Iconografía
Set de íconos de línea geométricos (stroke 1.6–2, `linecap`/`linejoin` round, viewBox 18×18). Inventario actual: `check, chev, chevDn, chevUp, plus, bell, mic, play, pause, flame, clock, cal, user, waveform, arrowR, search, edit, dots, msg, settings, sparkles, target`. **No usar emoji** salvo el caso puntual del copy de notificación (🌿) que forma parte del tono wellness.

### 2.5 Componentes compartidos (referencia de implementación)
Implementados en `design-system.jsx` como primitivas React; en producción mapear a componentes nativos SwiftUI / RN:
- `RVIcon`, `RVPlaceholder` (imagen rayada), `RVAvatar` (iniciales en círculo, 5 tonos), `RVButton` (primary/secondary/ghost/danger), `RVChip`, `RVStatusBar`, `RVDevice` (shell con Dynamic Island + home indicator), `RVRing` (anillo de progreso).

---

## 3. Arquitectura de información

### App del PACIENTE — tab bar (4 tabs)
| Tab | Icono | Contenido |
|---|---|---|
| **Hoy** | `cal` | Timeline de ejercicios del día (home) |
| **Plan** | `target` | Vista completa del plan asignado |
| **Progreso** | `sparkles` | Streak, adherencia, heatmap, logros |
| **Fisio** | `msg` | Chat / mensajes con el fisioterapeuta |

### App del FISIO (admin) — tab bar (4 tabs) + FAB
| Tab | Icono | Contenido |
|---|---|---|
| **Pacientes** | `user` | Lista de pacientes con adherencia y alertas |
| **Biblioteca** | `target` | Catálogo de ejercicios reutilizables |
| **Reportes** | `sparkles` | Métricas agregadas |
| **Mensajes** | `msg` | Conversaciones con pacientes |
| **FAB mic** | `mic` | Botón flotante secundario → inicia grabación por voz desde cualquier pantalla |

---

## 4. Pantallas (10 implementadas)

Cada pantalla está implementada como componente React de referencia. Nombres entre paréntesis = export en el código del mockup.

### Paciente (`patient-screens.jsx`)
1. **Onboarding** (`PatientOnboarding`) — hero ilustrativo con arcos de movimiento, titular serif emotivo, CTA "Vincular con mi fisio" vía código, indicador de 3 pasos.
2. **Hoy / Home** (`PatientHome`) — saludo personalizado, banda de progreso (anillo `2/4` + streak `12`), timeline vertical de 4 ejercicios. Estados: completado (tachado, opacidad), **próximo** (tarjeta `sageDeep` destacada con botón play y "en 18 min"), pendiente. Tab bar flotante.
3. **Ejercicio activo** (`PatientExercise`) — chip de grupo muscular, titular, tarjeta grande `sageDeep` con `4 × 30s`, tracker de series tappable (`2/4`), nota del fisio en tarjeta `emberSoft` (serif itálica), CTA fijo "Marcar serie completada".
4. **Progreso** (`PatientProgress`) — streak hero (`12 días` + llama), adherencia semanal (barras + `87%, +12%`), heatmap mensual estilo GitHub, lista de logros.
5. **Notificación lock screen** (`PatientLockNotif`) — fondo oscuro con wallpaper, hora serif gigante, tarjeta de notificación glassmorphic con **acciones inline** (Posponer 15m / Empezar) + notificación de logro apilada.

### Fisio / admin (`therapist-screens.jsx`)
1. **Pacientes** (`TherapistPatients`) — búsqueda, segmented (Activos/En pausa/Alta), **alerta pinned** de inactividad, tarjetas con avatar + condición + barra de adherencia + racha. **FAB de micrófono** (botón secundario solicitado).
2. **Ficha de paciente** (`TherapistPatientDetail`) — header con avatar, 3 métricas (adherencia/racha/dolor), **plan activo** (cada ejercicio marca su origen: voz/biblioteca), actividad reciente con eventos críticos en rojo, FAB mic.
3. **Grabación por voz** (`TherapistVoiceRec`) — sheet modal, chip "Grabando · 0:18", waveform en vivo (`sage` + marker `ember`), transcripción interlineada con highlights, detección IA inline ("4 series · 30s · cada lado"), botón mic grande rojo, comando de voz "listo" para detener.
4. **Revisar transcripción** (`TherapistReview`) — form card con campos extraídos marcados con chip "IA" (nombre, series, duración, frecuencia como chips toggleables, nota en serif itálica), transcripción original colapsable, selector "Asignar a", CTA "Asignar a [paciente]".
5. **Confirmación / Enviado** (`TherapistSent`) — check hero con halos, resumen del ejercicio, confirmación de hora de recordatorio, **sugerencia IA** ("añade un calentamiento previo"), CTAs "Grabar otro" / "Volver a la ficha".

---

## 5. Modelo de datos (esquema)

> Postgres-style. Timestamps en UTC ISO-8601. IDs `uuid v4`. Todo `snake_case`.

### `users`
| Campo | Tipo | Notas |
|---|---|---|
| `id` | uuid PK | |
| `role` | enum(`therapist`,`patient`) | |
| `full_name` | text | |
| `email` | text unique | |
| `phone` | text | para SMS fallback de recordatorios |
| `avatar_tone` | enum(`sage`,`ember`,`sand`,`sky`,`rose`) | color de avatar de iniciales |
| `locale` | text | default `es-419` |
| `timezone` | text | IANA, p.ej. `America/Bogota` — crítico para recordatorios |
| `created_at` / `updated_at` | timestamptz | |

### `therapist_profiles`
`user_id` FK · `clinic_name` · `license_no` · `specialty`

### `patient_profiles`
| Campo | Tipo | Notas |
|---|---|---|
| `user_id` | uuid FK | |
| `therapist_id` | uuid FK→users | fisio asignado |
| `age` | int | |
| `condition` | text | p.ej. "Lumbalgia crónica" |
| `condition_started_at` | date | calcula "6 semanas" |
| `status` | enum(`active`,`paused`,`discharged`) | |
| `current_streak` | int | días consecutivos con ≥1 sesión completada |
| `linked_code` | text | código de vinculación con el fisio |

### `exercises` (biblioteca / plantillas reutilizables)
| Campo | Tipo | Notas |
|---|---|---|
| `id` | uuid PK | |
| `therapist_id` | uuid FK | dueño (null = global) |
| `name` | text | "Estiramiento de isquiotibiales" |
| `muscle_group` | text | "Cadena posterior" |
| `default_sets` | int | |
| `default_reps` | int | nullable |
| `default_duration_sec` | int | nullable (para isométricos) |
| `media_url` | text | nullable — no usado en v0.1 paciente |
| `source` | enum(`voice`,`library`,`template`) | |

### `assignments` (ejercicio asignado a un paciente)
| Campo | Tipo | Notas |
|---|---|---|
| `id` | uuid PK | |
| `patient_id` | uuid FK | |
| `therapist_id` | uuid FK | |
| `exercise_id` | uuid FK→exercises | nullable si es ad-hoc |
| `name` | text | snapshot (se congela al asignar) |
| `sets` | int | |
| `reps` | int | nullable |
| `duration_sec` | int | nullable |
| `per_side` | bool | "cada lado" |
| `frequency` | jsonb | `{ "cadence":"daily", "times_per_day":1, "slots":["pm"] }` |
| `note` | text | nota del fisio (preserva su voz) |
| `source` | enum(`voice`,`library`,`template`) | |
| `voice_recording_id` | uuid FK | nullable, trazabilidad |
| `reminder_time` | time | hora local del recordatorio |
| `active` | bool | |
| `created_at` | timestamptz | |

### `sessions` (instancia diaria de cumplimiento)
| Campo | Tipo | Notas |
|---|---|---|
| `id` | uuid PK | |
| `assignment_id` | uuid FK | |
| `patient_id` | uuid FK | |
| `scheduled_for` | timestamptz | momento del recordatorio |
| `status` | enum(`pending`,`completed`,`skipped`,`snoozed`) | |
| `sets_completed` | int | progreso parcial |
| `completed_at` | timestamptz | nullable |
| `pain_reported` | int | 0–10, nullable |

### `voice_recordings`
| Campo | Tipo | Notas |
|---|---|---|
| `id` | uuid PK | |
| `therapist_id` | uuid FK | |
| `patient_id` | uuid FK | nullable hasta asignar |
| `audio_url` | text | |
| `duration_sec` | int | |
| `transcript_raw` | text | texto crudo del STT |
| `parsed` | jsonb | salida estructurada de la IA (ver §7) |
| `status` | enum(`processing`,`ready`,`assigned`,`discarded`) | |

### `notifications`
`id` · `patient_id` · `session_id` · `type`(enum `reminder`,`streak_milestone`,`encouragement`) · `scheduled_for` · `sent_at` · `payload` jsonb

### `achievements`
`id` · `patient_id` · `type`(`first_week`,`streak_10`,`streak_30`,…) · `earned_at` · `meta` jsonb

---

## 6. API (REST)

Base `https://api.rehavital.app/v1`. Auth: Bearer JWT. Errores estándar `{ error: { code, message } }`. Paginación cursor (`?cursor=&limit=`).

### 6.1 Auth & vinculación
```
POST   /auth/login                      { email, password } → { token, user }
POST   /auth/link                       { code }            paciente ↔ fisio
GET    /me                              perfil del usuario actual
```

### 6.2 Fisio — pacientes
```
GET    /patients                        ?status=active&q=     lista con adherencia + streak
GET    /patients/:id                    ficha completa (métricas, plan, actividad)
GET    /patients/:id/activity           feed de actividad reciente
GET    /patients/:id/adherence          ?range=week|month     series para gráficas/heatmap
```

### 6.3 Fisio — voz, ejercicios y asignación
```
POST   /voice-recordings                multipart audio → { id, status:"processing" }
GET    /voice-recordings/:id            polling → { status, transcript_raw, parsed }
POST   /voice-recordings/:id/reparse    { transcript_edited }  re-ejecuta el parser IA
GET    /exercises                       ?q=  biblioteca del fisio
POST   /exercises                       crear plantilla
POST   /assignments                     crea asignación (cuerpo = §5 assignments)
PATCH  /assignments/:id                 editar pauta / reminder_time / active
DELETE /assignments/:id
POST   /assignments/:id/suggest-warmup  IA sugiere calentamiento previo (pantalla "Enviado")
```

> **Nota v0.1:** el paciente ve el ejercicio en modo mínimo (nombre + sets/reps + check). `media_url` y descripciones largas existen en el esquema pero **no se renderizan** en la app del paciente todavía.

### 6.4 Paciente — rutina y cumplimiento
```
GET    /today                           sesiones de hoy ordenadas por scheduled_for
GET    /plan                            todas las asignaciones activas
POST   /sessions/:id/complete           { sets_completed, pain_reported? }
POST   /sessions/:id/snooze             { minutes }   (acción inline de la notificación)
POST   /sessions/:id/skip
GET    /progress                        { current_streak, week_adherence, month_heatmap, achievements }
```

### 6.5 Mensajería
```
GET    /threads/:patientId/messages
POST   /threads/:patientId/messages     { body }
```

---

## 7. Pipeline de voz → ejercicio estructurado

1. **Captura** (pantalla 3 del fisio): audio + transcripción en vivo. Comando "listo" detiene.
2. **STT** → `transcript_raw`.
3. **Parser IA** (LLM con salida estructurada). Prompt extrae a este JSON (`parsed`):
```json
{
  "name": "Estiramiento de isquiotibiales",
  "muscle_group": "Cadena posterior",
  "sets": 4,
  "reps": null,
  "duration_sec": 30,
  "per_side": true,
  "frequency": { "cadence": "daily", "times_per_day": 1, "slots": ["pm"] },
  "note": "Sin rebotes. Si sientes tirón en lumbar, baja la pierna unos grados.",
  "confidence": { "sets": 0.98, "duration_sec": 0.95, "note": 0.9 }
}
```
4. **Revisión humana** (pantalla 4): cada campo con `confidence < 0.9` o todo campo extraído se marca con chip "IA". El fisio corrige; `note` preserva el fraseo original del fisio (no se reescribe).
5. **Asignación**: al confirmar se crea `assignment` (snapshot inmutable) + se programa `reminder_time`.
6. **Sugerencia IA opcional** (pantalla 5): `suggest-warmup` propone un calentamiento complementario.

**Decisión:** la IA *propone*, el fisio *aprueba*. Nunca se asigna sin confirmación humana.

---

## 8. Lógica de recordatorios y streak

### Recordatorios
- Cada `assignment` activa genera `sessions` diarias según `frequency` + `reminder_time`, en la **zona horaria del paciente**.
- Notificación push a `scheduled_for` con acciones inline: **Posponer 15m** (`snooze`) y **Empezar** (deep link al ejercicio).
- El copy menciona el streak para reforzar ("Llevas 12 días — no la cortes"). Tono wellness, un emoji discreto permitido (🌿).

### Streak
- `current_streak` = días consecutivos con **al menos una sesión completada**.
- Se rompe si un día calendario (TZ del paciente) pasa sin ninguna `session.status = completed`.
- Hitos disparan `achievements` + notificación tipo `streak_milestone`: `first_week`, `streak_10`, `streak_30`.
- **No** mostrar puntos, niveles ni leaderboards. Solo: número de racha, % de adherencia, heatmap, logros narrativos.

### Adherencia
- Semanal = `completed / scheduled` en la ventana de 7 días. Mostrar delta vs semana anterior.
- Heatmap mensual: una celda por día, intensidad = fracción de sesiones completadas ese día.

---

## 9. Estructura de archivos del mockup

```
Rehavital - App Design.html   # Canvas con las 10 pantallas lado a lado (design_canvas)
Rehavital - Slides.html       # Deck de 13 slides para presentación (deck_stage)
design-system.jsx             # Tokens RV + primitivas (RVIcon, RVButton, RVDevice, RVRing…)
patient-screens.jsx           # 5 pantallas del paciente
therapist-screens.jsx         # 5 pantallas del fisio
design-canvas.jsx             # Starter: canvas pan/zoom (solo para el mockup)
ios-frame.jsx                 # Starter: frame iOS (referencia)
deck-stage.js                 # Starter: shell de slides (solo para el deck)
```

> En producción, las primitivas `RV*` y las 10 pantallas son la fuente de verdad visual. `design-canvas`, `ios-frame` y `deck-stage` son andamiaje de presentación y **no** forman parte de la app.

---

## 10. Pendientes / fuera de alcance v0.1

- Pantallas existentes en el esquema pero no diseñadas aún: **Plan** completo, **Chat fisio↔paciente**, **Biblioteca** de ejercicios (fisio), **Reportes** agregados.
- Modo oscuro de la app (solo el lock screen es oscuro hoy).
- Soporte de **video/imagen** por ejercicio en la vista del paciente.
- Variantes de tono/paleta (no solicitadas en esta entrega).
- Localización a otros idiomas (estructura `locale` lista, contenido solo `es-419`).
