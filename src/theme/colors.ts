/**
 * Design System Colors
 * 
 * Cam Kinetik (#FF4500): Primary action - use sparingly, matte/f flat
 * Đen Obsidian (#000000): Background - tunnel vision, OLED
 * Trắng Tuyệt đối (#FFFFFF): Text and data
 * Executive/Mature: surface, textSecondary for professional feel
 */

export const colors = {
  // Primary - Cam Kinetik (Dùng tiết chế, flat/matte)
  primary: '#FF4500',

  // Backgrounds
  background: '#000000', // Đen Obsidian
  surface: '#121212', // Tab bar, cards - nhẹ hơn đen tuyệt đối

  // Borders
  border: '#333333',
  tabBarBorder: '#2A2A2A', // Viền mỏng tinh tế

  // Text
  text: '#FFFFFF',
  textSecondary: '#888888', // Xám trung tính - tab chưa chọn

  // Legacy/aliases
  inactive: '#666666',

  // Semantic
  action: '#FF4500',
  focus: '#000000',
  data: '#FFFFFF',

  // Financial colors (Stock Ticker logic)
  success: '#00FF00', // Neon Green - Tăng trưởng, Lãi, Hoàn thành vượt mức
  gain: '#00FF00', // Alias for success
  danger: '#FF3B30', // Danger Red - Sụt giảm, Lỗ, Trễ hạn, Cảnh báo
  loss: '#FF3B30', // Alias for danger
  warning: '#FFD700', // Yellow/Gold - Đi ngang, Chưa bắt đầu
  neutral: '#FFD700', // Alias for warning
  urgent: '#FF4500', // Cam Kinetik - Urgent indicator (same as primary)
} as const;

export type Colors = typeof colors;
