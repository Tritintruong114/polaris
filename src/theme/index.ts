/**
 * Polaris Design System Tokens
 * 
 * Central export for all design tokens
 */

export { colors } from './colors';
export type { Colors } from './colors';

export { Typography } from './typography';
export type { Typography as TypographyType } from './typography';

export { Spacing, Layout } from './spacing';
export type { Spacing as SpacingType, Layout as LayoutType } from './spacing';

export { Borders } from './borders';
export type { Borders as BordersType } from './borders';

export { Motion } from './motion';
export type { Motion as MotionType } from './motion';

export { Effects } from './effects';
export type { Effects as EffectsType } from './effects';

// Combined theme object for convenience
import { colors } from './colors';
import { Typography } from './typography';
import { Spacing, Layout } from './spacing';
import { Borders } from './borders';
import { Motion } from './motion';
import { Effects } from './effects';

export const theme = {
  colors,
  typography: Typography,
  spacing: Spacing,
  layout: Layout,
  borders: Borders,
  motion: Motion,
  effects: Effects,
} as const;
