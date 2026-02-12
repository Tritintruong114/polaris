import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, Typography, Spacing } from '../theme';

export interface FocusScoreProps {
  score: number;
  max?: number;
}

export const FocusScore: React.FC<FocusScoreProps> = ({ score, max = 100 }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>ĐIỂM TẬP TRUNG</Text>
      <Text style={styles.value}>
        {score}
        <Text style={styles.max}>/{max}</Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.md,
  },
  label: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
    letterSpacing: 1,
    marginBottom: Spacing.xxs,
  },
  value: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xxl,
    color: colors.text,
  },
  max: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.lg,
    color: colors.textSecondary,
  },
});
