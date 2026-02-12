/**
 * Effects & Graph Tokens
 * 
 * Dành riêng cho việc vẽ biểu đồ bằng React Native Skia trên nền đen
 */

export const Effects = {
  opacity: {
    disabled: 0.4,
    inactive: 0.6, // Các Node chưa kích hoạt (Locked)
    dim: 0.8,
  },
  shadows: {
    // Glow (Neon) - use sparingly, can feel "game-like"
    glowOrange: {
      shadowColor: '#FF4500',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.8,
      shadowRadius: 10,
      elevation: 10,
    },
    glowWhite: {
      shadowColor: '#FFFFFF',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.5,
      shadowRadius: 5,
      elevation: 5,
    },
    // Matte/Flat - professional, no neon. Use for Executive UI.
    matte: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.2,
      shadowRadius: 2,
      elevation: 2,
    },
  },
  strokes: {
    // Độ dày nét vẽ cho các đường nối trong Subway Map/Constellation
    connector: 2,
    pathActive: 4, // Đường găng (Critical Path) đang chạy
    pathFuture: 1, // Đường nét đứt (Dashed) cho dự kiến
  },
} as const;

export type Effects = typeof Effects;
