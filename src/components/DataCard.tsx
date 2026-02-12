import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, Typography, Spacing, Borders } from '../theme';

export interface DataCardProps {
  value: string | number;
  label: string;
  unit?: string;
  change?: {
    value: number;
    isPositive: boolean;
  };
  isRealValue?: boolean;
}

export const DataCard: React.FC<DataCardProps> = ({
  value,
  label,
  unit,
  change,
  isRealValue,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.valueRow}>
        <Text style={styles.valueText}>
          {value}
          {unit && <Text style={styles.unit}>{unit}</Text>}
        </Text>
        {change && (
          <Text
            style={[
              styles.change,
              change.isPositive ? styles.changePositive : styles.changeNegative,
            ]}
          >
            {change.isPositive ? '▲' : '▼'} {Math.abs(change.value)}%
          </Text>
        )}
      </View>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        {isRealValue && (
          <Text style={styles.realValueTag}>(Thực)</Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.background,
    borderColor: '#333333', // Viền xám tối để tách biệt nền
    borderWidth: Borders.width.thin,
    padding: Spacing.md,
    borderRadius: Borders.radius.none, // Hard edge cho dữ liệu nghiêm túc
    width: '50%',
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  valueText: {
    fontFamily: Typography.fontFamily.data, // Monospace cho executive feel
    fontSize: Typography.sizes.xxl, // 32px - Rất to
    color: colors.text,
  },
  unit: {
    fontSize: Typography.sizes.base,
    opacity: 0.8,
  },
  change: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.sm,
    marginLeft: Spacing.xs,
  },
  changePositive: {
    color: colors.text,
  },
  changeNegative: {
    color: colors.primary, // Cam Kinetik cho cảnh báo
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xxs,
  },
  label: {
    fontFamily: Typography.fontFamily.data, // Monospace cho consistency
    fontSize: Typography.sizes.xs,
    color: colors.text,
    opacity: 0.6,
  },
  realValueTag: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
    opacity: 0.5,
    marginLeft: Spacing.xxs,
  },
});
