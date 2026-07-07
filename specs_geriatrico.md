# Rehavital **Cerca** — Especificación geriátrica (60+)

> **Documento de implementación del spinoff para adultos mayores.**
> Este archivo es un *diff explicativo* contra `SPEC.md` (la app base "Recovery Editorial"). Describe **qué existía antes**, **qué debe existir ahora**, y un **plan quirúrgico** de implementación paso a paso.
>
> Alcance del cambio: (1) un nuevo sistema visual accesible, (2) un flujo de **primer uso** — registro rápido + tamizaje ACSM — que se muestra **antes que cualquier otra cosa**, y (3) adaptaciones geriátricas de las pantallas de uso diario y del fisio.
>
> `v1.0 · 5 jul 2026` · Idioma de producto: **español (Latam)**

---

## 0. Resumen ejecutivo del diff

| Área | SPEC.md (antes) | specs_geriatrico.md (ahora) |
|---|---|---|
| **Nicho** | Adultos generales en rehabilitación | **Adultos mayores 60+** (baja visión, motricidad reducida, baja alfabetización digital) |
| **Nombre** | Rehavital | **Rehavital Cerca** (sub-marca del mismo producto) |
| **Tipografía** | *Instrument Serif* (display) + SF Pro (UI) | **Atkinson Hyperlegible** en todo. Se **elimina** la serif decorativa |
| **Escala** | Cuerpo 13–16px, targets 44px | **Cuerpo 20–24px**, targets **64px+**, títulos 32–44px |
| **Color** | Crema + salvia + terracota (chroma baja) | Paleta **de alto contraste** (≥4.5:1), verde oscurecido, **sin rojo de texto**, ámbar en vez de naranja |
| **Primer uso** | Onboarding de 1 pantalla → vincular fisio | **Registro rápido + Tamizaje ACSM de 6 pantallas** (nuevo, obligatorio, primero) |
| **Navegación** | Tab bar de 4 pestañas | Tab bar de **3 pestañas** grandes con ícono **+ etiqueta** siempre |
| **Ejercicio (paciente)** | Nombre + series/reps + timeline | Igual intención, **una acción por pantalla**, botón "Ya terminé" gigante, "Escuchar" en cada pantalla |
| **Progreso** | Streak + heatmap + adherencia semanal | Streak + **semana como checks** (sin gráficas densas) + "Mandar a mi hija" (cuidador) |
| **Rol nuevo** | — | **Cuidador/familiar** como red de seguridad de primera clase |
| **Prescripción** | Fisio dicta → IA estructura → asigna | Igual + **traducción a lenguaje llano**, **lectura en voz alta**, **aviso al cuidador** |

> **Nada de `SPEC.md` se borra.** La app base sigue siendo válida para el público general. Rehavital Cerca es un **modo/tema geriátrico** que se activa por perfil de usuario (ver §7, "Feature flag").

---

## 1. Principios de diseño geriátrico (fundamento de cada cambio)

Basados en revisiones sistemáticas de diseño de apps para 60+ (ACSM aparte, ver §5). Cada regla es *accionable* y *verificable*:

1. **Texto grande y ajustable.** Base 22px, nunca <20px. Respetar el tamaño de fuente del sistema iOS (Dynamic Type). Títulos 32–44px.
2. **Objetivos táctiles 64px+.** Por encima del mínimo 44×44 de Apple. Separación generosa; nunca dos controles pegados.
3. **Alto contraste, sin rojo de lectura.** WCAG 2.2 AA: 4.5:1 en cuerpo, 3:1 en texto grande. El rojo (`alert`) solo en botones de emergencia con **ícono + etiqueta**, jamás como texto corrido. Evitar azules desvaídos para datos críticos.
4. **Ícono + etiqueta siempre.** Ningún significado se comunica solo por color o solo por ícono.
5. **Navegación simple y fija.** Barra inferior visible (3 pestañas). Sin menús hamburguesa. Botón "Atrás" y "Escuchar" persistentes.
6. **Una idea por pantalla.** Minimizar scroll; la acción principal domina. Cero ruido visual.
7. **Voz y audio.** Botón "Escuchar" (lectura en voz alta) en cada pantalla. Entrada por voz donde aplique.
8. **Lenguaje llano.** Sin jerga clínica: "azúcar (diabetes)", "del corazón o presión", "sentarse y pararse". Tono cálido, nunca condescendiente.
9. **Cuidador y emergencia.** Vínculo con un familiar y derivación/llamada médica como elementos de primera clase.

---

## 2. Sistema de diseño — cambios de tokens

### 2.1 Diff de color

**Antes (`SPEC.md`, tokens `RV`):** paleta cálida de chroma ~0.08 pensada para elegancia editorial (`sage #6f8b6e`, `ember #c87a3d`, `ink #1c1a17`).

**Ahora (tokens `SR`, archivo `senior-design-system.jsx`):** misma familia cálida pero **recalibrada para contraste**.

| Token | Antes (`RV`) | Ahora (`SR`) | Razón del cambio |
|---|---|---|---|
| `bg` | `#f1ece1` | `#f4efe6` | Más luminoso, más separación con tarjetas |
| `card` | `#fbf8f1` | `#ffffff` | Blanco puro → máximo contraste de texto |
| `ink` | `#1c1a17` | `#141310` | ~15:1 sobre tarjeta |
| `inkSoft` | `#5a544c` | `#403a31` | Sube a ~9:1 (antes rozaba el mínimo) |
| primario | `sageDeep #3f5742` | `green #2c5233` | Oscurecido para 4.5:1+ sobre blanco |
| acento cálido | `ember #c87a3d` | `amber #9a5b13` | **Naranja → ámbar oscuro**: legible como texto, no se confunde con alerta |
| alerta | `danger #a85a52` | `alert #8f2f22` | Reservado; **solo** botón emergencia con ícono+label |
| **NUEVO** cuidador | — | `care #2f4858` / `careSoft #dde6ec` | Rol de familiar necesita color propio |

**Regla de escala de adherencia:** `<50%` = `amber` (no rojo), `≥50%` = `green`. (Antes usaba `danger` para <50%; se cambió para no meter rojo en datos.)

### 2.2 Diff de tipografía

- **Antes:** `Instrument Serif` para titulares (con itálica de acento) + SF Pro para UI.
- **Ahora:** **`Atkinson Hyperlegible`** (Google Fonts) para **todo**. Diseñada para baja visión: caracteres inconfundibles entre sí (I/l/1, O/0). **Se elimina toda serif decorativa** — desaconsejada para lectura senior.
- Escala nueva: título 32–44px / acción 22px / cuerpo 20–22px / dato numérico 56–76px. Peso 700–800 dominante.

### 2.3 Componentes nuevos / cambiados

Archivo `senior-design-system.jsx` (reemplaza a `design-system.jsx` para este tema):

| Componente | Estado | Nota |
|---|---|---|
| `SIcon` | Reescrito | viewBox 24, stroke 2.2, set ampliado (walk, pill, lungs, pulse, warn, timer, ruler, x…). **Siempre** acompañado de etiqueta |
| `SDevice` | Nuevo | Igual geometría iPhone; status bar con reloj 19px |
| `SButton` | Reescrito | `minHeight 68px`, radio 20, 22px bold. Variantes: primary/secondary/amber/care/alert |
| `SListen` | **Nuevo** | Píldora "Escuchar" (lectura en voz alta). Presente en cada pantalla |
| `SBottomNav` | Reescrito | **3** pestañas (antes 4), ícono 30px **+ etiqueta 15px** siempre |
| `SAvatar`, `SRing` | Portados | Escala mayor |

---

## 3. Arquitectura de información — diff

### 3.1 Paciente — tab bar

**Antes (4 pestañas):** Hoy · Plan · Progreso · Fisio.
**Ahora (3 pestañas):** **Hoy · Mi avance · Ayuda.**

- Se **fusiona** "Plan" dentro de "Hoy" (una persona mayor no debe decidir entre dos vistas de lo mismo).
- "Fisio/Mensajes" se reencuadra como **"Ayuda"** (más claro para el usuario; incluye contacto con fisio y con el familiar).
- Motivo: reducir carga cognitiva y garantizar que las 3 opciones sean visibles y legibles.

### 3.2 Flujo de primer uso — **NUEVO, y va primero**

**Antes:** al abrir la app por primera vez → 1 pantalla de bienvenida → "Vincular con mi fisio".

**Ahora:** al abrir por primera vez → **flujo de registro + tamizaje ACSM obligatorio** (6 pantallas) → recién entonces bienvenida/uso diario.

```
PRIMER USO (nuevo, bloqueante):
  1. Registro rápido        (historia clínica básica)
  2. Tamizaje Paso 1        (nivel de actividad física)
  3. Tamizaje Paso 2        (enfermedad conocida)
  4. Tamizaje Paso 3        (signos, síntomas y medicación)
  5. Estratificación de riesgo   (bajo / moderado / alto + derivación)
  6. Evaluación funcional   (línea base: Sit-to-Stand, marcha 6', equilibrio, Borg)
        ↓  (solo si el riesgo lo permite; si no → derivación médica)
USO DIARIO (adaptado):
  Bienvenida → Hoy → Ejercicio → Mi avance → Recordatorio
```

---

## 4. Pantallas — inventario y diff

### 4.1 NUEVAS — Flujo de intake (`senior-intake-screens.jsx`)

| # | Componente | Qué captura (mapeo ACSM) |
|---|---|---|
| 1 | `SeniorRegister` | Historia clínica básica: nombre, edad, sexo, peso, talla → IMC |
| 2 | `SeniorScreenActivity` | ACSM Paso 1 — ¿activo? (≥150 min/sem, traducido a "casi todos los días / a veces / casi nada") |
| 3 | `SeniorScreenDisease` | ACSM Paso 2 — enfermedad cardiovascular / metabólica / renal diagnosticada |
| 4 | `SeniorScreenSymptoms` | ACSM Paso 3 — dolor torácico, disnea, mareo/síncope, palpitaciones, edema + **check de medicación** |
| 5 | `SeniorRiskResult` | Estratificación bajo/moderado/alto + recomendación en lenguaje llano + **derivación médica** |
| 6 | `SeniorFunctional` | Línea base: Sit-to-Stand 30s (timer+conteo), marcha 6 min, equilibrio monopodal, Borg 0–10 |

Componentes auxiliares en el mismo archivo: `IntakeHeader` (progreso "Paso X de 5" + botón Atrás), `BigChoice` (respuesta sí/no grande), `CheckRow` (fila de síntoma marcable).

### 4.2 CAMBIADAS — Uso diario del paciente (`senior-patient-screens.jsx`)

| Pantalla | Antes (`patient-screens.jsx`) | Ahora (`senior-*`) |
|---|---|---|
| Bienvenida | `PatientOnboarding` — hero editorial serif | `SeniorWelcome` — saludo por nombre 44px, 1 CTA, "Escuchar" |
| Hoy | `PatientHome` — timeline de 4 con próximo destacado | `SeniorToday` — 1 tarjeta dominante "Ahora toca", resto en filas grandes, hora en palabras |
| Ejercicio | `PatientExercise` — series/reps, tracker | `SeniorExercise` — botón gigante "Ya terminé", "Escuchar instrucciones", consejo del doctor grande |
| Progreso | `PatientProgress` — streak + heatmap + barras | `SeniorProgress` — streak gigante + **semana como checks** + "Mandar a mi hija" |
| Recordatorio | `PatientLockNotif` — glassmorphic oscuro | `SeniorReminder` — 2 botones enormes apilados, alto contraste |

### 4.3 CAMBIADAS — Fisio (`senior-therapist-screens.jsx`)

| Pantalla | Antes | Ahora |
|---|---|---|
| Pacientes | `TherapistPatients` (5, densa) | `SeniorTherapistPatients` — fichas con edad, **cuidador visible**, alerta con ícono+label |
| Voz | `TherapistVoiceRec` | `SeniorTherapistVoice` — igual + promesa de **traducción a lenguaje llano** |
| Asignar | `TherapistReview`/`Sent` | `SeniorTherapistAssign` — hora del recordatorio + **"Leer en voz alta"** ON + **aviso al cuidador** |

---

## 5. Tamizaje ACSM — lógica clínica (nuevo módulo)

> Fuente: *Guía de Prescripción del Ejercicio Físico Online en Poblaciones Especiales* (basada en ACSM Guidelines for Exercise Testing and Prescription). Este módulo **no existe** en `SPEC.md`.

### 5.1 Objetivo
Antes de prescribir ejercicio online (sin supervisión presencial), identificar riesgo y contraindicaciones. La app **propone** el nivel de riesgo; el **fisio/médico decide**. La app **nunca** habilita ejercicio de alto riesgo sin derivación.

### 5.2 Modelo de tamizaje (3 pasos)

**Paso 1 — Nivel de actividad.** Físicamente activo = ≥150 min/sem moderado **o** ≥75 min/sem vigoroso, en los últimos 3 meses.

**Paso 2 — Enfermedad conocida.** Cardiovascular, metabólica o renal diagnosticada.

**Paso 3 — Signos y síntomas.** Dolor/presión torácica, disnea en reposo, mareo/síncope, palpitaciones, fatiga desproporcionada, edema de MMII. + **Adherencia a medicación** ("¿tomó sus medicamentos?").

### 5.3 Estratificación y derivación

| Nivel | Criterio | Acción de la app |
|---|---|---|
| **Bajo** | Sin enfermedad, sin síntomas, funcionalmente independiente | Continúa a evaluación funcional y prescripción |
| **Moderado** | Enfermedad estable y controlada, sin síntomas recientes | Continúa, pero el fisio revisa y **recomienda ver al médico** |
| **Alto** | Síntomas activos, enfermedad descompensada, limitación funcional importante | **Bloquea** el inicio; **derivación médica obligatoria** antes de continuar |

> Regla dura: **cualquier síntoma cardiovascular/metabólico/respiratorio activo ⇒ evaluación médica previa.**

### 5.4 Evaluación funcional (línea base)
- **Sit-to-Stand 30s** → fuerza de miembros inferiores.
- **Marcha 6 minutos** → capacidad cardiorrespiratoria.
- **Equilibrio monopodal** → riesgo de caída.
- **Escala de Borg 0–10** → intensidad percibida (monitoreo continuo).

---

## 6. Modelo de datos — diff contra §5 de `SPEC.md`

Se **añaden** tablas; no se modifica ninguna existente de forma incompatible.

### 6.1 Cambios a tablas existentes

`patient_profiles` — **añadir**:
```
caregiver_id        uuid FK→users   (familiar/cuidador vinculado; nullable)
risk_level          enum(low, moderate, high)   -- resultado del último tamizaje
requires_referral   bool            -- true si derivación médica pendiente
read_aloud_default  bool default true           -- lectura en voz alta activada
large_type_scale    numeric default 1.0         -- factor Dynamic Type preferido
```

`users` — **añadir** `is_senior_mode bool` (activa el tema Cerca; ver §7).

`assignments` — **añadir** `plain_language_name text` (nombre traducido a lenguaje llano; el original clínico queda en `name`) y `read_aloud_audio_url text`.

### 6.2 Tablas NUEVAS

**`screenings`** — una por tamizaje ACSM completado:
```
id                  uuid PK
patient_id          uuid FK
active_min_week     int            -- paso 1
is_active           bool           -- ≥150/≥75 min
diseases            jsonb          -- {cardiovascular, metabolic, renal}: bool
symptoms            jsonb          -- {chest_pain, dyspnea, dizziness, palpitations, edema, fatigue}: bool
took_medication     bool           -- adherencia
risk_level          enum(low, moderate, high)
requires_referral   bool
completed_at        timestamptz
```

**`functional_baselines`** — una por evaluación funcional:
```
id                  uuid PK
patient_id          uuid FK
screening_id        uuid FK
sit_to_stand_reps   int            -- Sit-to-Stand 30s
walk_6min_meters    int            -- marcha 6 min
single_leg_balance_sec  int        -- equilibrio monopodal
borg_scale          int            -- 0–10
measured_at         timestamptz
```

**`caregivers`** (relación paciente↔familiar):
```
id, patient_id, name, relationship (hija/esposo/…), phone, notify_on_inactivity_days int default 2
```

---

## 7. API — endpoints nuevos

Base y auth idénticos a `SPEC.md`. **Añadir**:

```
# Registro rápido + tamizaje (primer uso)
POST   /screenings                 { active_min_week, diseases, symptoms, took_medication }
                                     → { risk_level, requires_referral }
GET    /screenings/latest          último tamizaje del paciente
POST   /functional-baselines       { sit_to_stand_reps, walk_6min_meters, single_leg_balance_sec, borg_scale }

# Preferencias de accesibilidad
PATCH  /me/accessibility           { read_aloud_default, large_type_scale, is_senior_mode }
POST   /tts                        { text } → { audio_url }   # lectura en voz alta

# Cuidador
POST   /caregivers                 vincular familiar
POST   /caregivers/:id/notify      disparo de aviso por inactividad (interno)
```

`POST /assignments` — **extender** el cuerpo con `plain_language_name`, `read_aloud` (bool), `notify_caregiver` (bool), `caregiver_notify_after_days`.

**Regla de negocio en `POST /screenings`:** si `risk_level = high` o algún síntoma activo ⇒ respuesta incluye `requires_referral: true` y el cliente **bloquea** `/functional-baselines` y la prescripción hasta despeje médico.

---

## 8. Plan quirúrgico de implementación

> Orden recomendado, con **antes → después** por paso. Cada paso es independientemente entregable.

### Paso 1 — Tema visual (base de todo lo demás)
- **Antes:** tokens `RV` + Instrument Serif cargada en el `<head>`.
- **Ahora:** crear `senior-design-system.jsx` con tokens `SR` y cargar **Atkinson Hyperlegible**. Añadir `is_senior_mode` en `users`.
- **Acción:** implementar `SR`, `SIcon`, `SDevice`, `SButton`, `SListen`, `SBottomNav`, `SAvatar`, `SRing`. No tocar `design-system.jsx` (la app base lo sigue usando).
- **Verificación:** contraste ≥4.5:1 en cuerpo; todos los botones ≥64px; ningún texto <20px.

### Paso 2 — Gate de primer uso (lo más importante del pedido)
- **Antes:** primer arranque → `PatientOnboarding` → vincular fisio.
- **Ahora:** primer arranque → **6 pantallas de intake** → recién entonces uso diario.
- **Acción:**
  1. Añadir tablas `screenings`, `functional_baselines`, `caregivers` (§6.2) y campos nuevos en `patient_profiles` (§6.1).
  2. Implementar `senior-intake-screens.jsx` (6 pantallas + `IntakeHeader`/`BigChoice`/`CheckRow`).
  3. Router: si `patient_profiles.risk_level IS NULL` ⇒ forzar el flujo de intake antes de cualquier otra ruta.
  4. `POST /screenings` con la regla de derivación (§7). Si `requires_referral` ⇒ pantalla de derivación, **no** continuar a funcional.
- **Verificación:** un usuario nuevo no puede llegar a "Hoy" sin completar tamizaje; alto riesgo bloquea y deriva.

### Paso 3 — Uso diario del paciente
- **Antes:** `patient-screens.jsx` (serif, timeline denso, 4 tabs).
- **Ahora:** `senior-patient-screens.jsx` (5 pantallas) + `SBottomNav` de **3 tabs**.
- **Acción:** portar Bienvenida/Hoy/Ejercicio/Progreso/Recordatorio a la escala senior; fusionar "Plan" en "Hoy"; añadir "Escuchar" a cada pantalla; "Mandar a mi hija" en Progreso.
- **Verificación:** una acción principal por pantalla; scroll mínimo; nav siempre visible con etiquetas.

### Paso 4 — Fisio y prescripción online
- **Antes:** `therapist-screens.jsx` (lista densa, revisión de transcripción).
- **Ahora:** `senior-therapist-screens.jsx` — ficha con **riesgo del tamizaje** + cuidador; asignación con **lenguaje llano**, **lectura en voz alta** y **aviso al cuidador**.
- **Acción:** mostrar `screenings.risk_level` y `functional_baselines` en la ficha; extender `POST /assignments` (§7); generar `read_aloud_audio_url` vía `POST /tts`.
- **Verificación:** el fisio ve el riesgo antes de prescribir; toda asignación lleva nombre llano + audio.

### Paso 5 — Cuidador y accesibilidad transversal
- **Antes:** no existía rol de cuidador ni preferencias de accesibilidad.
- **Ahora:** vínculo de familiar (`caregivers`), aviso por inactividad, `read_aloud_default`, `large_type_scale`, respeto a Dynamic Type.
- **Verificación:** el familiar recibe aviso tras N días sin actividad; la app respeta el tamaño de fuente del sistema.

---

## 9. Fuera de alcance / pendientes

- Vista completa del **cuidador** (app o portal propio del familiar).
- Integración real de **TTS** por idioma/voz (aquí solo el contrato `POST /tts`).
- Reevaluación periódica del tamizaje (recordar rehacer ACSM cada N meses).
- Interoperabilidad clínica (exportar tamizaje/línea base a HCE del médico).
- Modo oscuro senior (hoy solo el recordatorio es oscuro).

---

## 10. Mapa de archivos (implementación de referencia en HTML)

```
# Base (sin cambios — SPEC.md)
design-system.jsx            patient-screens.jsx        therapist-screens.jsx
Rehavital - App Design.html  Rehavital - Slides.html

# Geriátrico (este documento)
senior-design-system.jsx     # tokens SR + primitivas (Paso 1)
senior-intake-screens.jsx    # registro + tamizaje ACSM (Paso 2) ← lo primero de la app
senior-patient-screens.jsx   # uso diario adaptado (Paso 3)
senior-therapist-screens.jsx # fisio + prescripción online (Paso 4)
Rehavital Cerca - Slides.html # deck de presentación (20 slides)
```

> Las primitivas `SR*`, el flujo de intake y las pantallas senior son la fuente de verdad visual del tema Cerca. El deck de slides es material de presentación, no la app.
