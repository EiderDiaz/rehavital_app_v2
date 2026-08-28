# Cómo correr Rehavital Cerca

Guía para levantar la app localmente. Es un proyecto **Expo (SDK 54) + expo-router + TypeScript**, sin backend (v0): todo el estado vive en el dispositivo (AsyncStorage).

## Requisitos previos

- **Node.js** y **npm** (verificado con Node v26 / npm 11; cualquier versión reciente de Node 18+ debería servir).
- **Xcode** con al menos un simulador de iOS instalado, si vas a correr en iOS (`xcode-select -p` debe apuntar a `/Applications/Xcode.app/Contents/Developer`).
- Opcional: **Watchman** (`brew install watchman`) — mejora el rendimiento de Metro al vigilar archivos. No es obligatorio, Metro funciona sin él.
- Para Android necesitarías Android Studio + un emulador configurado (no verificado en esta guía; el foco del proyecto es iOS primero).

## 1. Instalar dependencias

```bash
npm install
```

## 2. Levantar la app

Elige una de estas formas, según qué quieras probar:

### Opción A — Navegador (la más rápida para desarrollar UI)

```bash
npm run web
```

Abre `http://localhost:8081` en el navegador. Metro compila el bundle (puede tardar 10-20s la primera vez) y luego carga la app automáticamente.

### Opción B — Simulador de iOS (recomendado para probar el comportamiento real)

```bash
npm run ios
```

La primera vez este comando genera la carpeta `ios/` (vía `expo prebuild`, ejecutado automáticamente) y compila el proyecto nativo con Xcode — puede tardar varios minutos. Las siguientes veces es mucho más rápido. Al terminar abre el simulador de iPhone y lanza la app.

> `ios/` y `android/` están en `.gitignore` — son carpetas generadas, no se versionan. Si algo se rompe en el proyecto nativo, puedes borrar `ios/` y volver a correr `npm run ios` para regenerarla desde cero.

### Opción C — Servidor Metro solo (para conectar Expo Go o un dispositivo físico)

```bash
npm start
```

Muestra un QR y opciones para abrir en simulador/dispositivo. Ten en cuenta que este proyecto usa módulos nativos (`expo-speech`, `react-native-reanimated`, etc.) que pueden requerir un **development build** en vez de la app genérica Expo Go — si `npm start` + escanear el QR no carga bien en tu teléfono, usa la Opción B (o `expo run:android` para Android) para generar un build nativo.

## 3. Correr los tests

```bash
npm test
```

Corre los tests de dominio (lógica de tamizaje ACSM) con `node --test`, sin necesidad de simulador ni navegador.

## 4. Lint

```bash
npm run lint
```

## Comandos rápidos (resumen)

| Comando | Qué hace |
|---|---|
| `npm install` | Instala dependencias |
| `npm run web` | App en el navegador (`localhost:8081`) |
| `npm run ios` | App en simulador de iOS |
| `npm run android` | App en emulador de Android |
| `npm start` | Solo Metro + QR (Expo Go / dispositivo físico) |
| `npm test` | Tests de dominio (`node --test`) |
| `npm run lint` | Lint del proyecto |

## Problemas comunes

- **La primera compilación es lenta**: normal, Metro está armando el bundle completo (cientos de módulos). Las siguientes cargas son incrementales y mucho más rápidas.
- **`npm run ios` falla o no encuentra un simulador**: corre `xcrun simctl list devices available` para ver qué simuladores tienes instalados; si no hay ninguno, ábrelos desde Xcode → Settings → Platforms, o crea uno desde el propio Simulator.app.
- **Cambios en `app.json` (plugins nativos) no se reflejan**: borra `ios/` (y `android/` si aplica) y vuelve a correr `npm run ios` para que se regenere el proyecto nativo con la config nueva.
