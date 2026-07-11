// Tokens del tema geriátrico "Rehavital Cerca" (specs_geriatrico.md §2).
// Regla: contraste >=4.5:1 en cuerpo, sin rojo como texto corrido.

export const SR = {
  bg: '#f4efe6',
  card: '#ffffff',
  ink: '#141310',
  inkSoft: '#403a31',
  green: '#2c5233',
  greenSoft: '#e2eadf',
  amber: '#9a5b13',
  amberSoft: '#f5e7d4',
  alert: '#8f2f22', // reservado: solo botón de emergencia con ícono + etiqueta
  care: '#2f4858',
  careSoft: '#dde6ec',
  hairline: 'rgba(20,19,16,0.12)',
  onDark: '#ffffff',
} as const;

export const font = {
  regular: 'AtkinsonHyperlegible_400Regular',
  italic: 'AtkinsonHyperlegible_400Regular_Italic',
  bold: 'AtkinsonHyperlegible_700Bold',
} as const;

// Escala senior: cuerpo nunca <20px. Única excepción: etiqueta de nav (15px).
export const type = {
  titleXL: 44,
  title: 36,
  titleSm: 32,
  action: 22,
  bodyLg: 22,
  body: 20,
  navLabel: 15,
  data: 56,
  dataXL: 76,
} as const;

export const radius = {
  card: 24,
  control: 20,
  pill: 999,
} as const;

// Objetivos táctiles: nunca por debajo de 64px.
export const target = {
  min: 64,
  button: 68,
} as const;
