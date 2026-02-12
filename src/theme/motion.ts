/**
 * Motion & Animation Tokens
 * 
 * Tạo cảm giác "Kinetik" (Động năng)
 * Sử dụng cho React Native Reanimated
 */

export const Motion = {
  duration: {
    instant: 100, // Phản hồi xúc giác tức thì
    fast: 250, // Transition nhỏ
    normal: 350, // Mở modal, chuyển màn hình
    slow: 500, // Vẽ biểu đồ (Path drawing)
  },
  easing: {
    // Easing chuẩn cho UI mượt mà
    default: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
    // Dùng cho hiệu ứng "Bùng nổ" khi hoàn thành (Elastic)
    bounce: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
  },
  spring: {
    // Cấu hình vật lý cho thao tác Kéo-Thả (Drag & Drop)
    stiff: { mass: 1, stiffness: 200, damping: 20 },
    wobbly: { mass: 1, stiffness: 180, damping: 12 }, // Khi sai/Rerouting
  },
} as const;

export type Motion = typeof Motion;
