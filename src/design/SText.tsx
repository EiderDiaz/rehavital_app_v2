import { Text, TextProps } from 'react-native';

import { font, SR, type } from '@/design/tokens';

type Variant =
  | 'titleXL'
  | 'title'
  | 'titleSm'
  | 'action'
  | 'bodyLg'
  | 'body'
  | 'bodyBold'
  | 'navLabel'
  | 'data'
  | 'dataXL';

const variants: Record<Variant, { fontSize: number; fontFamily: string; lineHeight?: number }> = {
  titleXL: { fontSize: type.titleXL, fontFamily: font.bold, lineHeight: 50 },
  title: { fontSize: type.title, fontFamily: font.bold, lineHeight: 42 },
  titleSm: { fontSize: type.titleSm, fontFamily: font.bold, lineHeight: 38 },
  action: { fontSize: type.action, fontFamily: font.bold, lineHeight: 28 },
  bodyLg: { fontSize: type.bodyLg, fontFamily: font.regular, lineHeight: 30 },
  body: { fontSize: type.body, fontFamily: font.regular, lineHeight: 28 },
  bodyBold: { fontSize: type.body, fontFamily: font.bold, lineHeight: 28 },
  navLabel: { fontSize: type.navLabel, fontFamily: font.bold, lineHeight: 18 },
  data: { fontSize: type.data, fontFamily: font.bold, lineHeight: 62 },
  dataXL: { fontSize: type.dataXL, fontFamily: font.bold, lineHeight: 82 },
};

export interface STextProps extends TextProps {
  v?: Variant;
  color?: string;
}

export function SText({ v = 'body', color = SR.ink, style, ...rest }: STextProps) {
  return <Text {...rest} style={[variants[v], { color }, style]} />;
}
