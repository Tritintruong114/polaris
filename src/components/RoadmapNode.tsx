import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Pressable } from 'react-native';
import { Lock } from 'lucide-react-native';
import { colors, Typography, Layout, Borders, Effects, Spacing } from '../theme';

export type RoadmapNodeState = 'completed' | 'current' | 'locked';

export interface RoadmapNodeProps {
  label: string;
  sublabel?: string;
  state: RoadmapNodeState;
  isSideQuest?: boolean;
  offset?: 'left' | 'right';
  size?: 'small' | 'medium' | 'large';
  onLongPress?: () => void;
}

export const RoadmapNode: React.FC<RoadmapNodeProps> = ({
  label,
  sublabel,
  state,
  isSideQuest = false,
  offset = 'right',
  size = 'medium',
  onLongPress,
}) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (state !== 'current') return;
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.08,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [state, pulseAnim]);

  const nodeSize = Layout.nodeSize[size];
  const containerStyle = [
    styles.container,
    ...(isSideQuest ? [offset === 'left' ? styles.offsetLeft : styles.offsetRight] : []),
  ];

  const nodeStyle: Record<string, unknown>[] = [
    styles.node,
    { width: nodeSize, height: nodeSize, borderRadius: nodeSize / 2 },
  ];

  if (state === 'completed') {
    nodeStyle.push(styles.completed);
  } else if (state === 'current') {
    nodeStyle.push(styles.current);
  } else {
    nodeStyle.push(styles.locked);
  }

  const Wrapper = state === 'current' && onLongPress ? Pressable : View;
  const wrapperProps =
    state === 'current' && onLongPress
      ? { onLongPress, style: containerStyle }
      : { style: containerStyle };

  return (
    <Wrapper {...wrapperProps}>
      <Animated.View
        style={[
          nodeStyle,
          state === 'current' && { transform: [{ scale: pulseAnim }] },
        ]}
      >
        {state === 'locked' && (
          <Lock size={nodeSize * 0.4} color={colors.textSecondary} strokeWidth={1.5} />
        )}
      </Animated.View>
      <View style={styles.labelContainer}>
        <Text
          style={[
            styles.label,
            state === 'locked' && styles.labelLocked,
          ]}
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {label}
        </Text>
        {sublabel && (
          <Text
            style={styles.sublabel}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {sublabel}
          </Text>
        )}
      </View>
    </Wrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.xs,
    padding: Spacing.sm,
    borderWidth: Borders.width.thin,
    borderColor: colors.primary,
    borderRadius: Borders.radius.md,
  },
  offsetLeft: {
    marginLeft: Spacing.xl,
  },
  offsetRight: {
    marginRight: Spacing.xl,
  },
  node: {
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  completed: {
    backgroundColor: colors.text,
    borderWidth: Borders.width.thin,
    borderColor: colors.text,
  },
  current: {
    backgroundColor: colors.background,
    borderWidth: Borders.width.thick,
    borderColor: colors.primary,
  },
  locked: {
    backgroundColor: colors.surface,
    borderWidth: Borders.width.thin,
    borderColor: colors.textSecondary,
    opacity: Effects.opacity.inactive,
  },
  labelContainer: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'center',
  },
  label: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.sm,
    color: colors.text,
    textAlign: 'center',
  },
  labelLocked: {
    color: colors.textSecondary,
  },
  sublabel: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
    marginTop: Spacing.xxs,
    textAlign: 'center',
  },
});
