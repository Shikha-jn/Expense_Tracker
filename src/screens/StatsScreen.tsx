// src/screens/StatsScreen.tsx

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import { Colors, Typography, Spacing, Radius, Shadow } from '../theme';
import { useStore } from '../hooks/useStore';
import { budgets, categoryIcons } from '../data/mockData';
import { CategoryBadge, Pill } from '../components/index';
import { Category } from '../types';
import dayjs from 'dayjs';

const { width } = Dimensions.get('window');

const PERIODS = ['Week', 'Month', 'Year'] as const;
type Period = typeof PERIODS[number];

// Mini bar chart (7 bars)
const barData = [45, 90, 60, 120, 80, 140, 95];

export const StatsScreen: React.FC = () => {
  const { transactions, totalIncome, totalExpense } = useStore();
  const [period, setPeriod] = useState<Period>('Month');
  const [tab, setTab] = useState<'expenses' | 'income'>('expenses');

  const maxBar = Math.max(...barData);
  const savingsRate = ((totalIncome - totalExpense) / totalIncome) * 100;

  // Group expenses by category
  const categoryTotals = transactions
    .filter(t => t.type === tab.replace('s', '') as any)
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {} as Record<string, number>);

  const sortedCategories = Object.entries(categoryTotals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const totalForPie = sortedCategories.reduce((s, [, v]) => s + v, 0);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Analytics</Text>
          <TouchableOpacity style={styles.calBtn}>
            <Text style={styles.calIcon}>📅</Text>
          </TouchableOpacity>
        </View>

        {/* Period pills */}
        <View style={styles.periodRow}>
          {PERIODS.map(p => (
            <Pill key={p} label={p} active={period === p} onPress={() => setPeriod(p)} />
          ))}
        </View>

        {/* Summary cards */}
        <View style={styles.summaryRow}>
          <View style={[styles.summaryCard, { backgroundColor: Colors.incomeLight }]}>
            <Text style={styles.summaryIcon}>💵</Text>
            <Text style={styles.summaryLabel}>Income</Text>
            <Text style={[styles.summaryAmt, { color: Colors.income }]}>
              +${totalIncome.toLocaleString()}
            </Text>
          </View>
          <View style={[styles.summaryCard, { backgroundColor: Colors.expenseLight }]}>
            <Text style={styles.summaryIcon}>💸</Text>
            <Text style={styles.summaryLabel}>Expenses</Text>
            <Text style={[styles.summaryAmt, { color: Colors.expense }]}>
              -${totalExpense.toLocaleString()}
            </Text>
          </View>
        </View>

        {/* Savings rate */}
        <View style={styles.savingsCard}>
          <View style={styles.savingsLeft}>
            <Text style={styles.savingsLabel}>Savings Rate</Text>
            <Text style={styles.savingsRate}>{savingsRate.toFixed(1)}%</Text>
            <Text style={styles.savingsSub}>
              ${(totalIncome - totalExpense).toFixed(0)} saved this month
            </Text>
          </View>
          <View style={styles.savingsRing}>
            <View style={[styles.savingsRingBg]} />
            <View style={[styles.savingsRingFill, {
              borderTopColor: Colors.primary,
              borderRightColor: savingsRate > 25 ? Colors.primary : 'transparent',
              borderBottomColor: savingsRate > 50 ? Colors.primary : 'transparent',
              borderLeftColor: savingsRate > 75 ? Colors.primary : 'transparent',
            }]} />
            <View style={styles.savingsRingCenter}>
              <Text style={styles.savingsRingText}>{Math.round(savingsRate)}%</Text>
            </View>
          </View>
        </View>

        {/* Bar chart */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Daily Spending</Text>
          <View style={styles.barChart}>
            {barData.map((val, i) => {
              const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
              const isToday = i === 6;
              const barH = (val / maxBar) * 100;
              return (
                <View key={i} style={styles.barCol}>
                  <View style={styles.barBg}>
                    <View
                      style={[
                        styles.barFill,
                        {
                          height: `${barH}%` as any,
                          backgroundColor: isToday ? Colors.primary : Colors.primaryPale,
                        },
                      ]}
                    />
                  </View>
                  <Text style={[styles.barLabel, isToday && { color: Colors.primary }]}>
                    {days[i]}
                  </Text>
                  {isToday && (
                    <View style={styles.barDot} />
                  )}
                </View>
              );
            })}
          </View>
        </View>

        {/* Category breakdown */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>By Category</Text>
          <View style={styles.tabRow}>
            <TouchableOpacity
              style={[styles.tabBtn, tab === 'expenses' && styles.tabBtnActive]}
              onPress={() => setTab('expenses')}
            >
              <Text style={[styles.tabBtnText, tab === 'expenses' && styles.tabBtnTextActive]}>
                Expenses
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tabBtn, tab === 'income' && styles.tabBtnActive]}
              onPress={() => setTab('income')}
            >
              <Text style={[styles.tabBtnText, tab === 'income' && styles.tabBtnTextActive]}>
                Income
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.categoryList}>
          {sortedCategories.map(([cat, amt]) => {
            const pct = (amt / totalForPie) * 100;
            return (
              <View key={cat} style={styles.catRow}>
                <CategoryBadge category={cat as Category} size={42} />
                <View style={styles.catInfo}>
                  <View style={styles.catTop}>
                    <Text style={styles.catName}>{cat}</Text>
                    <Text style={styles.catAmt}>${amt.toFixed(0)}</Text>
                  </View>
                  <View style={styles.catBarBg}>
                    <View style={[styles.catBarFill, { width: `${pct}%` as any }]} />
                  </View>
                  <Text style={styles.catPct}>{pct.toFixed(0)}% of total</Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* Budget tracking */}
        <Text style={[styles.sectionTitle, { marginTop: Spacing.xl, marginBottom: Spacing.md }]}>
          Budget Tracking
        </Text>
        <View style={styles.budgetList}>
          {budgets.map(b => {
            const over = b.spent > b.limit;
            const pct = Math.min((b.spent / b.limit) * 100, 100);
            return (
              <View key={b.category} style={styles.budgetCard}>
                <View style={styles.budgetTop}>
                  <View style={styles.budgetLeft}>
                    <Text style={styles.budgetIcon}>{b.icon}</Text>
                    <Text style={styles.budgetCat}>{b.category}</Text>
                  </View>
                  <Text style={[styles.budgetAmt, over && { color: Colors.expense }]}>
                    ${b.spent.toFixed(0)}
                    <Text style={styles.budgetLimit}> / ${b.limit}</Text>
                  </Text>
                </View>
                <View style={styles.budgetBarBg}>
                  <View style={[
                    styles.budgetBarFill,
                    {
                      width: `${pct}%` as any,
                      backgroundColor: over ? Colors.expense : b.color,
                    },
                  ]} />
                </View>
                {over && (
                  <Text style={styles.budgetOver}>
                    ⚠ Over by ${(b.spent - b.limit).toFixed(0)}
                  </Text>
                )}
              </View>
            );
          })}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { paddingHorizontal: Spacing.base },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.xl + 8,
    paddingBottom: Spacing.md,
  },
  headerTitle: {
    fontSize: Typography.sizes.xxl,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  calBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.sm,
  },
  calIcon: { fontSize: 20 },
  periodRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.base,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  summaryCard: {
    flex: 1,
    borderRadius: Radius.xl,
    padding: Spacing.base,
    alignItems: 'flex-start',
    gap: 4,
  },
  summaryIcon: { fontSize: 22 },
  summaryLabel: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
    fontWeight: Typography.weights.medium,
  },
  summaryAmt: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.black,
    letterSpacing: -0.5,
  },
  savingsCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    padding: Spacing.base,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
    ...Shadow.sm,
  },
  savingsLeft: { flex: 1 },
  savingsLabel: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
    marginBottom: 4,
  },
  savingsRate: {
    fontSize: Typography.sizes.xxxl,
    fontWeight: Typography.weights.black,
    color: Colors.textPrimary,
    letterSpacing: -1,
  },
  savingsSub: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
    marginTop: 4,
  },
  savingsRing: {
    width: 80,
    height: 80,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  savingsRingBg: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 8,
    borderColor: Colors.primaryPale,
  },
  savingsRingFill: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 8,
    borderColor: 'transparent',
    transform: [{ rotate: '-45deg' }],
  },
  savingsRingCenter: { alignItems: 'center' },
  savingsRingText: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  chartCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    padding: Spacing.base,
    marginBottom: Spacing.md,
    ...Shadow.sm,
  },
  chartTitle: {
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.semibold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  barChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 120,
    gap: Spacing.sm,
  },
  barCol: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  barBg: {
    flex: 1,
    width: '100%',
    backgroundColor: Colors.borderLight,
    borderRadius: 6,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    borderRadius: 6,
  },
  barLabel: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
    fontWeight: Typography.weights.medium,
  },
  barDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
    marginTop: Spacing.sm,
  },
  sectionTitle: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  tabRow: {
    flexDirection: 'row',
    backgroundColor: Colors.borderLight,
    borderRadius: Radius.full,
    padding: 3,
  },
  tabBtn: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 5,
    borderRadius: Radius.full,
  },
  tabBtnActive: { backgroundColor: Colors.white, ...Shadow.sm },
  tabBtnText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
    fontWeight: Typography.weights.medium,
  },
  tabBtnTextActive: { color: Colors.textPrimary, fontWeight: Typography.weights.semibold },
  categoryList: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    padding: Spacing.base,
    gap: Spacing.md,
    ...Shadow.sm,
  },
  catRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  catInfo: { flex: 1 },
  catTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  catName: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.semibold,
    color: Colors.textPrimary,
  },
  catAmt: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  catBarBg: {
    height: 6,
    backgroundColor: Colors.borderLight,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 2,
  },
  catBarFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },
  catPct: {
    fontSize: Typography.sizes.xs - 1,
    color: Colors.textMuted,
  },
  budgetList: { gap: Spacing.sm },
  budgetCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    padding: Spacing.base,
    ...Shadow.sm,
  },
  budgetTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  budgetLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  budgetIcon: { fontSize: 20 },
  budgetCat: {
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.semibold,
    color: Colors.textPrimary,
  },
  budgetAmt: {
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  budgetLimit: {
    fontWeight: Typography.weights.regular,
    color: Colors.textMuted,
    fontSize: Typography.sizes.sm,
  },
  budgetBarBg: {
    height: 8,
    backgroundColor: Colors.borderLight,
    borderRadius: 4,
    overflow: 'hidden',
  },
  budgetBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  budgetOver: {
    fontSize: Typography.sizes.xs,
    color: Colors.expense,
    marginTop: 4,
    fontWeight: Typography.weights.medium,
  },
});
