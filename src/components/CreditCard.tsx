// src/components/CreditCard.tsx

import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Card } from '../types';
import { Colors, Typography, Spacing, Radius, Shadow } from '../theme';

const { width } = Dimensions.get('window');
export const CARD_WIDTH = width - Spacing.base * 2;
export const CARD_HEIGHT = CARD_WIDTH * 0.58;

const CARD_GRADIENTS: Record<string, { bg: string; fg: string; accent: string }> = {
  peach: { bg: Colors.peach, fg: Colors.textPrimary, accent: '#E8A87C' },
  blue: { bg: '#C5D5F5', fg: Colors.textPrimary, accent: '#A3BCE8' },
  dark: { bg: Colors.cardDark, fg: Colors.white, accent: '#4A4880' },
};

interface Props {
  card: Card;
  style?: object;
  compact?: boolean;
}

export const CreditCard: React.FC<Props> = ({ card, style, compact = false }) => {
  const palette = CARD_GRADIENTS[card.color] || CARD_GRADIENTS.peach;
  const h = compact ? CARD_HEIGHT * 0.82 : CARD_HEIGHT;
  const w = compact ? CARD_WIDTH * 0.88 : CARD_WIDTH;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: palette.bg,
          width: w,
          height: h,
        },
        Shadow.card,
        style,
      ]}
    >
      {/* Decorative circles */}
      <View style={[styles.circle1, { backgroundColor: palette.accent }]} />
      <View style={[styles.circle2, { backgroundColor: palette.accent + '60' }]} />

      {/* Top row */}
      <View style={styles.topRow}>
        <Text style={[styles.cardLabel, { color: palette.fg + 'AA' }]}>
          {card.type.toUpperCase()}
        </Text>
        <Text style={[styles.nfc, { color: palette.fg }]}>
          {'\u2022\u29BE'}
        </Text>
      </View>

      {/* Card number */}
      <Text style={[styles.cardNumber, { color: palette.fg }]}>
        {card.number.padStart(4, '0').replace(/(.{4})/g, '$1 ').trim()}
        {'  ****  ****  '}
        {card.number}
      </Text>

      {/* Bottom row */}
      <View style={styles.bottomRow}>
        <View>
          <Text style={[styles.fieldLabel, { color: palette.fg + '88' }]}>Card Holder</Text>
          <Text style={[styles.fieldValue, { color: palette.fg }]}>{card.holder}</Text>
        </View>
        <View>
          <Text style={[styles.fieldLabel, { color: palette.fg + '88' }]}>Exp Date</Text>
          <Text style={[styles.fieldValue, { color: palette.fg }]}>{card.expiry}</Text>
        </View>
        <View style={styles.chipWrap}>
          <View style={[styles.chip, { borderColor: palette.fg + '55' }]} />
        </View>
      </View>

      {/* Balance */}
      {!compact && (
        <View style={styles.balanceWrap}>
          <Text style={[styles.balanceLabel, { color: palette.fg + '88' }]}>Balance</Text>
          <Text style={[styles.balanceAmt, { color: palette.fg }]}>
            ${card.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.xxl,
    padding: Spacing.xl,
    overflow: 'hidden',
    justifyContent: 'space-between',
  },
  circle1: {
    position: 'absolute',
    width: CARD_HEIGHT * 1.1,
    height: CARD_HEIGHT * 1.1,
    borderRadius: CARD_HEIGHT * 0.55,
    top: -CARD_HEIGHT * 0.4,
    right: -CARD_HEIGHT * 0.3,
    opacity: 0.35,
  },
  circle2: {
    position: 'absolute',
    width: CARD_HEIGHT * 0.7,
    height: CARD_HEIGHT * 0.7,
    borderRadius: CARD_HEIGHT * 0.35,
    bottom: -CARD_HEIGHT * 0.25,
    left: -CARD_HEIGHT * 0.1,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardLabel: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.black,
    letterSpacing: 4,
  },
  nfc: {
    fontSize: Typography.sizes.xl,
    transform: [{ rotate: '90deg' }],
  },
  cardNumber: {
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.semibold,
    letterSpacing: 2,
    marginVertical: Spacing.sm,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  fieldLabel: {
    fontSize: Typography.sizes.xs,
    marginBottom: 2,
    letterSpacing: 0.5,
  },
  fieldValue: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.semibold,
  },
  chipWrap: {
    justifyContent: 'flex-end',
  },
  chip: {
    width: 36,
    height: 28,
    borderRadius: 6,
    borderWidth: 1.5,
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  balanceWrap: {
    marginTop: Spacing.sm,
  },
  balanceLabel: {
    fontSize: Typography.sizes.xs,
  },
  balanceAmt: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
  },
});
