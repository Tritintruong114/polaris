import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, Typography, Spacing, Borders } from '../theme';

export interface PortfolioRowProps {
  label: string;
  value: string;
  change?: {
    value: number;
    isPositive: boolean;
  };
  isRealValue?: boolean;
}

export const PortfolioRow: React.FC<PortfolioRowProps> = ({
  label,
  value,
  change,
  isRealValue,
}) => {
  return (
    <View style={styles.row}>
      <Text style={styles.label} numberOfLines={1}>
        {label}
      </Text>
      <View style={styles.valueSection}>
        <Text style={styles.value}>{value}</Text>
        {change && (
          <Text
            style={[
              styles.change,
              change.isPositive ? styles.changePositive : styles.changeNegative,
            ]}
          >
            {change.isPositive ? '▲' : '▼'} {Math.abs(change.value)}%
            {isRealValue && ' (Thực)'}
          </Text>
        )}
        {!change && isRealValue && (
          <Text style={styles.realTag}>(Thực)</Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderBottomWidth: Borders.width.hairline,
    borderBottomColor: colors.tabBarBorder,
  },
  label: {
    flex: 1,
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.base,
    color: colors.text,
    marginRight: Spacing.md,
  },
  valueSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  value: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.base,
    color: colors.text,
    textAlign: 'right',
    minWidth: 80,
  },
  change: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    textAlign: 'right',
    minWidth: 60,
  },
  changePositive: {
    color: colors.text,
  },
  changeNegative: {
    color: colors.primary, // Cam Kinetik cho cảnh báo
  },
  realTag: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
    opacity: 0.5,
  },
});
