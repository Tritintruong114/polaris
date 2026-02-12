/**
 * Typography Tokens
 * 
 * Display: Headline mạnh mẽ cho mục tiêu và North Star (Space Grotesk)
 * Body: Text thông thường, giải thích (Space Grotesk)
 * Data: Monospace cho số liệu, gợi nhớ bảng điện tử thể thao
 */

export const Typography = {
  fontFamily: {
    // Dùng cho Tên Mục tiêu, North Star (Level 0) - Space Grotesk Bold
    display: 'SpaceGrotesk_700Bold',
    // Dùng cho Body text, giải thích - Space Grotesk Regular
    body: 'SpaceGrotesk_400Regular',
    // Dùng cho Số ngày, Tiền, % Hoàn thành - Space Grotesk Medium cho số liệu
    data: 'SpaceGrotesk_500Medium',
    // Additional weights
    light: 'SpaceGrotesk_300Light',
    medium: 'SpaceGrotesk_500Medium',
    semiBold: 'SpaceGrotesk_600SemiBold',
    bold: 'SpaceGrotesk_700Bold',
  },
  weights: {
    regular: '400',
    medium: '500',
    bold: '700',
    heavy: '900', // Dùng cho các "Tuyên ngôn" mục tiêu
  },
  sizes: {
    xs: 12, // Metadata, captions
    sm: 14, // Secondary text
    base: 16, // Body text chuẩn
    lg: 20, // Action buttons
    xl: 24, // Section headers
    xxl: 32, // Milestone Titles
    huge: 48, // North Star / Timer đếm ngược
  },
  lineHeights: {
    tight: 1.1, // Dùng cho Display text lớn để tạo cảm giác "nén" năng lượng
    normal: 1.5, // Dùng cho body text để dễ đọc
  },
} as const;

export type Typography = typeof Typography;
