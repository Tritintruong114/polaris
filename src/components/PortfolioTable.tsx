import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, Typography, Spacing, Borders } from '../theme';
import { PortfolioRow, PortfolioRowProps } from './PortfolioRow';

export type PortfolioTab = 'finance' | 'career' | 'health';

export interface PortfolioTableProps {
  finance: PortfolioRowProps[];
  career: PortfolioRowProps[];
  health: PortfolioRowProps[];
}

export const PortfolioTable: React.FC<PortfolioTableProps> = ({
  finance,
  career,
  health,
}) => {
  const [activeTab, setActiveTab] = useState<PortfolioTab>('finance');

  const tabs: Array<{ key: PortfolioTab; label: string }> = [
    { key: 'finance', label: 'TÀI CHÍNH' },
    { key: 'career', label: 'SỰ NGHIỆP' },
    { key: 'health', label: 'SỨC KHỎE' },
  ];

  const getActiveData = () => {
    switch (activeTab) {
      case 'finance':
        return finance;
      case 'career':
        return career;
      case 'health':
        return health;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.tabs}>
        {tabs.map((tab) => (
          <Pressable
            key={tab.key}
            onPress={() => setActiveTab(tab.key)}
            style={[
              styles.tab,
              activeTab === tab.key && styles.tabActive,
            ]}
          >
            <Text
              style={[
                styles.tabLabel,
                activeTab === tab.key && styles.tabLabelActive,
              ]}
            >
              {tab.label}
            </Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.table}>
        {getActiveData().map((item, index) => (
          <PortfolioRow
            key={index}
            label={item.label}
            value={item.value}
            change={item.change}
            isRealValue={item.isRealValue}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: Borders.width.thin,
    borderBottomColor: colors.tabBarBorder,
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: colors.text,
  },
  tabLabel: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
    letterSpacing: 0.5,
  },
  tabLabelActive: {
    color: colors.text,
  },
  table: {
    backgroundColor: colors.background,
  },
});
