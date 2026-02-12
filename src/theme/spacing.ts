/**
 * Spacing & Layout Tokens
 * 
 * Sử dụng hệ thống lưới 4px (4pt grid) để đảm bảo sự chặt chẽ
 * Giao diện cần "thở" nhưng vẫn phải giữ được sự tập trung (Tunnel Vision)
 */

export const Spacing = {
  none: 0,
  xxs: 4, // Khoảng cách giữa icon và text
  xs: 8, // Padding nhỏ trong button
  sm: 12, // Gap giữa các items trong list
  md: 16, // Padding chuẩn của màn hình (Container)
  lg: 24, // Khoảng cách giữa các Section
  xl: 32, // Khoảng cách lớn để tách biệt các Level mục tiêu
  xxl: 48, // Bottom padding cho Action Button nổi
} as const;

export const Layout = {
  hitSlop: 8, // Tăng vùng chạm cho các nút nhỏ trên mobile
  nodeSize: {
    // Kích thước các node trong biểu đồ Cây/Constellation
    small: 12, // Action node
    medium: 24, // Sprint node
    large: 48, // Milestone node
  },
} as const;

export type Spacing = typeof Spacing;
export type Layout = typeof Layout;
