import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Button } from '../components';
import { colors, Typography, Spacing } from '../theme';

/**
 * Polaris Command Center - Trung tâm lệnh
 * Nhập liệu nhanh, Tái định tuyến (Reroute). Quyền lực ngầm.
 */
export const CommandScreen: React.FC = () => {
  const [input, setInput] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <View style={styles.header}>
          <Text style={styles.title}>TRUNG TÂM LỆNH</Text>
          <Text style={styles.subtitle}>Nhập liệu nhanh — Tái định tuyến</Text>
        </View>

        <View style={styles.content}>
          <View style={styles.inputCard}>
            <Text style={styles.placeholderText}>
              Mô tả mục tiêu hoặc yêu cầu tái định tuyến
            </Text>
          </View>

          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="VD: Chạy 21km trong 3 tháng..."
              placeholderTextColor={colors.textSecondary}
              value={input}
              onChangeText={setInput}
              multiline
              maxLength={500}
            />
            <Button
              title="Gửi"
              onPress={() => {}}
              variant="primary"
              size="small"
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    padding: Spacing.md,
    paddingBottom: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.tabBarBorder,
  },
  title: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: Typography.sizes.xl,
    color: colors.text,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontFamily: Typography.fontFamily.body,
    fontSize: Typography.sizes.sm,
    color: colors.textSecondary,
    marginTop: Spacing.xs,
  },
  content: {
    flex: 1,
    padding: Spacing.md,
    justifyContent: 'space-between',
  },
  inputCard: {
    flex: 1,
    padding: Spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.tabBarBorder,
    marginBottom: Spacing.lg,
  },
  placeholderText: {
    fontFamily: Typography.fontFamily.body,
    fontSize: Typography.sizes.sm,
    color: colors.textSecondary,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: Spacing.sm,
  },
  input: {
    flex: 1,
    minHeight: 44,
    maxHeight: 100,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.tabBarBorder,
    fontFamily: Typography.fontFamily.body,
    fontSize: Typography.sizes.base,
    color: colors.text,
  },
});
