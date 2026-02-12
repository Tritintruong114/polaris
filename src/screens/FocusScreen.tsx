import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Alert,
} from 'react-native';
import {
  HUDHeader,
  FocusScore,
  CriticalActionCard,
  ProtocolRow,
  Ticker,
  QuickLogFAB,
} from '../components';
import { colors, Typography, Spacing } from '../theme';

/**
 * Tiêu điểm (Focus) - Tactical Dashboard
 * Tunnel Vision: HUD, Focus Score, Critical Path, Executive Protocol, Ticker, Quick Log FAB
 */

interface ProtocolItem {
  id: string;
  time: string;
  label: string;
  completed: boolean;
  snoozeCount: number;
}

const MOCK_PROTOCOL: ProtocolItem[] = [
  { id: '1', time: '06:00', label: 'Phòng gym: Ngày chân', completed: false, snoozeCount: 0 },
  { id: '2', time: '09:00', label: 'Họp standup team', completed: true, snoozeCount: 0 },
  { id: '3', time: '20:00', label: 'Đọc sách 30 phút', completed: false, snoozeCount: 0 },
];

const MOCK_TICKER = [
  {
    symbol: 'BTC',
    value: '$42,350',
    delta: 2.5,
    sparklineData: [0.95, 0.97, 0.96, 0.98, 0.99, 1.0, 1.025],
  },
  {
    symbol: 'ETH',
    value: '$2,450',
    delta: 1.8,
    sparklineData: [0.96, 0.97, 0.98, 0.97, 0.99, 1.0, 1.018],
  },
  {
    symbol: 'BNB',
    value: '$315',
    delta: -0.5,
    sparklineData: [1.0, 0.99, 0.98, 0.99, 0.98, 0.99, 0.995],
  },
  {
    symbol: 'SJC',
    value: '75.2M',
    delta: 0.5,
    sparklineData: [0.95, 0.98, 0.97, 0.99, 1.0, 0.99, 1.005],
  },
  {
    symbol: 'VN30',
    value: '1250',
    delta: -0.2,
    sparklineData: [1.0, 0.98, 0.99, 0.97, 0.98, 0.99, 0.998],
  },
  {
    symbol: 'USD',
    value: '24,500',
    delta: -1.2,
    sparklineData: [1.0, 0.99, 0.98, 0.97, 0.96, 0.97, 0.988],
  },
  {
    symbol: '$PRTF.Q3',
    value: '100%',
    delta: 4.2,
    sparklineData: [0.8, 0.9, 0.85, 0.95, 1.0, 0.9, 1.0],
    label: 'Rà soát danh mục',
  },
  {
    symbol: 'INFL',
    value: '4.2%',
    sparklineData: [0.9, 0.92, 0.94, 0.93, 0.95, 0.94, 0.95],
    label: 'Lạm phát dự kiến',
  },
];

export const FocusScreen: React.FC = () => {
  const [criticalCompleted, setCriticalCompleted] = useState(false);
  const [protocol, setProtocol] = useState(MOCK_PROTOCOL);

  const handleToggleProtocol = (id: string) => {
    setProtocol((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, completed: !p.completed } : p
      )
    );
  };

  const handleQuickLog = () => {
    Alert.alert('Ghi nhanh', 'VD: Đã tiêu 500k đi ăn cưới', [
      { text: 'Đóng', style: 'cancel' },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <HUDHeader
          date="24 TH10"
          location="HÀ NỘI"
          weather="28°C"
          aqi={150}
          aqiMessage="KÉM"
        />
        <FocusScore score={85} max={100} />
        <CriticalActionCard
          title="Rà soát chiến lược danh mục Q3"
          tickerSymbol="$PRTF.Q3"
          onComplete={() => setCriticalCompleted(true)}
          completed={criticalCompleted}
          velocityDelta={4.2}
          sparklineData={[0.8, 0.9, 0.85, 0.95, 1.0, 0.9, 0.95]}
          status={criticalCompleted ? 'completed' : 'ahead'}
          urgent={false}
          completionPercent={criticalCompleted ? 100 : 85}
          timeInfo="09:45 AM"
          volume="high"
        />
        <View style={styles.protocolSection}>
          <Text style={styles.protocolLabel}>QUY TRÌNH (HÔM NAY)</Text>
          {protocol.map((item) => (
            <ProtocolRow
              key={item.id}
              time={item.time}
              label={item.label}
              completed={item.completed}
              onToggle={() => handleToggleProtocol(item.id)}
              snoozeCount={item.snoozeCount}
            />
          ))}
        </View>
      </ScrollView>

      <Ticker items={MOCK_TICKER} />
      <QuickLogFAB onPress={handleQuickLog} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing.lg,
  },
  protocolSection: {
    paddingTop: Spacing.md,
  },
  protocolLabel: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: Typography.sizes.sm,
    color: colors.textSecondary,
    letterSpacing: 1,
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
  },
});
