import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { colors, Typography, Spacing } from '../theme';

/**
 * Hồ sơ (Profile) - Danh tính & Tài sản số
 * Life Logs, Cài đặt hệ thống.
 */
export const ProfileScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>HỒ SƠ</Text>
        <Text style={styles.subtitle}>Nhật ký — Cài đặt</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionLabel}>Nhật ký cuộc đời</Text>
        <View style={styles.card}>
          <Text style={styles.cardText}>Nhật ký cuộc đời — Kho lưu trữ dữ liệu</Text>
        </View>

        <Text style={styles.sectionLabel}>Hệ thống</Text>
        <View style={styles.card}>
          <Text style={styles.cardText}>Đồng bộ Cloud & Cấu hình</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: Spacing.md,
    paddingBottom: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.tabBarBorder,
  },
  title: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: Typography.sizes.xl,
    color: colors.text,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontFamily: Typography.fontFamily.body,
    fontSize: Typography.sizes.sm,
    color: colors.textSecondary,
    marginTop: Spacing.xs,
  },
  content: {
    flex: 1,
    padding: Spacing.md,
  },
  sectionLabel: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: Typography.sizes.sm,
    color: colors.textSecondary,
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  card: {
    padding: Spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.tabBarBorder,
  },
  cardText: {
    fontFamily: Typography.fontFamily.body,
    fontSize: Typography.sizes.base,
    color: colors.text,
  },
});
