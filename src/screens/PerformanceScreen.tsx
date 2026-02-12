import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  VelocityGauge,
  RealityGapChart,
  BurnoutGauge,
  PortfolioTable,
  AuditLog,
} from '../components';
import { colors, Typography, Spacing, Borders } from '../theme';
import type { DataPoint, AuditLogEntry } from '../components';

/**
 * Hiệu suất (Performance) - Life Audit Dashboard
 * Executive/Professional style: Data-driven, transparent, reality check
 * "The Black Box" - No comfort, just facts
 */

// Mock data for demonstration
const MOCK_IDEAL_DATA: DataPoint[] = [
  { x: 1, y: 10 },
  { x: 2, y: 25 },
  { x: 3, y: 40 },
  { x: 4, y: 55 },
  { x: 5, y: 70 },
  { x: 6, y: 85 },
  { x: 7, y: 100 },
];

const MOCK_ACTUAL_DATA: DataPoint[] = [
  { x: 1, y: 8 },
  { x: 2, y: 20 },
  { x: 3, y: 35 },
  { x: 4, y: 48 },
  { x: 5, y: 60 },
  { x: 6, y: 72 },
  { x: 7, y: 85 },
];

const MOCK_AUDIT_LOGS: AuditLogEntry[] = [
  {
    type: 'audit',
    message: "Phát hiện điểm chững trong 'Tốc độ chạy'. Đề xuất đổi chiến lược.",
    timestamp: new Date(2026, 1, 12, 14, 30),
  },
  {
    type: 'market',
    message: "Lạm phát tăng lên 4.5%. Đã điều chỉnh 'Mục tiêu nghỉ hưu' +200M VND.",
    timestamp: new Date(2026, 1, 12, 10, 15),
  },
  {
    type: 'warning',
    message: 'ACWR đang tiến gần ngưỡng quá tải. Cân nhắc giảm khối lượng.',
    timestamp: new Date(2026, 1, 11, 18, 45),
  },
];

export const PerformanceScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header: Global Velocity */}
        <VelocityGauge
          velocity={0.92}
          forecast="Với tốc độ này, Dự kiến: Tháng 12/2026 (Chậm 2 tháng)"
          status="behind"
        />

        {/* Chart Section: The Reality Gap */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>KHOẢNG CÁCH THỰC TẾ</Text>
          <RealityGapChart
            idealData={MOCK_IDEAL_DATA}
            actualData={MOCK_ACTUAL_DATA}
            xLabel="Thời gian (Tháng)"
            yLabel="Tiến độ (%)"
          />
        </View>

        {/* Risk Monitor: Burnout & ACWR */}
        <View style={styles.section}>
          <BurnoutGauge
            acwr={1.15}
            recommendation="Rủi ro cao. Khuyến nghị: Giảm khối lượng 20% tuần tới."
          />
        </View>

        {/* Portfolio Allocation */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>PHÂN BỔ DANH MỤC</Text>
          <PortfolioTable
            finance={[
              {
                label: 'TÀI SẢN RÒNG',
                value: '1.2B VND',
                change: { value: 5, isPositive: true },
              },
              {
                label: 'TIẾT KIỆM',
                value: '500M VND',
                change: { value: 2, isPositive: false },
                isRealValue: true,
              },
              {
                label: 'VÀNG SJC',
                value: '75.2M',
                change: { value: 0.5, isPositive: true },
              },
            ]}
            career={[
              {
                label: 'KỸ NĂNG CODE',
                value: 'Cấp 4',
                change: { value: 12, isPositive: true },
              },
              {
                label: 'MẠNG LƯỚI',
                value: '45 liên hệ',
                change: undefined,
              },
              {
                label: 'LÃNH ĐẠO',
                value: 'Cấp 2',
                change: { value: 5, isPositive: true },
              },
            ]}
            health={[
              {
                label: 'VO2 MAX',
                value: '48',
                change: { value: 1, isPositive: false },
              },
              {
                label: 'NHỊP TIM NGHỈ',
                value: '58 bpm',
                change: { value: 2, isPositive: true },
              },
              {
                label: 'MỠ CƠ THỂ',
                value: '15%',
                change: { value: 0.5, isPositive: false },
              },
            ]}
          />
        </View>

        {/* AI Audit Log */}
        <View style={styles.section}>
          <AuditLog logs={MOCK_AUDIT_LOGS} />
        </View>
      </ScrollView>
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
    paddingBottom: Spacing.xxl,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionLabel: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
    letterSpacing: 1,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
    textTransform: 'uppercase',
  },
});
