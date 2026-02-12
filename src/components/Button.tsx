import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { colors, Typography, Spacing, Borders, Effects } from '../theme';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'small' | 'medium' | 'large';

export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  style,
  textStyle,
}) => {
  const buttonStyle = [
    styles.base,
    styles[variant],
    styles[`${size}Button`],
    disabled && styles.disabled,
    style,
  ];

  const textStyles = [
    styles.baseText,
    styles[`${variant}Text`],
    styles[`${size}Text`],
    disabled && styles.disabledText,
    textStyle,
  ];

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? colors.text : colors.primary}
          size="small"
        />
      ) : (
        <Text style={textStyles}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: Borders.radius.sm, // Bo nhẹ 4px
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  // Variants
  primary: {
    backgroundColor: colors.primary, // Cam Kinetik
  },
  secondary: {
    backgroundColor: colors.background, // Đen Obsidian
    borderWidth: Borders.width.thin,
    borderColor: colors.text, // White border
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: Borders.width.thin,
    borderColor: colors.primary, // Cam Kinetik border
  },
  ghost: {
    backgroundColor: 'transparent',
    borderWidth: 0,
  },
  // Sizes
  smallButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    minHeight: 36,
  },
  mediumButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    minHeight: 48,
  },
  largeButton: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    minHeight: 56,
  },
  // Text styles
  baseText: {
    fontFamily: Typography.fontFamily.bold, // Space Grotesk Bold
    textAlign: 'center',
    textTransform: 'uppercase', // VIẾT HOA TOÀN BỘ
    letterSpacing: 1, // Giãn chữ nhẹ
  },
  primaryText: {
    color: colors.text, // White text on Cam Kinetik
  },
  secondaryText: {
    color: colors.text, // White text on black
  },
  outlineText: {
    color: colors.primary, // Cam Kinetik text
  },
  ghostText: {
    color: colors.text,
  },
  smallText: {
    fontSize: Typography.sizes.xs, // 12px
  },
  mediumText: {
    fontSize: Typography.sizes.base, // 16px
  },
  largeText: {
    fontSize: Typography.sizes.lg, // 20px
  },
  // States
  disabled: {
    opacity: Effects.opacity.disabled,
  },
  disabledText: {
    opacity: Effects.opacity.dim,
  },
});
