import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, Typography, Spacing } from '../theme';

export interface ProtocolRowProps {
  time: string;
  label: string;
  completed: boolean;
  onToggle?: () => void;
  onLog?: () => void;
  onSnooze?: () => void;
  snoozeCount?: number;
}

export const ProtocolRow: React.FC<ProtocolRowProps> = ({
  time,
  label,
  completed,
  onToggle,
  onLog,
  onSnooze,
  snoozeCount = 0,
}) => {
  const showRerouteWarning = snoozeCount >= 3;

  return (
    <Pressable
      onPress={onToggle}
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
      hitSlop={8}
    >
      <Text style={styles.time}>{time}</Text>
      <Text style={styles.separator}>|</Text>
      <Text
        style={[
          styles.label,
          completed && styles.labelCompleted,
          showRerouteWarning && styles.labelWarning,
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
      <Text style={[styles.status, completed && styles.statusCompleted]}>
        {completed ? '[x]' : '[ ]'}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.tabBarBorder,
  },
  rowPressed: {
    backgroundColor: colors.surface,
  },
  time: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
    width: 56,
  },
  separator: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
    marginRight: Spacing.sm,
  },
  label: {
    flex: 1,
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.base,
    color: colors.text,
  },
  labelCompleted: {
    color: colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  labelWarning: {
    color: colors.primary,
  },
  status: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.sm,
    color: colors.text,
  },
  statusCompleted: {
    color: colors.textSecondary,
  },
});
