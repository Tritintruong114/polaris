import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Alert,
} from 'react-native';
import { Button, GoalNode, DataCard } from '../components';
import { colors, Typography, Spacing, Borders } from '../theme';

export const Home: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const handlePrimaryPress = () => {
    Alert.alert('Nút chính', 'Cam Kinetik - Tạo cảm giác phần thưởng dopamine!');
  };

  const handleSecondaryPress = () => {
    Alert.alert('Nút phụ', 'Đen Obsidian - Tập trung vào mục tiêu');
  };

  const handleOutlinePress = () => {
    Alert.alert('Nút viền', 'Viền Cam Kinetik - Hành động phụ');
  };

  const handleLoadingPress = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Hoàn thành', 'Mục tiêu đã được hoàn thành!');
    }, 2000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Polaris</Text>
          <Text style={styles.subtitle}>Demo Hệ thống Thiết kế</Text>
        </View>

        {/* Button Variants Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Biến thể nút</Text>
          
          <View style={styles.buttonGroup}>
            <Text style={styles.label}>Chính (Cam Kinetik)</Text>
            <Button
              title="Hoàn thành mục tiêu"
              onPress={handlePrimaryPress}
              variant="primary"
            />
          </View>

          <View style={styles.buttonGroup}>
            <Text style={styles.label}>Phụ (Đen Obsidian)</Text>
            <Button
              title="Hành động phụ"
              onPress={handleSecondaryPress}
              variant="secondary"
            />
          </View>

          <View style={styles.buttonGroup}>
            <Text style={styles.label}>Viền</Text>
            <Button
              title="Xem thêm"
              onPress={handleOutlinePress}
              variant="outline"
            />
          </View>
        </View>

        {/* Button Sizes Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Kích thước nút</Text>
          
          <View style={styles.buttonGroup}>
            <Button
              title="Nút nhỏ"
              onPress={handlePrimaryPress}
              variant="primary"
              size="small"
            />
          </View>

          <View style={styles.buttonGroup}>
            <Button
              title="Nút vừa (Mặc định)"
              onPress={handlePrimaryPress}
              variant="primary"
              size="medium"
            />
          </View>

          <View style={styles.buttonGroup}>
            <Button
              title="Nút lớn"
              onPress={handlePrimaryPress}
              variant="primary"
              size="large"
            />
          </View>
        </View>

        {/* Button States Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trạng thái nút</Text>
          
          <View style={styles.buttonGroup}>
            <Text style={styles.label}>Đang tải</Text>
            <Button
              title="Đang xử lý..."
              onPress={handleLoadingPress}
              variant="primary"
              loading={loading}
            />
          </View>

          <View style={styles.buttonGroup}>
            <Text style={styles.label}>Vô hiệu</Text>
            <Button
              title="Nút bị vô hiệu hóa"
              onPress={handlePrimaryPress}
              variant="primary"
              disabled={true}
            />
          </View>
        </View>

        {/* Goal Nodes Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nút mục tiêu</Text>
          <View style={styles.nodeRow}>
            <GoalNode label="A1" size="small" active={true} />
            <GoalNode label="S1" size="medium" active={true} />
            <GoalNode label="M1" size="large" active={true} />
            <GoalNode label="L" size="large" active={false} />
          </View>
        </View>

        {/* Data Cards Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Thẻ dữ liệu</Text>
          <View style={styles.dataRow}>
            <DataCard value={42} label="Ngày còn lại" unit="ngày" />
            <DataCard value={75} label="Hoàn thành" unit="%" />
            <DataCard value={1250} label="Tổng điểm" />
          </View>
        </View>

        {/* Design System Info */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>Màu Hệ thống Thiết kế</Text>
          <View style={styles.colorRow}>
            <View style={[styles.colorBox, { backgroundColor: colors.primary }]} />
            <Text style={styles.colorText}>Cam Kinetik (#FF4500)</Text>
          </View>
          <View style={styles.colorRow}>
            <View style={[styles.colorBox, { backgroundColor: colors.background }]} />
            <Text style={styles.colorText}>Đen Obsidian (#000000)</Text>
          </View>
          <View style={styles.colorRow}>
            <View style={[styles.colorBox, { backgroundColor: colors.text, borderWidth: 1, borderColor: colors.background }]} />
            <Text style={styles.colorText}>Trắng Tuyệt đối (#FFFFFF)</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background, // Đen Obsidian
  },
  scrollContent: {
    padding: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  header: {
    marginBottom: Spacing.xl,
    alignItems: 'center',
  },
  title: {
    fontFamily: Typography.fontFamily.bold, // Space Grotesk Bold
    fontSize: Typography.sizes.huge,
    color: colors.text,
    marginBottom: Spacing.xs,
    lineHeight: Typography.sizes.huge * Typography.lineHeights.tight,
  },
  subtitle: {
    fontFamily: Typography.fontFamily.body,
    fontSize: Typography.sizes.base,
    color: colors.text,
    opacity: 0.7,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontFamily: Typography.fontFamily.bold, // Space Grotesk Bold
    fontSize: Typography.sizes.xl,
    color: colors.text,
    marginBottom: Spacing.md,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  buttonGroup: {
    marginBottom: Spacing.lg,
  },
  label: {
    fontFamily: Typography.fontFamily.body,
    fontSize: Typography.sizes.sm,
    color: colors.text,
    opacity: 0.8,
    marginBottom: Spacing.xs,
  },
  nodeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: Spacing.md,
  },
  dataRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  infoSection: {
    marginTop: Spacing.md,
    padding: Spacing.lg,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: Borders.radius.md,
  },
  infoTitle: {
    fontFamily: Typography.fontFamily.bold, // Space Grotesk Bold
    fontSize: Typography.sizes.lg,
    color: colors.text,
    marginBottom: Spacing.md,
  },
  colorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  colorBox: {
    width: 32,
    height: 32,
    borderRadius: Borders.radius.sm,
    marginRight: Spacing.sm,
  },
  colorText: {
    fontFamily: Typography.fontFamily.body,
    fontSize: Typography.sizes.sm,
    color: colors.text,
    opacity: 0.9,
  },
});
