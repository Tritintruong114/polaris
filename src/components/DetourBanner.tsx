import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from './Button';
import { colors, Typography, Spacing, Borders } from '../theme';

export interface DetourBannerProps {
  message: string;
  onReview: () => void;
  visible: boolean;
}

export const DetourBanner: React.FC<DetourBannerProps> = ({
  message,
  onReview,
  visible,
}) => {
  if (!visible) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.message}>{message}</Text>
      <Button
        title="Xem lộ trình rẽ"
        onPress={onReview}
        variant="outline"
        size="small"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: Spacing.md,
    padding: Spacing.md,
    backgroundColor: colors.surface,
    borderWidth: Borders.width.thin,
    borderColor: colors.primary,
    borderRadius: Borders.radius.sm,
  },
  message: {
    fontFamily: Typography.fontFamily.body,
    fontSize: Typography.sizes.sm,
    color: colors.text,
    marginBottom: Spacing.sm,
  },
});
