import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
  Dimensions,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import DateTimePicker from '@react-native-community/datetimepicker';
import { BlurView } from 'expo-blur';
import { Button } from './Button';
import { colors, Typography, Spacing, Borders } from '../theme';

const DURATION = 280;
const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const formatDate = (d: Date) =>
  `Tháng ${d.getMonth() + 1}/${d.getFullYear()}`;

export interface AddMilestoneModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (title: string, timeline: string) => void;
  /** Chế độ sửa: truyền initial values */
  mode?: 'add' | 'edit';
  initialTitle?: string;
  initialTimeline?: string;
}

const parseTimelineToDate = (s: string): Date | null => {
  const m = s.match(/Tháng\s*(\d+)\/(\d+)/);
  if (!m) return null;
  const month = parseInt(m[1], 10) - 1;
  const year = parseInt(m[2], 10);
  if (isNaN(month) || isNaN(year)) return null;
  return new Date(year, month, 1);
};

export const AddMilestoneModal: React.FC<AddMilestoneModalProps> = ({
  visible,
  onClose,
  onSubmit,
  mode = 'add',
  initialTitle = '',
  initialTimeline = '',
}) => {
  const [title, setTitle] = useState('');
  const [timeline, setTimeline] = useState<Date | null>(null);
  const [showPicker, setShowPicker] = useState(false);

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

  const handleCloseAnimated = () => {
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

  useEffect(() => {
    if (visible) {
      setTitle(initialTitle);
      setTimeline(initialTimeline ? parseTimelineToDate(initialTimeline) : null);
    }
  }, [visible, initialTitle, initialTimeline]);

  const displayDate = timeline ? formatDate(timeline) : null;

  const handleDateChange = (
    _event: unknown,
    selectedDate?: Date
  ) => {
    if (Platform.OS === 'android') setShowPicker(false);
    if (selectedDate) setTimeline(selectedDate);
  };

  const handleSubmit = () => {
    if (title.trim()) {
      onSubmit(title.trim(), timeline ? formatDate(timeline) : '');
      setTitle('');
      setTimeline(null);
      handleCloseAnimated();
    }
  };

  const handleClose = () => {
    setTitle('');
    setTimeline(null);
    setShowPicker(false);
    handleCloseAnimated();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={handleClose}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.overlay}>
          <Animated.View style={[styles.backdropWrap, backdropAnimatedStyle]}>
            <BlurView intensity={5} tint="dark" style={StyleSheet.absoluteFill} />
            <View style={[StyleSheet.absoluteFill, styles.backdropOverlay]} />
          </Animated.View>
          <Pressable style={StyleSheet.absoluteFill} onPress={handleClose} />
          <Animated.View style={[styles.modal, modalAnimatedStyle]}>
            <Text style={styles.title}>
              {mode === 'edit' ? 'Sửa cột mốc' : 'Thêm cột mốc'}
            </Text>

            <Text style={styles.label}>Tiêu đề</Text>
            <TextInput
              style={styles.input}
              placeholder="VD: Vốn 100 triệu"
              placeholderTextColor={colors.textSecondary}
              value={title}
              onChangeText={setTitle}
              autoCapitalize="none"
            />

            <Text style={styles.label}>Timeline</Text>
            <Pressable
              style={styles.input}
              onPress={() => setShowPicker(true)}
            >
              <Text
                style={[
                  styles.dateText,
                  !displayDate && styles.placeholderText,
                ]}
              >
                {displayDate || 'Chọn ngày'}
              </Text>
            </Pressable>

            {showPicker && (
              <DateTimePicker
                value={timeline ?? new Date()}
                mode="date"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={handleDateChange}
                themeVariant="dark"
              />
            )}

            {Platform.OS === 'ios' && showPicker && (
              <Pressable
                style={styles.iosPickerDone}
                onPress={() => setShowPicker(false)}
              >
                <Text style={styles.iosPickerDoneText}>Xong</Text>
              </Pressable>
            )}

            <View style={styles.actions}>
              <Button
                title="Hủy"
                onPress={handleClose}
                variant="outline"
                size="small"
              />
              <Button
                title={mode === 'edit' ? 'Cập nhật' : 'Thêm'}
                onPress={handleSubmit}
                variant="primary"
                size="small"
              />
            </View>
          </Animated.View>
        </View>
      </TouchableWithoutFeedback>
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
  label: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: Typography.sizes.sm,
    color: colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  input: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.tabBarBorder,
    borderRadius: Borders.radius.sm,
    padding: Spacing.md,
    fontFamily: Typography.fontFamily.body,
    fontSize: Typography.sizes.base,
    color: colors.text,
    marginBottom: Spacing.md,
  },
  dateText: {
    fontFamily: Typography.fontFamily.body,
    fontSize: Typography.sizes.base,
    color: colors.text,
  },
  placeholderText: {
    color: colors.textSecondary,
  },
  iosPickerDone: {
    alignSelf: 'flex-end',
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.sm,
  },
  iosPickerDoneText: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: Typography.sizes.base,
    color: colors.primary,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
});
