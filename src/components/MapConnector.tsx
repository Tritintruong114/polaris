import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { colors, Effects } from '../theme';

export type MapConnectorVariant = 'past' | 'active' | 'future';

export interface MapConnectorProps {
  height: number;
  variant: MapConnectorVariant;
  isDetour?: boolean;
  /** Offset from left for side branches (optional) */
  indent?: number;
}

const STROKE_WIDTH = {
  past: Effects.strokes.connector,
  active: Effects.strokes.pathActive,
  future: Effects.strokes.pathFuture,
};

const STROKE_COLOR = {
  past: colors.text,
  active: colors.primary,
  future: colors.textSecondary,
};

export const MapConnector: React.FC<MapConnectorProps> = ({
  height,
  variant,
  isDetour = false,
  indent = 0,
}) => {
  const strokeWidth = STROKE_WIDTH[variant];
  const strokeColor = isDetour ? colors.primary : STROKE_COLOR[variant];
  const strokeDasharray = isDetour || variant === 'future' ? '4 4' : undefined;

  const centerX = 12 + indent;
  const path = `M ${centerX} 1 L ${centerX} ${height}`;

  return (
    <View style={[styles.container, { height }]}>
      <Svg
        width={24 + indent * 2}
        height={height}
        style={styles.svg}
      >
        <Path
          d={path}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeDasharray={strokeDasharray}
          fill="none"
        />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 24,
    marginLeft: 12,
    overflow: 'visible',
  },
  svg: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
});
