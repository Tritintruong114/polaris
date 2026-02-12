import React, { useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { Button } from './Button';
import { colors, Typography, Spacing, Borders } from '../theme';

const DURATION = 280;
const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export interface NodeActionModalProps {
  visible: boolean;
  onClose: () => void;
  onAchieved: () => void;
  onEdit: () => void;
  onRemove: () => void;
}

export const NodeActionModal: React.FC<NodeActionModalProps> = ({
  visible,
  onClose,
  onAchieved,
  onEdit,
  onRemove,
}) => {
  const backdropOpacity = useSharedValue(0);
  const modalTranslateY = useSharedValue(SCREEN_HEIGHT);

  useEffect(() => {
    if (visible) {
      backdropOpacity.value = withTiming(1, { duration: DURATION });
      modalTranslateY.value = withTiming(0, { duration: DURATION });
    }
  }, [visible]);

  const runClose = () => {
    onClose();
  };

  const handleClose = () => {
    backdropOpacity.value = withTiming(0, { duration: DURATION });
    modalTranslateY.value = withTiming(SCREEN_HEIGHT, { duration: DURATION }, () => {
      runOnJS(runClose)();
    });
  };

  const backdropAnimatedStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  const modalAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: modalTranslateY.value }],
  }));

  const handleAchieved = () => {
    onAchieved();
    handleClose();
  };

  const handleEditPress = () => {
    onEdit();
  };

  const handleRemove = () => {
    onRemove();
    handleClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        <Animated.View style={[styles.backdropWrap, backdropAnimatedStyle]}>
          <BlurView intensity={5} tint="dark" style={StyleSheet.absoluteFill} />
          <View style={[StyleSheet.absoluteFill, styles.backdropOverlay]} />
        </Animated.View>
        <Pressable style={StyleSheet.absoluteFill} onPress={handleClose} />
        <Animated.View style={[styles.modal, modalAnimatedStyle]}>
          <Text style={styles.title}>Hành động</Text>
          <View style={styles.actions}>
            <Button
              title="Hoàn thành"
              onPress={handleAchieved}
              variant="primary"
              size="medium"
              style={styles.achievedButton}
            />
            <View style={styles.secondaryActions}>
              <Button
                title="Sửa"
                onPress={handleEditPress}
                variant="ghost"
                size="small"
                style={styles.ghostButton}
              />
              <Button
                title="Xóa"
                onPress={handleRemove}
                variant="ghost"
                size="small"
                style={styles.ghostButton}
                textStyle={styles.removeText}
              />
            </View>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdropWrap: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  backdropOverlay: {
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modal: {
    width: '100%',
    backgroundColor: colors.surface,
    borderTopLeftRadius: Borders.radius.md,
    borderTopRightRadius: Borders.radius.md,
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: colors.tabBarBorder,
    padding: Spacing.lg,
    paddingBottom: Spacing.xl + 24,
  },
  title: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: Typography.sizes.xl,
    color: colors.text,
    marginBottom: Spacing.lg,
  },
  actions: {
    gap: Spacing.md,
  },
  achievedButton: {
    width: '100%',
  },
  secondaryActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  ghostButton: {
    flex: 1,
  },
  removeText: {
    color: colors.danger,
  },
});
