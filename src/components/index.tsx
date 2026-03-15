// src/components/index.tsx

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Colors, Typography, Spacing, Radius, Shadow } from '../theme';
import { Transaction } from '../types';
import { categoryIcons } from '../data/mockData';
import dayjs from 'dayjs';

// ─── Category Icon Badge ────────────────────────────────────────
const CATEGORY_COLORS: Record<string, string> = {
  Food: '#FFF3E0',
  Transport: '#E0F7FA',
  Shopping: '#EDE7F6',
  Bills: '#F3E5F5',
  Health: '#E8F5E9',
  Entertainment: '#FBE9E7',
  Salary: '#E8F5E9',
  Freelance: '#E3F2FD',
  Investment: '#FFF8E1',
  Other: '#F5F5F5',
};

export const CategoryBadge: React.FC<{ category: string; size?: number }> = ({
  category,
  size = 44,
}) => {
  const bg = CATEGORY_COLORS[category] || '#F5F5F5';
  const icon = categoryIcons[category] || '💡';
  return (
    <View
      style={[
        {
          width: size,
          height: size,
          borderRadius: size / 2.5,
          backgroundColor: bg,
          alignItems: 'center',
          justifyContent: 'center',
        },
      ]}
    >
      <Text style={{ fontSize: size * 0.45 }}>{icon}</Text>
    </View>
  );
};

// ─── Transaction Row ────────────────────────────────────────────
interface TxRowProps {
  tx: Transaction;
  onPress?: () => void;
}

export const TransactionRow: React.FC<TxRowProps> = ({ tx, onPress }) => {
  const isIncome = tx.type === 'income';
  return (
    <TouchableOpacity style={txStyles.row} onPress={onPress} activeOpacity={0.75}>
      <CategoryBadge category={tx.category} size={46} />
      <View style={txStyles.info}>
        <Text style={txStyles.title} numberOfLines={1}>{tx.title}</Text>
        <Text style={txStyles.sub}>{tx.category} · {dayjs(tx.date).format('MMM D')}</Text>
      </View>
      <Text style={[txStyles.amount, { color: isIncome ? Colors.income : Colors.expense }]}>
        {isIncome ? '+' : '-'}${tx.amount.toFixed(2)}
      </Text>
    </TouchableOpacity>
  );
};

const txStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  info: { flex: 1 },
  title: {
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.semibold,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  sub: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
  },
  amount: {
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.bold,
  },
});

// ─── Section Header ─────────────────────────────────────────────
export const SectionHeader: React.FC<{
  title: string;
  action?: string;
  onAction?: () => void;
  style?: ViewStyle;
}> = ({ title, action, onAction, style }) => (
  <View style={[{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, style]}>
    <Text style={{ fontSize: Typography.sizes.xl, fontWeight: Typography.weights.bold, color: Colors.textPrimary }}>
      {title}
    </Text>
    {action && (
      <TouchableOpacity
        onPress={onAction}
        style={{
          backgroundColor: Colors.primaryPale,
          paddingHorizontal: Spacing.md,
          paddingVertical: 6,
          borderRadius: Radius.full,
        }}
      >
        <Text style={{ fontSize: Typography.sizes.sm, color: Colors.primary, fontWeight: Typography.weights.semibold }}>
          {action}
        </Text>
      </TouchableOpacity>
    )}
  </View>
);

// ─── Stat Ring (donut) ──────────────────────────────────────────
export const StatRing: React.FC<{
  size?: number;
  progress: number;
  color?: string;
  children?: React.ReactNode;
}> = ({ size = 80, progress, color = Colors.primary, children }) => {
  // Simple CSS-driven ring using border trick
  const strokeWidth = size * 0.1;
  const radius = (size - strokeWidth) / 2;
  const clipped = Math.min(Math.max(progress, 0), 1);
  // We use a View-based approach (no SVG dep)
  const angle = clipped * 360;
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: strokeWidth,
        borderColor: color + '30',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Fill arc using two half-masks */}
      {clipped > 0 && (
        <View
          style={{
            position: 'absolute',
            width: size,
            height: size,
            borderRadius: size / 2,
            borderWidth: strokeWidth,
            borderColor: 'transparent',
            borderTopColor: color,
            borderRightColor: clipped > 0.25 ? color : 'transparent',
            borderBottomColor: clipped > 0.5 ? color : 'transparent',
            borderLeftColor: clipped > 0.75 ? color : 'transparent',
            transform: [{ rotate: '-45deg' }],
          }}
        />
      )}
      {children}
    </View>
  );
};

// ─── Pill Tag ────────────────────────────────────────────────────
export const Pill: React.FC<{ label: string; active?: boolean; onPress?: () => void }> = ({
  label,
  active = false,
  onPress,
}) => (
  <TouchableOpacity
    onPress={onPress}
    style={{
      paddingHorizontal: Spacing.base,
      paddingVertical: 8,
      borderRadius: Radius.full,
      backgroundColor: active ? Colors.primary : Colors.white,
      borderWidth: 1.5,
      borderColor: active ? Colors.primary : Colors.border,
      ...Shadow.sm,
    }}
    activeOpacity={0.75}
  >
    <Text
      style={{
        fontSize: Typography.sizes.sm,
        fontWeight: Typography.weights.semibold,
        color: active ? Colors.white : Colors.textSecondary,
      }}
    >
      {label}
    </Text>
  </TouchableOpacity>
);
