import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { ChevronDown } from 'lucide-react-native';
import { colors, Typography, Spacing, Borders } from '../theme';

const SCREEN_WIDTH = Dimensions.get('window').width;
const ITEM_WIDTH = SCREEN_WIDTH - Spacing.md * 2;

export interface NorthStarItem {
  id: string;
  name: string;
  eta: string;
  delay?: string;
}

export interface NorthStarHeaderProps {
  items: NorthStarItem[];
  activeIndex: number;
  onIndexChange: (index: number) => void;
}

export const NorthStarHeader: React.FC<NorthStarHeaderProps> = ({
  items,
  activeIndex,
  onIndexChange,
}) => {
  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = e.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / ITEM_WIDTH);
    if (index >= 0 && index < items.length && index !== activeIndex) {
      onIndexChange(index);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        contentContainerStyle={styles.scrollContent}
        snapToInterval={ITEM_WIDTH + Spacing.sm}
        snapToAlignment="start"
        decelerationRate="fast"
      >
        {items.map((item) => (
          <View key={item.id} style={styles.item}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>{item.name}</Text>
              <ChevronDown size={16} color={colors.textSecondary} strokeWidth={2} />
            </View>
            <Text style={styles.eta}>
              Dự kiến: {item.eta}
              {item.delay && (
                <Text style={styles.delay}> ({item.delay})</Text>
              )}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    borderBottomWidth: Borders.width.hairline,
    borderBottomColor: colors.tabBarBorder,
    backgroundColor: colors.background,
  },
  scrollContent: {
    gap: Spacing.sm,
  },
  item: {
    width: ITEM_WIDTH,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xxs,
  },
  name: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.lg,
    color: colors.text,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  eta: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
    marginTop: Spacing.xxs,
  },
  delay: {
    color: colors.primary,
  },
});
