// src/theme.ts

export const Colors = {
  // Backgrounds
  background: '#F8F9FF',
  backgroundMint: '#E8F7F5',
  backgroundPurple: '#F0EEFF',
  white: '#FFFFFF',

  // Primary purple
  primary: '#7C6FCD',
  primaryLight: '#A99EDD',
  primaryPale: '#EDE9FF',
  primaryDark: '#5A4FB5',

  // Mint/Teal accent
  mint: '#4ECDC4',
  mintLight: '#A8E6E2',
  mintPale: '#DFF6F4',

  // Peach/warm
  peach: '#F5C5A3',
  peachLight: '#FAE0CC',
  peachPale: '#FEF4EC',

  // Income green
  income: '#5BB566',
  incomeLight: '#D4EDDA',

  // Expense red/coral
  expense: '#E8785A',
  expenseLight: '#FDDDD6',

  // Text
  textPrimary: '#1A1A2E',
  textSecondary: '#6B7280',
  textMuted: '#A0AEC0',
  textInverse: '#FFFFFF',

  // Cards
  cardVisa: '#F5C5A3',    // peach visa card
  cardVisa2: '#C5D5F5',   // blue card
  cardDark: '#2D2B55',    // dark card

  // Border / dividers
  border: '#E8EAF0',
  borderLight: '#F0F2F8',

  // Shadows
  shadowColor: 'rgba(124, 111, 205, 0.15)',
};

export const Typography = {
  sizes: {
    xs: 11,
    sm: 13,
    base: 15,
    md: 17,
    lg: 20,
    xl: 24,
    xxl: 30,
    xxxl: 38,
    huge: 48,
  },
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    heavy: '800' as const,
    black: '900' as const,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  xxxl: 36,
  full: 9999,
};

export const Shadow = {
  sm: {
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
  },
  md: {
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 6,
  },
  lg: {
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 1,
    shadowRadius: 28,
    elevation: 12,
  },
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 8,
  },
};
