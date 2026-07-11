import Svg, { Circle, Path } from 'react-native-svg';

import { SR } from '@/design/tokens';

// Set geriátrico (§2.3): viewBox 24, stroke 2.2, extremos redondeados.
// Regla del spec: un ícono NUNCA viaja solo — siempre acompañado de etiqueta.

interface Shape {
  d?: string;
  fill?: boolean;
  circle?: [cx: number, cy: number, r: number];
}

const icons = {
  check: [{ d: 'M4.5 12.5 L9.5 17.5 L19.5 6.5' }],
  x: [{ d: 'M6 6 L18 18 M18 6 L6 18' }],
  chevR: [{ d: 'M9 5 L16 12 L9 19' }],
  chevL: [{ d: 'M15 5 L8 12 L15 19' }],
  chevDn: [{ d: 'M5 9 L12 16 L19 9' }],
  back: [{ d: 'M20 12 H4 M10 6 L4 12 L10 18' }],
  plus: [{ d: 'M12 5 V19 M5 12 H19' }],
  speaker: [
    { d: 'M4 9.5 v5 h3.5 L13 19 V5 L7.5 9.5 Z' },
    { d: 'M16.2 8.8 a4.6 4.6 0 0 1 0 6.4 M18.8 6.2 a8.2 8.2 0 0 1 0 11.6' },
  ],
  stop: [{ d: 'M7 7 H17 V17 H7 Z' }],
  mic: [
    { d: 'M12 3 a3.2 3.2 0 0 1 3.2 3.2 v5 a3.2 3.2 0 0 1 -6.4 0 v-5 A3.2 3.2 0 0 1 12 3 Z' },
    { d: 'M5.5 11.5 a6.5 6.5 0 0 0 13 0 M12 18 v3' },
  ],
  phone: [
    {
      d: 'M5 4 h4 l1.5 4.5 -2.5 1.8 a12 12 0 0 0 5.7 5.7 l1.8 -2.5 L20 15 v4 a1.5 1.5 0 0 1 -1.6 1.5 A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4 Z',
    },
  ],
  heart: [
    {
      d: 'M12 20 C6 15.5 3.5 12.5 3.5 9.2 A4.4 4.4 0 0 1 12 7 a4.4 4.4 0 0 1 8.5 2.2 c0 3.3 -2.5 6.3 -8.5 10.8 Z',
    },
  ],
  pulse: [{ d: 'M3 12 h4 l2.5 -6 3.5 12 2.5 -6 H21' }],
  lungs: [
    { d: 'M12 4 v5.5' },
    {
      d: 'M10.8 9.8 v6.4 a3 3 0 0 1 -3 3 C5.6 19.2 4.5 17.4 4.5 15 c0 -2.6 1.1 -4.9 2.9 -5.8 1.3 -0.7 2.7 -0.3 3.4 0.6 Z',
    },
    {
      d: 'M13.2 9.8 v6.4 a3 3 0 0 0 3 3 c2.2 0 3.3 -1.8 3.3 -4.2 0 -2.6 -1.1 -4.9 -2.9 -5.8 -1.3 -0.7 -2.7 -0.3 -3.4 0.6 Z',
    },
  ],
  pill: [
    { d: 'M11 5 L19 13 A4.2 4.2 0 0 1 13 19 L5 11 A4.2 4.2 0 0 1 11 5 Z' },
    { d: 'M14.4 9.6 L9.6 14.4' },
  ],
  walk: [
    { circle: [13.2, 4.2, 1.9] },
    { d: 'M12.8 7.2 L11.2 12.5 M12.9 8.2 L9.4 10.8 M12.9 8.2 L16 10.4' },
    { d: 'M11.2 12.5 L8.2 20.5 M11.2 12.5 l3 3.6 1 4.4' },
  ],
  warn: [{ d: 'M12 4 L21 19.5 H3 Z' }, { d: 'M12 9.5 v4.5 M12 16.8 v0.01' }],
  timer: [{ circle: [12, 13.5, 7] }, { d: 'M12 13.5 V9.5 M10 3.5 h4' }],
  ruler: [
    { d: 'M3.5 16 L16 3.5 l4.5 4.5 L8 20.5 Z' },
    { d: 'M7.2 12.8 l1.8 1.8 M10.2 9.8 l1.8 1.8 M13.2 6.8 l1.8 1.8' },
  ],
  flame: [
    {
      d: 'M12 3.5 c1 2.5 4 4.5 4 8 a4.5 4.5 0 0 1 -9 0 c0 -1.5 0.5 -2.8 1.4 -4 0.4 1 1 1.7 1.9 2.2 -0.2 -2.2 0.5 -4.5 1.7 -6.2 Z',
    },
  ],
  sun: [
    { circle: [12, 12, 4] },
    {
      d: 'M12 2.5 v2.5 M12 19 v2.5 M2.5 12 h2.5 M19 12 h2.5 M5 5 l1.8 1.8 M17.2 17.2 L19 19 M19 5 l-1.8 1.8 M6.8 17.2 L5 19',
    },
  ],
  chart: [{ d: 'M3.5 20.5 h17 M6.5 20 v-5.5 M12 20 v-9 M17.5 20 v-13' }],
  help: [
    { circle: [12, 12, 8.5] },
    { d: 'M9.4 9.2 a2.7 2.7 0 0 1 5.2 1 c0 1.8 -2.6 2 -2.6 3.6 M12 17 v0.01' },
  ],
  user: [{ circle: [12, 8, 3.6] }, { d: 'M5 20.5 a7 7 0 0 1 14 0' }],
  home: [
    { d: 'M3.5 12 L12 4 l8.5 8' },
    { d: 'M5.5 10.5 V19 a1.5 1.5 0 0 0 1.5 1.5 h10 a1.5 1.5 0 0 0 1.5 -1.5 V10.5' },
  ],
  bell: [
    { d: 'M6 16.5 v-5.5 a6 6 0 0 1 12 0 v5.5 l1.8 2.5 H4.2 Z' },
    { d: 'M10.3 21 a1.8 1.8 0 0 0 3.4 0' },
  ],
  send: [{ d: 'M21 3.5 L10.5 13.8 M21 3.5 L14 21 l-3.5 -7.2 L3 10.3 Z' }],
  cal: [
    { d: 'M4.5 5.5 h15 a2 2 0 0 1 2 2 v11 a2 2 0 0 1 -2 2 h-15 a2 2 0 0 1 -2 -2 v-11 a2 2 0 0 1 2 -2 Z' },
    { d: 'M2.5 10.5 h19 M8.5 3 v4 M15.5 3 v4' },
  ],
  clock: [{ circle: [12, 12, 8.5] }, { d: 'M12 7.5 V12.5 l3.5 2' }],
  play: [{ d: 'M9 6.5 l9 5.5 -9 5.5 Z', fill: true }],
  msg: [
    {
      d: 'M4 7 a3 3 0 0 1 3 -3 h10 a3 3 0 0 1 3 3 v6 a3 3 0 0 1 -3 3 H10.5 L6 19.8 V16 a3 3 0 0 1 -2 -3 Z',
    },
  ],
  sparkle: [{ d: 'M12 4 l1.8 4.8 L18.5 10.5 l-4.7 1.7 L12 17 l-1.8 -4.8 L5.5 10.5 l4.7 -1.7 Z' }],
} satisfies Record<string, Shape[]>;

export type IconName = keyof typeof icons;

export interface SIconProps {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export function SIcon({ name, size = 28, color = SR.ink, strokeWidth = 2.2 }: SIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {(icons[name] as Shape[]).map((shape, i) =>
        shape.circle ? (
          <Circle
            key={i}
            cx={shape.circle[0]}
            cy={shape.circle[1]}
            r={shape.circle[2]}
            stroke={color}
            strokeWidth={strokeWidth}
          />
        ) : (
          <Path
            key={i}
            d={shape.d}
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill={shape.fill ? color : 'none'}
          />
        ),
      )}
    </Svg>
  );
}
