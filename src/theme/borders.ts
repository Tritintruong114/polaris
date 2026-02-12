/**
 * Borders & Radius Tokens
 * 
 * Phong cách "SpaceX" và "Kỷ luật" ưu tiên các đường nét dứt khoát
 * Các Node (nút) trên bản đồ cần hình tròn để tạo cảm giác vũ trụ
 */

export const Borders = {
  radius: {
    none: 0, // Dùng cho các thẻ dữ liệu nghiêm túc, tạo cảm giác "Hard"
    sm: 4, // Bo nhẹ cho Button để không quá sắc cạnh
    md: 8, // Card containers
    full: 9999, // Dùng cho Avatar, Progress Circle, Graph Nodes (Constellation)
  },
  width: {
    hairline: 0.5, // Dùng cho Grid lines mờ trên nền đen
    thin: 1, // Viền thông thường
    thick: 2, // Viền Focus hoặc Active state
  },
} as const;

export type Borders = typeof Borders;
