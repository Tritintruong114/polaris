import React, { forwardRef, useImperativeHandle } from 'react';
import { StyleSheet, Dimensions } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnUI,
} from 'react-native-reanimated';

export interface ZoomableCanvasProps {
  children: React.ReactNode;
  minScale?: number;
  maxScale?: number;
  /** Kích thước viewport (màn hình) để căn node vào giữa width + height */
  viewportWidth?: number;
  viewportHeight?: number;
}

export interface ZoomableCanvasRef {
  /** Căn node vào trung tâm viewport (width + height) theo tọa độ center trong content */
  scrollToCenter: (centerX: number, centerY: number) => void;
}

/**
 * Canvas-style zoom (pinch) and pan view.
 * Pinch to zoom in/out, drag to pan when zoomed.
 */
export const ZoomableCanvas = forwardRef<ZoomableCanvasRef, ZoomableCanvasProps>(({
  children,
  minScale = 0.5,
  maxScale = 3,
  viewportWidth,
  viewportHeight,
}, ref) => {
  const dims = Dimensions.get('window');
  const vw = viewportWidth ?? dims.width;
  const vh = viewportHeight ?? dims.height * 0.6;
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedTranslateX = useSharedValue(0);
  const savedTranslateY = useSharedValue(0);

  const pinchGesture = Gesture.Pinch()
    .onStart(() => {
      savedScale.value = scale.value;
    })
    .onUpdate((e) => {
      const newScale = savedScale.value * e.scale;
      scale.value = Math.min(Math.max(newScale, minScale), maxScale);
    })
    .onEnd(() => {
      savedScale.value = scale.value;
    });

  const panGesture = Gesture.Pan()
    .minPointers(1)
    .onStart(() => {
      savedTranslateX.value = translateX.value;
      savedTranslateY.value = translateY.value;
    })
    .onUpdate((e) => {
      translateX.value = savedTranslateX.value + e.translationX;
      translateY.value = savedTranslateY.value + e.translationY;
    })
    .onEnd(() => {
      savedTranslateX.value = translateX.value;
      savedTranslateY.value = translateY.value;
    });

  const composed = Gesture.Simultaneous(pinchGesture, panGesture);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  const scrollToCenterWorklet = (
    centerX: number,
    centerY: number,
    vwVal: number,
    vhVal: number
  ) => {
    'worklet';
    const targetTranslateX = vwVal / 2 - centerX;
    const targetTranslateY = vhVal / 2 - centerY;
    translateX.value = withTiming(targetTranslateX, { duration: 350 });
    translateY.value = withTiming(targetTranslateY, { duration: 350 });
    savedTranslateX.value = targetTranslateX;
    savedTranslateY.value = targetTranslateY;
  };

  useImperativeHandle(ref, () => ({
    scrollToCenter: (centerX: number, centerY: number) => {
      runOnUI(scrollToCenterWorklet)(centerX, centerY, vw, vh);
    },
  }), [vw, vh]);

  return (
    <GestureDetector gesture={composed}>
      <Animated.View style={[styles.container, animatedStyle]}>
        {children}
      </Animated.View>
    </GestureDetector>
  );
});

ZoomableCanvas.displayName = 'ZoomableCanvas';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
