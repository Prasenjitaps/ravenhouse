/**
 * Raven House Design System Theme Configuration
 */

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#eaeef5',
    background: '#08090c',
    backgroundDeep: '#040508',
    backgroundElement: 'rgba(14, 16, 24, 0.72)',
    backgroundSelected: 'rgba(165, 148, 249, 0.12)',
    textSecondary: '#8fa3be',
    textMuted: '#586a7f',
    accentViolet: '#a594f9',
    accentIndigo: '#6366f1',
    accentMist: '#c8d9f0',
    accentGold: '#e8c87a',
    borderSubtle: 'rgba(255, 255, 255, 0.055)',
    borderGlow: 'rgba(157, 141, 241, 0.28)',
  },
  dark: {
    text: '#eaeef5',
    background: '#08090c',
    backgroundDeep: '#040508',
    backgroundElement: 'rgba(14, 16, 24, 0.72)',
    backgroundSelected: 'rgba(165, 148, 249, 0.12)',
    textSecondary: '#8fa3be',
    textMuted: '#586a7f',
    accentViolet: '#a594f9',
    accentIndigo: '#6366f1',
    accentMist: '#c8d9f0',
    accentGold: '#e8c87a',
    borderSubtle: 'rgba(255, 255, 255, 0.055)',
    borderGlow: 'rgba(157, 141, 241, 0.28)',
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
