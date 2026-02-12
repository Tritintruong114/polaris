import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Canvas, Path, Line, LinearGradient, vec, useFont } from '@shopify/react-native-skia';
import { colors, Typography, Spacing } from '../theme';

export interface DataPoint {
  x: number; // Time index (e.g., month number)
  y: number; // Value (e.g., progress percentage)
}

export interface RealityGapChartProps {
  idealData: DataPoint[];
  actualData: DataPoint[];
  xLabel?: string;
  yLabel?: string;
}

export const RealityGapChart: React.FC<RealityGapChartProps> = ({
  idealData,
  actualData,
  xLabel,
  yLabel,
}) => {
  const chartWidth = Dimensions.get('window').width - Spacing.md * 2;
  const chartHeight = 200;
  const padding = { left: 50, right: 20, top: 20, bottom: 40 };
  const graphWidth = chartWidth - padding.left - padding.right;
  const graphHeight = chartHeight - padding.top - padding.bottom;

  // Calculate domain
  const allYValues = [...idealData.map(d => d.y), ...actualData.map(d => d.y)];
  const minY = Math.min(...allYValues, 0);
  const maxY = Math.max(...allYValues, 100);
  const yRange = maxY - minY;

  const minX = Math.min(...idealData.map(d => d.x), ...actualData.map(d => d.x));
  const maxX = Math.max(...idealData.map(d => d.x), ...actualData.map(d => d.x));
  const xRange = maxX - minX;

  // Convert data point to screen coordinates
  const toScreenX = (x: number) => {
    return padding.left + ((x - minX) / xRange) * graphWidth;
  };

  const toScreenY = (y: number) => {
    return padding.top + graphHeight - ((y - minY) / yRange) * graphHeight;
  };

  // Build paths
  const buildPath = (data: DataPoint[]) => {
    if (data.length === 0) return '';
    const path = `M ${toScreenX(data[0].x)} ${toScreenY(data[0].y)}`;
    return data.slice(1).reduce((acc, point) => {
      return `${acc} L ${toScreenX(point.x)} ${toScreenY(point.y)}`;
    }, path);
  };

  const idealPath = buildPath(idealData);
  const actualPath = buildPath(actualData);

  // Build gap area path (for deficit fill)
  const buildGapPath = () => {
    if (idealData.length === 0 || actualData.length === 0) return '';
    
    const gapPoints: Array<{ x: number; y: number }> = [];
    
    // Start from first ideal point
    idealData.forEach((ideal, i) => {
      const actual = actualData[i];
      if (actual && actual.y < ideal.y) {
        gapPoints.push({ x: ideal.x, y: actual.y });
      }
    });
    
    // Go back along ideal line
    idealData.slice().reverse().forEach((ideal, i) => {
      const actual = actualData[idealData.length - 1 - i];
      if (actual && actual.y < ideal.y) {
        gapPoints.push({ x: ideal.x, y: ideal.y });
      }
    });

    if (gapPoints.length === 0) return '';
    
    const path = `M ${toScreenX(gapPoints[0].x)} ${toScreenY(gapPoints[0].y)}`;
    return gapPoints.slice(1).reduce((acc, point) => {
      return `${acc} L ${toScreenX(point.x)} ${toScreenY(point.y)}`;
    }, path) + ' Z';
  };

  const gapPath = buildGapPath();
  const hasGap = gapPath !== '';

  // Grid lines
  const gridLines = [];
  for (let i = 0; i <= 4; i++) {
    const y = minY + (yRange / 4) * i;
    const screenY = toScreenY(y);
    gridLines.push(
      <Line
        key={`grid-y-${i}`}
        p1={vec(padding.left, screenY)}
        p2={vec(chartWidth - padding.right, screenY)}
        color={colors.tabBarBorder}
        strokeWidth={0.5}
      />
    );
  }

  // Y-axis labels
  const yLabels = [];
  for (let i = 0; i <= 4; i++) {
    const y = minY + (yRange / 4) * i;
    const screenY = toScreenY(y);
    yLabels.push(
      <Text
        key={`label-y-${i}`}
        style={[
          styles.gridLabel,
          {
            position: 'absolute',
            left: padding.left - 45,
            top: screenY - 6,
          },
        ]}
      >
        {Math.round(y)}
      </Text>
    );
  }

  return (
    <View style={styles.container}>
      {xLabel && <Text style={styles.xLabel}>{xLabel}</Text>}
      <View style={styles.chartContainer}>
        <Canvas style={{ width: chartWidth, height: chartHeight }}>
          {/* Grid lines */}
          {gridLines}

          {/* Y-axis */}
          <Line
            p1={vec(padding.left, padding.top)}
            p2={vec(padding.left, chartHeight - padding.bottom)}
            color={colors.tabBarBorder}
            strokeWidth={1}
          />

          {/* X-axis */}
          <Line
            p1={vec(padding.left, chartHeight - padding.bottom)}
            p2={vec(chartWidth - padding.right, chartHeight - padding.bottom)}
            color={colors.tabBarBorder}
            strokeWidth={1}
          />

          {/* Gap fill area (deficit) */}
          {hasGap && (
            <Path path={gapPath}>
              <LinearGradient
                start={vec(padding.left, padding.top)}
                end={vec(padding.left, chartHeight - padding.bottom)}
                colors={[colors.primary + '33', colors.primary + '1A']}
              />
            </Path>
          )}

          {/* Ideal trajectory (dashed grey) */}
          <Path
            path={idealPath}
            color={colors.textSecondary}
            style="stroke"
            strokeWidth={1}
          />

          {/* Actual trajectory (solid orange) */}
          <Path
            path={actualPath}
            color={colors.primary}
            style="stroke"
            strokeWidth={2}
          />
        </Canvas>
        {yLabels}
      </View>
      {yLabel && <Text style={styles.yLabel}>{yLabel}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    backgroundColor: colors.background,
  },
  chartContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  xLabel: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  yLabel: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: Spacing.xs,
  },
  gridLabel: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
  },
});
