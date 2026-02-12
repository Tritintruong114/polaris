import React, { useEffect, useRef } from 'react';
import { View, Text, ScrollView, StyleSheet, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { colors, Typography, Spacing } from '../theme';
import { Sparkline } from './Sparkline';

export interface TickerItem {
  symbol: string; // e.g., "SJC", "VN30", "$PRTF.Q3"
  value: string | number; // e.g., "75.2M", 1250
  delta?: number; // Percentage change: +0.5, -2.1, etc.
  sparklineData?: number[]; // 7-day performance data
  label?: string; // Optional label like "Lạm phát dự kiến"
}

export interface TickerProps {
  items: TickerItem[] | string[]; // Support both new format and legacy string format
}

export const Ticker: React.FC<TickerProps> = ({ items }) => {
  const scrollViewRef = useRef<ScrollView>(null);
  const contentWidthRef = useRef(0);
  const scrollPositionRef = useRef(0);
  const isUserScrollingRef = useRef(false);
  const currentVelocityRef = useRef(0);
  const autoScrollSpeedRef = useRef(30); // pixels per second - default auto-scroll speed
  const animationFrameRef = useRef<number | null>(null);
  const lastScrollTimeRef = useRef(0);
  const lastScrollPositionRef = useRef(0);
  const velocityHistoryRef = useRef<number[]>([]);

  // Auto-scroll animation with velocity support and lagging effect
  useEffect(() => {
    let lastTime = Date.now();

    const animate = () => {
      const now = Date.now();
      const deltaTime = (now - lastTime) / 1000; // Convert to seconds
      lastTime = now;

      if (scrollViewRef.current && contentWidthRef.current > 0) {
        // If user is scrolling, let ScrollView handle it naturally
        // Otherwise, continue with momentum or auto-scroll
        if (!isUserScrollingRef.current) {
          // Use current velocity if available (momentum from swipe), otherwise use auto-scroll speed
          const scrollSpeed = currentVelocityRef.current !== 0 
            ? currentVelocityRef.current 
            : autoScrollSpeedRef.current;

          scrollPositionRef.current += scrollSpeed * deltaTime;
          
          // Handle seamless loop based on scroll direction
          const halfWidth = contentWidthRef.current / 2;
          
          // If scrolling right (positive velocity) and reached end, reset to start
          if (scrollSpeed > 0 && scrollPositionRef.current >= halfWidth) {
            scrollPositionRef.current = 0;
          }
          // If scrolling left (negative velocity) and reached start, reset to end
          else if (scrollSpeed < 0 && scrollPositionRef.current <= 0) {
            scrollPositionRef.current = halfWidth;
          }
          // Clamp position to valid range
          else if (scrollPositionRef.current < 0) {
            scrollPositionRef.current = 0;
          } else if (scrollPositionRef.current >= halfWidth) {
            scrollPositionRef.current = halfWidth - 1;
          }

          scrollViewRef.current.scrollTo({
            x: scrollPositionRef.current,
            animated: false,
          });

          // Decelerate velocity gradually (friction effect - lower friction = more lagging)
          // Keep direction: negative stays negative, positive stays positive
          if (currentVelocityRef.current !== 0) {
            const friction = 0.98; // Lower friction = velocity decreases slower (more lagging effect)
            const previousVelocity = currentVelocityRef.current;
            const previousSign = Math.sign(previousVelocity);
            
            currentVelocityRef.current *= friction;
            const currentSign = Math.sign(currentVelocityRef.current);
            
            // If velocity changed sign (crossed zero), reset to auto-scroll
            // This ensures direction is maintained until velocity naturally reaches zero
            if (previousSign !== 0 && currentSign !== 0 && previousSign !== currentSign) {
              currentVelocityRef.current = 0;
            }
            
            // If velocity is very small (close to zero), reset to auto-scroll (default: right direction = positive)
            if (Math.abs(currentVelocityRef.current) < 2) {
              currentVelocityRef.current = 0;
            }
          }
        }
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    // Start animation after a short delay
    const timer = setTimeout(() => {
      animationFrameRef.current = requestAnimationFrame(animate);
    }, 500);

    return () => {
      clearTimeout(timer);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [items]);

  // Handle scroll begin - user starts interacting
  const handleScrollBeginDrag = () => {
    isUserScrollingRef.current = true;
    currentVelocityRef.current = 0; // Reset velocity when user starts new interaction
    velocityHistoryRef.current = [];
    lastScrollTimeRef.current = Date.now();
    lastScrollPositionRef.current = scrollPositionRef.current;
  };

  // Track velocity during scroll for better momentum capture
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (isUserScrollingRef.current) {
      const now = Date.now();
      const currentPosition = event.nativeEvent.contentOffset.x;
      const deltaTime = (now - lastScrollTimeRef.current) / 1000;
      
      if (deltaTime > 0 && deltaTime < 0.1) { // Only calculate if time delta is reasonable
        const deltaPosition = currentPosition - lastScrollPositionRef.current;
        const velocity = deltaPosition / deltaTime;
        
        // Store velocity history (keep last 5 samples for better smoothing)
        velocityHistoryRef.current.push(velocity);
        if (velocityHistoryRef.current.length > 5) {
          velocityHistoryRef.current.shift();
        }
        
        lastScrollTimeRef.current = now;
        lastScrollPositionRef.current = currentPosition;
      }
      
      scrollPositionRef.current = currentPosition;
    }
  };

  // Handle scroll end - capture velocity and continue scrolling with momentum
  const handleScrollEndDrag = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const nativeVelocity = event.nativeEvent.velocity?.x || 0;
    
    // Use velocity from history if available (more accurate), otherwise use native velocity
    let finalVelocity = 0;
    if (velocityHistoryRef.current.length > 0) {
      // Use weighted average - give more weight to recent velocities
      const weights = [0.1, 0.2, 0.3, 0.2, 0.2]; // More weight to recent
      const weightedSum = velocityHistoryRef.current.reduce((sum, vel, idx) => {
        const weight = weights[Math.min(idx, weights.length - 1)] || 0.2;
        return sum + vel * weight;
      }, 0);
      const totalWeight = weights.slice(0, velocityHistoryRef.current.length).reduce((a, b) => a + b, 0);
      finalVelocity = weightedSum / totalWeight;
    } else if (Math.abs(nativeVelocity) > 10) {
      finalVelocity = nativeVelocity;
    }
    
    // Update current velocity with user's swipe velocity
    // Preserve direction: negative (left) stays negative, positive (right) stays positive
    // In ScrollView: swipe right (drag left to reveal right content) = positive velocity
    //                swipe left (drag right to reveal left content) = negative velocity
    if (Math.abs(finalVelocity) > 5) {
      // Apply damping but preserve direction - ensure sign is maintained
      const direction = Math.sign(finalVelocity);
      currentVelocityRef.current = Math.abs(finalVelocity) * 0.8 * direction;
    } else {
      // If velocity is too small, reset to auto-scroll (default: right direction = positive)
      currentVelocityRef.current = 0;
    }
    
    // Update scroll position
    scrollPositionRef.current = event.nativeEvent.contentOffset.x;
    
    // Resume momentum scrolling immediately (lagging effect)
    // Use shorter delay to prevent ScrollView's native deceleration from interfering
    setTimeout(() => {
      isUserScrollingRef.current = false;
    }, 5);
  };

  // Measure content width
  const handleContentSizeChange = (width: number) => {
    contentWidthRef.current = width;
  };

  // Render ticker item
  const renderTickerItem = (item: TickerItem | string, index: number) => {
    // Legacy string format support
    if (typeof item === 'string') {
      return (
        <View key={index} style={styles.tickerItem}>
          <Text style={styles.tickerText}>{item}</Text>
          <Text style={styles.separator}>  •  </Text>
        </View>
      );
    }

    // New TickerItem format
    const { symbol, value, delta, sparklineData, label } = item;
    const deltaColor = delta !== undefined 
      ? (delta >= 0 ? colors.success : colors.danger)
      : colors.textSecondary;
    
    const deltaSymbol = delta !== undefined 
      ? (delta >= 0 ? '▲' : '▼')
      : '';

    return (
      <View key={`${symbol}-${index}`} style={styles.tickerItem}>
        <Text style={styles.symbol}>{symbol}:</Text>
        <Text style={styles.value}>{value}</Text>
        {delta !== undefined && (
          <Text style={[styles.delta, { color: deltaColor }]}>
            {deltaSymbol} {Math.abs(delta).toFixed(1)}%
          </Text>
        )}
        {sparklineData && sparklineData.length > 0 && (
          <View style={styles.sparklineContainer}>
            <Sparkline
              data={sparklineData}
              width={40}
              height={12}
              color={delta !== undefined && delta >= 0 ? colors.success : colors.danger}
            />
          </View>
        )}
        {label && (
          <Text style={styles.label}>{label}</Text>
        )}
        <Text style={styles.separator}>  •  </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        scrollEventThrottle={16}
        onContentSizeChange={handleContentSizeChange}
        onScrollBeginDrag={handleScrollBeginDrag}
        onScrollEndDrag={handleScrollEndDrag}
        onScroll={handleScroll}
        decelerationRate="fast" // Fast deceleration to quickly hand over to custom animation
        bounces={false}
        scrollEnabled={true}
      >
        {/* Render items multiple times for seamless loop */}
        {items.map((item, index) => renderTickerItem(item, index))}
        {items.map((item, index) => renderTickerItem(item, index + items.length))}
        {items.map((item, index) => renderTickerItem(item, index + items.length * 2))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderTopWidth: 0.5,
    borderTopColor: colors.tabBarBorder,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingRight: Spacing.md,
    alignItems: 'center',
  },
  tickerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  symbol: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.text,
    fontWeight: Typography.weights.medium,
    marginRight: 4,
  },
  value: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.text,
    marginRight: 4,
  },
  delta: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.medium,
    marginRight: 8,
  },
  sparklineContainer: {
    marginRight: 8,
    marginLeft: 4,
  },
  label: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
  },
  separator: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
    marginHorizontal: Spacing.xs,
  },
  tickerText: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
  },
});
