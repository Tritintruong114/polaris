import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { colors, Typography, Spacing, Borders } from '../theme';

export type AuditLogType = 'audit' | 'market' | 'warning';

export interface AuditLogEntry {
  type: AuditLogType;
  message: string;
  timestamp?: Date;
}

export interface AuditLogProps {
  logs: AuditLogEntry[];
}

export const AuditLog: React.FC<AuditLogProps> = ({ logs }) => {
  const formatTimestamp = (date?: Date) => {
    if (!date) return '';
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  const getTypePrefix = (type: AuditLogType) => {
    switch (type) {
      case 'audit':
        return '[KIỂM TOÁN]';
      case 'market':
        return '[THỊ TRƯỜNG]';
      case 'warning':
        return '[CẢNH BÁO]';
    }
  };

  const getTypeColor = (type: AuditLogType) => {
    switch (type) {
      case 'audit':
        return colors.textSecondary;
      case 'market':
        return colors.textSecondary;
      case 'warning':
        return colors.primary; // Cam Kinetik cho cảnh báo
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>NHẬT KÝ KIỂM TOÁN AI</Text>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {logs.map((log, index) => (
          <View key={index} style={styles.logEntry}>
            {log.timestamp && (
              <Text style={styles.timestamp}>{formatTimestamp(log.timestamp)}</Text>
            )}
            <Text
              style={[
                styles.typePrefix,
                { color: getTypeColor(log.type) },
              ]}
            >
              {getTypePrefix(log.type)}
            </Text>
            <Text style={styles.message}>{log.message}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderTopWidth: Borders.width.hairline,
    borderTopColor: colors.tabBarBorder,
    backgroundColor: colors.background,
    maxHeight: 200,
  },
  header: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
    letterSpacing: 1,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xs,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.md,
  },
  logEntry: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: Spacing.xxs,
    opacity: 0.7, // Terminal aesthetic với opacity thấp
  },
  timestamp: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
    opacity: 0.5,
    marginRight: Spacing.xs,
    minWidth: 50,
  },
  typePrefix: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    marginRight: Spacing.xs,
  },
  message: {
    flex: 1,
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
  },
});
