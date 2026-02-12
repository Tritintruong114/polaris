import React, { useRef, useEffect } from 'react';
import { View, Text, Pressable, StyleSheet, Animated } from 'react-native';
import * as Haptics from 'expo-haptics';
import { colors, Typography, Spacing, Borders, Effects } from '../theme';

export interface CriticalActionCardProps {
  title: string;
  tickerSymbol?: string; // e.g., "$PRTF.Q3"
  onComplete: () => void;
  completed?: boolean;
  // Performance metrics
  velocityDelta?: number; // +5.2 (positive = ahead, negative = behind)
  delayDelta?: number; // -2.1 (negative = delay)
  // Sparkline data (7 days)
  sparklineData?: number[]; // [0.8, 0.9, 0.85, 0.95, 1.0, 0.9, 0.95]
  // Status
  status?: 'on-track' | 'ahead' | 'behind' | 'urgent' | 'completed';
  // Urgent indicator
  urgent?: boolean;
  // Value (virtual stock price)
  value?: number; // e.g., 1000 EXP or $500 VIRTUAL
  // Completion percentage
  completionPercent?: number; // 0-100
  // Time info
  timeInfo?: string; // "09:45 AM"
  // Volume indicator
  volume?: 'high' | 'medium' | 'low';
}

export const CriticalActionCard: React.FC<CriticalActionCardProps> = ({
  title,
  tickerSymbol,
  onComplete,
  completed = false,
  velocityDelta,
  delayDelta,
  sparklineData,
  status,
  urgent = false,
  value,
  completionPercent,
  timeInfo,
  volume,
}) => {
  const flashOpacity = useRef(new Animated.Value(0)).current;
  const borderGlowOpacity = useRef(new Animated.Value(urgent ? 1 : 0)).current;

  // Animate border glow for urgent tasks
  useEffect(() => {
    if (urgent) {
      const pulseAnimation = Animated.loop(
        Animated.sequence([
          Animated.timing(borderGlowOpacity, {
            toValue: 0.6,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(borderGlowOpacity, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      );
      pulseAnimation.start();
      return () => pulseAnimation.stop();
    }
  }, [urgent, borderGlowOpacity]);

  const handleLongPress = () => {
    if (completed) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    Animated.sequence([
      Animated.timing(flashOpacity, {
        toValue: 1,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.timing(flashOpacity, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
    onComplete();
  };

  // Determine status color and text
  const getStatusInfo = () => {
    if (completed || status === 'completed') {
      return { color: colors.success, text: 'HOÀN THÀNH' };
    }
    if (status === 'ahead' || (velocityDelta !== undefined && velocityDelta > 0)) {
      return { color: colors.success, text: 'VƯỢT TIẾN ĐỘ' };
    }
    if (status === 'behind' || (delayDelta !== undefined && delayDelta < 0)) {
      return { color: colors.danger, text: 'TRỄ HẠN' };
    }
    if (status === 'urgent' || urgent) {
      return { color: colors.urgent, text: 'KHẨN CẤP' };
    }
    if (status === 'on-track') {
      return { color: colors.text, text: 'ĐÚNG TIẾN ĐỘ' };
    }
    return { color: colors.warning, text: 'CHỜ XỬ LÝ' };
  };

  const statusInfo = getStatusInfo();

  // Determine delta display
  const getDeltaDisplay = () => {
    if (velocityDelta !== undefined && velocityDelta !== 0) {
      const isPositive = velocityDelta > 0;
      return {
        symbol: isPositive ? '▲' : '▼',
        value: `${isPositive ? '+' : ''}${velocityDelta.toFixed(1)}%`,
        label: 'Vận tốc',
        color: isPositive ? colors.success : colors.danger,
      };
    }
    if (delayDelta !== undefined && delayDelta !== 0) {
      const isNegative = delayDelta < 0;
      return {
        symbol: isNegative ? '▼' : '▲',
        value: `${delayDelta.toFixed(1)}%`,
        label: 'Trễ',
        color: isNegative ? colors.danger : colors.success,
      };
    }
    return null;
  };


  return (
    <View style={styles.container}>
      <Text style={styles.sectionLabel}>HÀNH ĐỘNG TRỌNG YẾU</Text>
      <View style={[styles.card, completed && styles.cardCompleted, urgent && styles.cardUrgent]}>
        {/* Left border glow for urgent */}
        {urgent && (
          <Animated.View
            style={[
              styles.leftBorderGlow,
              {
                opacity: borderGlowOpacity,
              },
            ]}
            pointerEvents="none"
          />
        )}

        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            styles.flashOverlay,
            { opacity: flashOpacity },
          ]}
          pointerEvents="none"
        />

        {/* Title Row */}
        <Text style={[styles.title, completed && styles.titleCompleted]}>{title}</Text>

        {/* Metadata Row */}
        {(urgent || volume || completionPercent !== undefined) && (
          <View style={styles.metadataRow}>
            {urgent && (
              <Text style={styles.metadataBadge}>High Priority</Text>
            )}
            {volume && (
              <Text style={styles.metadataText}>Vol: {volume.toUpperCase()}</Text>
            )}
            {completionPercent !== undefined && (
              <Text style={styles.metadataText}>{completionPercent}%</Text>
            )}
          </View>
        )}

        {/* Action Button or Status */}
        {!completed ? (
          <Pressable
            onLongPress={handleLongPress}
            delayLongPress={400}
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
            hitSlop={8}
          >
            <Text style={styles.buttonText}>PRESS & HOLD TO COMPLETE</Text>
          </Pressable>
        ) : (
          <Text style={[styles.statusText, { color: statusInfo.color }]}>
            {statusInfo.text}
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Spacing.md,
    position: 'relative',
  },
  sectionLabel: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: Typography.sizes.sm,
    color: colors.primary,
    letterSpacing: 1,
    marginBottom: Spacing.sm,
  },
  card: {
    padding: Spacing.md,
    borderWidth: Borders.width.hairline,
    borderColor: colors.primary,
    backgroundColor: colors.surface,
    position: 'relative',
    overflow: 'hidden',
  },
  cardCompleted: {
    borderColor: colors.textSecondary,
  },
  cardUrgent: {
    borderLeftWidth: Borders.width.thick,
    borderLeftColor: colors.urgent,
  },
  leftBorderGlow: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: colors.urgent,
    ...Effects.shadows.glowOrange,
  },
  flashOverlay: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  title: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.base,
    color: colors.text,
    marginBottom: Spacing.sm,
  },
  titleCompleted: {
    color: colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  metadataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
    flexWrap: 'wrap',
  },
  metadataBadge: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.urgent,
    fontWeight: Typography.weights.medium,
  },
  metadataText: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
  },
  button: {
    paddingVertical: Spacing.xs,
    alignSelf: 'flex-start',
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.primary,
    letterSpacing: 0.5,
  },
  statusText: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
});
