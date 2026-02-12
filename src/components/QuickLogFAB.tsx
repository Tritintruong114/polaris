import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Plus } from 'lucide-react-native';
import { colors, Spacing, Borders } from '../theme';

export interface QuickLogFABProps {
  onPress: () => void;
}

const SIZE = 48;

export const QuickLogFAB: React.FC<QuickLogFABProps> = ({ onPress }) => {
  return (
    <View style={styles.wrapper} pointerEvents="box-none">
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [styles.fab, pressed && styles.fabPressed]}
        hitSlop={8}
      >
        <Plus size={24} color={colors.text} strokeWidth={1.5} />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 80 + Spacing.sm,
    right: Spacing.md,
    width: SIZE,
    height: SIZE,
  },
  fab: {
    width: SIZE,
    height: SIZE,
    borderRadius: Borders.radius.sm,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabPressed: {
    opacity: 0.9,
  },
});
