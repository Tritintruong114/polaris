import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Canvas, Path } from '@shopify/react-native-skia';
import { colors } from '../theme';

export interface SparklineProps {
  data: number[]; // Array of values (typically 7 days)
  width?: number;
  height?: number;
  color?: string; // Default: green for positive trend, red for negative
}

/**
 * Sparkline - Mini line chart without axes
 * Shows performance trend over time (typically 7 days)
 */
export const Sparkline: React.FC<SparklineProps> = ({
  data,
  width = 60,
  height = 20,
  color,
}) => {
  if (!data || data.length === 0) {
    return <View style={{ width, height }} />;
  }

  // Normalize data to fit within chart bounds
  const minValue = Math.min(...data);
  const maxValue = Math.max(...data);
  const range = maxValue - minValue || 1; // Avoid division by zero

  // Padding for the line
  const padding = 2;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  // Build path
  const points = data.map((value, index) => {
    const x = padding + (index / (data.length - 1 || 1)) * chartWidth;
    const normalizedY = (value - minValue) / range;
    const y = padding + chartHeight - normalizedY * chartHeight;
    return { x, y };
  });

  // Create path string
  let pathString = '';
  if (points.length > 0) {
    pathString = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      pathString += ` L ${points[i].x} ${points[i].y}`;
    }
  }

  // Determine color based on trend if not provided
  let lineColor = color;
  if (!lineColor) {
    const firstValue = data[0];
    const lastValue = data[data.length - 1];
    const trend = lastValue - firstValue;
    lineColor = trend >= 0 ? colors.success : colors.danger;
  }

  return (
    <View style={[styles.container, { width, height }]}>
      <Canvas style={{ width, height }}>
        {pathString && (
          <Path
            path={pathString}
            color={lineColor}
            style="stroke"
            strokeWidth={1.5}
          />
        )}
      </Canvas>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
});
