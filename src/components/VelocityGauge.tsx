import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, Typography, Spacing, Borders } from '../theme';

export interface VelocityGaugeProps {
  velocity: number;
  forecast: string;
  status: 'on-track' | 'ahead' | 'behind';
}

export const VelocityGauge: React.FC<VelocityGaugeProps> = ({
  velocity,
  forecast,
  status,
}) => {
  const statusText = {
    'on-track': 'ĐÚNG TIẾN ĐỘ',
    'ahead': 'VƯỢT KẾ HOẠCH',
    'behind': 'CHẬM TIẾN ĐỘ',
  }[status];

  const statusColor =
    status === 'behind' ? colors.primary : colors.text;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>VẬN TỐC TOÀN CỤC</Text>
      <View style={styles.valueRow}>
        <Text style={styles.value}>
          {velocity.toFixed(2)}
          <Text style={styles.unit}>x</Text>
        </Text>
        <Text style={[styles.status, { color: statusColor }]}>
          {statusText}
        </Text>
      </View>
      <Text style={styles.forecast}>{forecast}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.md,
    borderBottomWidth: Borders.width.hairline,
    borderBottomColor: colors.tabBarBorder,
  },
  label: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
    letterSpacing: 1,
    marginBottom: Spacing.xxs,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  value: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xxl,
    color: colors.text,
  },
  unit: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.lg,
    color: colors.textSecondary,
  },
  status: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.sm,
    letterSpacing: 0.5,
  },
  forecast: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
    opacity: 0.8,
  },
});
