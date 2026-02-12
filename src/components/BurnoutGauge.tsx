import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { colors, Typography, Spacing, Borders } from '../theme';

export interface BurnoutGaugeProps {
  acwr: number; // Acute:Chronic Workload Ratio (typically 0.8-1.3 is optimal)
  recommendation?: string;
}

export const BurnoutGauge: React.FC<BurnoutGaugeProps> = ({
  acwr,
  recommendation,
}) => {
  const blinkAnim = useRef(new Animated.Value(1)).current;

  // Determine zone and color
  const getZone = () => {
    if (acwr < 0.8) return 'undertraining';
    if (acwr > 1.3) return 'overload';
    return 'optimal';
  };

  const zone = getZone();
  const isOverload = zone === 'overload';

  // Blinking animation for overload zone
  useEffect(() => {
    if (isOverload) {
      const blink = Animated.loop(
        Animated.sequence([
          Animated.timing(blinkAnim, {
            toValue: 0.3,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(blinkAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
        ])
      );
      blink.start();
      return () => blink.stop();
    }
  }, [isOverload, blinkAnim]);

  const getZoneLabel = () => {
    switch (zone) {
      case 'undertraining':
        return 'THIẾU TẢI';
      case 'optimal':
        return 'VÙNG TỐI ƯU';
      case 'overload':
        return 'QUÁ TẢI / RỦI RO KIỆT SỨC';
    }
  };

  const getZoneColor = () => {
    switch (zone) {
      case 'undertraining':
        return colors.textSecondary;
      case 'optimal':
        return colors.text;
      case 'overload':
        return colors.primary; // Cam Kinetik
    }
  };

  const gaugeWidth = 300;
  const gaugeHeight = 8;
  const optimalStart = 0.8;
  const optimalEnd = 1.3;
  const maxValue = 2.0; // Max ACWR value for scale

  // Calculate positions
  const currentPosition = (acwr / maxValue) * gaugeWidth;
  const optimalStartPos = (optimalStart / maxValue) * gaugeWidth;
  const optimalEndPos = (optimalEnd / maxValue) * gaugeWidth;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>GIÁM SÁT RỦI RO</Text>
        <Text style={[styles.zoneLabel, { color: getZoneColor() }]}>
          {getZoneLabel()}
        </Text>
      </View>

      <View style={styles.gaugeContainer}>
        {/* Gauge background */}
        <View style={styles.gaugeBackground}>
          {/* Undertraining zone */}
          <View
            style={[
              styles.zone,
              styles.undertrainingZone,
              { width: optimalStartPos },
            ]}
          />
          {/* Optimal zone */}
          <View
            style={[
              styles.zone,
              styles.optimalZone,
              {
                left: optimalStartPos,
                width: optimalEndPos - optimalStartPos,
              },
            ]}
          />
          {/* Overload zone */}
          <View
            style={[
              styles.zone,
              styles.overloadZone,
              {
                left: optimalEndPos,
                width: gaugeWidth - optimalEndPos,
              },
            ]}
          />
        </View>

        {/* Current value indicator */}
        <Animated.View
          style={[
            styles.indicator,
            {
              left: currentPosition - 4,
              opacity: isOverload ? blinkAnim : 1,
            },
          ]}
        >
          <View
            style={[
              styles.indicatorDot,
              { backgroundColor: getZoneColor() },
            ]}
          />
        </Animated.View>
      </View>

      <View style={styles.valueRow}>
        <Text style={styles.value}>
          ACWR: <Text style={styles.acwrValue}>{acwr.toFixed(2)}</Text>
        </Text>
        <View style={styles.scale}>
          <Text style={styles.scaleLabel}>0.0</Text>
          <Text style={styles.scaleLabel}>1.0</Text>
          <Text style={styles.scaleLabel}>2.0</Text>
        </View>
      </View>

      {recommendation && (
        <Text style={styles.recommendation}>{recommendation}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Spacing.md,
    backgroundColor: colors.background,
    borderBottomWidth: Borders.width.hairline,
    borderBottomColor: colors.tabBarBorder,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  label: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
    letterSpacing: 1,
  },
  zoneLabel: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    letterSpacing: 0.5,
  },
  gaugeContainer: {
    height: 8,
    marginBottom: Spacing.sm,
    position: 'relative',
  },
  gaugeBackground: {
    width: 300,
    height: 8,
    position: 'relative',
    borderRadius: 4,
    overflow: 'hidden',
  },
  zone: {
    position: 'absolute',
    height: '100%',
    top: 0,
  },
  undertrainingZone: {
    backgroundColor: colors.textSecondary,
    opacity: 0.3,
  },
  optimalZone: {
    backgroundColor: colors.text,
    opacity: 0.5,
  },
  overloadZone: {
    backgroundColor: colors.primary,
    opacity: 0.6,
  },
  indicator: {
    position: 'absolute',
    top: -2,
    width: 12,
    height: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  indicatorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  valueRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  value: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.sm,
    color: colors.text,
  },
  acwrValue: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.base,
    color: colors.text,
  },
  scale: {
    flexDirection: 'row',
    gap: Spacing.md * 2,
  },
  scaleLabel: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
    opacity: 0.5,
  },
  recommendation: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
    marginTop: Spacing.xs,
    fontStyle: 'italic',
  },
});
