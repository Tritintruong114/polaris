import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, Typography, Layout, Borders, Effects } from '../theme';

export interface GoalNodeProps {
  label: string;
  size?: 'small' | 'medium' | 'large';
  active?: boolean;
}

export const GoalNode: React.FC<GoalNodeProps> = ({
  label,
  size = 'medium',
  active = true,
}) => {
  const nodeSize = Layout.nodeSize[size];
  const nodeStyle = [
    styles.node,
    {
      width: nodeSize,
      height: nodeSize,
      borderRadius: Borders.radius.full,
      borderWidth: Borders.width.thick,
      borderColor: active ? colors.primary : '#333333',
      opacity: active ? 1 : Effects.opacity.inactive,
    },
    active && Effects.shadows.glowOrange,
  ];

  return (
    <View style={nodeStyle}>
      <Text
        style={[
          styles.nodeText,
          {
            fontSize: size === 'large' ? Typography.sizes.xs : Typography.sizes.xs - 2,
          },
        ]}
      >
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  node: {
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nodeText: {
    fontFamily: Typography.fontFamily.medium, // Space Grotesk Medium
    color: colors.text,
  },
});
