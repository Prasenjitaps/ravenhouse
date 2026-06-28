/**
 * Raven House Design System Theme Configuration
 */

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#2c1e1a',
    background: '#fbf6f0',
    backgroundDeep: '#eeded2',
    backgroundElement: '#ffffff',
    backgroundSelected: 'rgba(216, 123, 90, 0.12)',
    textSecondary: '#5a453f',
    textMuted: '#8e766f',
    accentViolet: '#d87b5a',
    accentIndigo: '#5a453f',
    accentMist: '#8e766f',
    accentGold: '#cfa47b',
    borderSubtle: 'rgba(43, 30, 26, 0.08)',
    borderGlow: 'rgba(43, 30, 26, 0.15)',
  },
  dark: {
    text: '#f5e5df',
    background: '#1e1412',
    backgroundDeep: '#170e0d',
    backgroundElement: '#271b18',
    backgroundSelected: 'rgba(228, 142, 111, 0.12)',
    textSecondary: '#cbb3ab',
    textMuted: '#9d8076',
    accentViolet: '#e48e6f',
    accentIndigo: '#cbb3ab',
    accentMist: '#9d8076',
    accentGold: '#e4bf96',
    borderSubtle: 'rgba(228, 142, 111, 0.07)',
    borderGlow: 'rgba(228, 142, 111, 0.15)',
  },
} as const;

export type ThemeColor = keyof typeof Colors.dark;

export const Fonts = {
  sans: 'Inter-Regular',
  sansMedium: 'Inter-Medium',
  serif: 'CormorantGaramond-Regular',
  serifItalic: 'CormorantGaramond-Italic',
  heading: 'PlayfairDisplay-Medium',
  typewriter: 'SpecialElite-Regular',
  mono: 'SpecialElite-Regular',
};

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
