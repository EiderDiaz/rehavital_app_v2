import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IconName, SIcon } from '@/design/SIcon';
import { SText } from '@/design/SText';
import { SR, target } from '@/design/tokens';

// Barra inferior de 3 pestañas (§2.3): ícono 30px + etiqueta 15px, siempre visibles.

export interface SNavItem {
  key: string;
  label: string;
  icon: IconName;
}

export interface SBottomNavProps {
  items: SNavItem[];
  activeKey: string;
  onSelect: (key: string) => void;
}

export function SBottomNav({ items, activeKey, onSelect }: SBottomNavProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      {items.map((item) => {
        const active = item.key === activeKey;
        const color = active ? SR.green : SR.inkSoft;
        return (
          <Pressable
            key={item.key}
            onPress={() => onSelect(item.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            accessibilityLabel={item.label}
            style={styles.item}
          >
            <View style={[styles.itemInner, active && styles.itemActive]}>
              <SIcon name={item.icon} size={30} color={color} />
              <SText v="navLabel" color={color} numberOfLines={1}>
                {item.label}
              </SText>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: SR.card,
    borderTopWidth: 1,
    borderTopColor: SR.hairline,
    paddingTop: 10,
    paddingHorizontal: 8,
  },
  item: {
    flex: 1,
    minHeight: target.min,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemInner: {
    alignItems: 'center',
    gap: 4,
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  itemActive: {
    backgroundColor: SR.greenSoft,
  },
});
