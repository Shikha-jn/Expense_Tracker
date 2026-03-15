// src/screens/HomeScreen.tsx

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Animated,
  Dimensions,
  FlatList,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Colors, Typography, Spacing, Radius, Shadow } from '../theme';
import { CreditCard } from '../components/CreditCard';
import { TransactionRow, SectionHeader, CategoryBadge } from '../components/index';
import { useStore } from '../hooks/useStore';
import { cards } from '../data/mockData';
import { RootStackParamList } from '../types';
import dayjs from 'dayjs';

type Nav = StackNavigationProp<RootStackParamList>;

const { width } = Dimensions.get('window');

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { transactions, totalIncome, totalExpense, balance, todayTotal } = useStore();
  const [activeCard, setActiveCard] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;

  const recentTx = transactions.slice(0, 5);
  const monthSpend = transactions
    .filter(t => {
      const d = dayjs(t.date);
      return d.month() === dayjs().month() && t.type === 'expense';
    })
    .reduce((s, t) => s + t.amount, 0);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hi, Imran 👋</Text>
            <Text style={styles.subGreeting}>Let's check your finances</Text>
          </View>
          <TouchableOpacity style={styles.bellBtn}>
            <Text style={styles.bellIcon}>🔔</Text>
            <View style={styles.notifDot} />
          </TouchableOpacity>
        </View>

        {/* Alert Banner */}
        <View style={styles.alertBanner}>
          <Text style={styles.alertText}>
            You have <Text style={styles.alertBold}>3 recurring charges</Text> that are due at the beginning of next month.
          </Text>
          <View style={styles.alertIcon}>
            <Text>📋</Text>
          </View>
        </View>

        {/* Summary Stats */}
        <View style={styles.statsRow}>
          <View style={[styles.statCard, { flex: 1 }]}>
            <View style={styles.statRingWrap}>
              <View style={[styles.statRing, { borderColor: Colors.mint + '40' }]}>
                <View style={[styles.statRingFill, {
                  borderTopColor: Colors.mint,
                  borderRightColor: Colors.mint,
                }]} />
              </View>
            </View>
            <View>
              <Text style={styles.statPeriod}>Today</Text>
              <Text style={styles.statAmount}>
                <Text style={styles.statCurrency}>$</Text>
                <Text style={styles.statWhole}>{Math.floor(todayTotal)}</Text>
                <Text style={styles.statDec}>.{(todayTotal % 1).toFixed(2).slice(2)}</Text>
              </Text>
            </View>
          </View>

          <View style={styles.statDivider} />

          <View style={[styles.statCard, { flex: 1 }]}>
            <View style={styles.statRingWrap}>
              <View style={[styles.statRing, { borderColor: Colors.primary + '40' }]}>
                <View style={[styles.statRingFill, {
                  borderTopColor: Colors.primary,
                  borderRightColor: Colors.primary,
                  borderBottomColor: Colors.primary,
                }]} />
              </View>
            </View>
            <View>
              <Text style={styles.statPeriod}>March</Text>
              <Text style={styles.statAmount}>
                <Text style={styles.statCurrency}>$</Text>
                <Text style={styles.statWhole}>{Math.floor(monthSpend)}</Text>
                <Text style={styles.statDec}>.{(monthSpend % 1).toFixed(2).slice(2)}</Text>
              </Text>
            </View>
          </View>
        </View>

        {/* Cards Section */}
        <SectionHeader
          title="Cards"
          action="All Cards"
          onAction={() => navigation.navigate('AllCards')}
          style={styles.sectionHeader}
        />

        <Animated.FlatList
          data={cards}
          keyExtractor={item => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          snapToInterval={width - Spacing.base * 2 + Spacing.md}
          decelerationRate="fast"
          contentContainerStyle={{ paddingRight: Spacing.base }}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            { useNativeDriver: false }
          )}
          onMomentumScrollEnd={e => {
            const idx = Math.round(e.nativeEvent.contentOffset.x / (width - Spacing.base * 2 + Spacing.md));
            setActiveCard(idx);
          }}
          renderItem={({ item, index }) => (
            <View style={{ marginRight: index < cards.length - 1 ? Spacing.md : 0 }}>
              <CreditCard card={item} />
            </View>
          )}
        />

        {/* Card dots */}
        <View style={styles.cardDots}>
          {cards.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, i === activeCard && styles.dotActive]}
            />
          ))}
        </View>

        {/* Spending Analysis */}
        <SectionHeader
          title="Spending Analysis"
          action="Details"
          onAction={() => navigation.navigate('Stats' as any)}
          style={styles.sectionHeader}
        />

        <View style={styles.spendingRow}>
          <View style={[styles.spendCard, { backgroundColor: Colors.incomeLight }]}>
            <Text style={styles.spendIcon}>📈</Text>
            <Text style={styles.spendLabel}>Income</Text>
            <Text style={[styles.spendAmt, { color: Colors.income }]}>+${totalIncome.toFixed(0)}</Text>
          </View>
          <View style={[styles.spendCard, { backgroundColor: Colors.expenseLight }]}>
            <Text style={styles.spendIcon}>📉</Text>
            <Text style={styles.spendLabel}>Expenses</Text>
            <Text style={[styles.spendAmt, { color: Colors.expense }]}>-${totalExpense.toFixed(0)}</Text>
          </View>
          <View style={[styles.spendCard, { backgroundColor: Colors.primaryPale }]}>
            <Text style={styles.spendIcon}>💰</Text>
            <Text style={styles.spendLabel}>Savings</Text>
            <Text style={[styles.spendAmt, { color: Colors.primary }]}>${(totalIncome - totalExpense).toFixed(0)}</Text>
          </View>
        </View>

        {/* Recent Transactions */}
        <SectionHeader
          title="Recent"
          action="See All"
          style={styles.sectionHeader}
        />

        <View style={styles.txCard}>
          {recentTx.map((tx, i) => (
            <View key={tx.id}>
              <TransactionRow
                tx={tx}
                onPress={() => navigation.navigate('TransactionDetail', { transactionId: tx.id })}
              />
              {i < recentTx.length - 1 && <View style={styles.txDivider} />}
            </View>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddTransaction', {})}
        activeOpacity={0.85}
      >
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { paddingHorizontal: Spacing.base },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingTop: Spacing.xl + 8,
    paddingBottom: Spacing.md,
  },
  greeting: {
    fontSize: Typography.sizes.xxl,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  subGreeting: {
    fontSize: Typography.sizes.sm,
    color: Colors.textMuted,
    marginTop: 2,
  },
  bellBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.sm,
  },
  bellIcon: { fontSize: 20 },
  notifDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.expense,
    borderWidth: 1.5,
    borderColor: Colors.white,
  },
  alertBanner: {
    backgroundColor: Colors.mintPale,
    borderRadius: Radius.xl,
    padding: Spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.base,
    borderWidth: 1,
    borderColor: Colors.mintLight,
    gap: Spacing.md,
  },
  alertText: {
    flex: 1,
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  alertBold: { fontWeight: Typography.weights.bold, color: Colors.textPrimary },
  alertIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    padding: Spacing.base,
    marginBottom: Spacing.lg,
    alignItems: 'center',
    ...Shadow.sm,
  },
  statCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  statRingWrap: { position: 'relative' },
  statRing: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 5,
  },
  statRingFill: {
    position: 'absolute',
    top: -5,
    left: -5,
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 5,
    borderColor: 'transparent',
    transform: [{ rotate: '-45deg' }],
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.border,
    marginHorizontal: Spacing.md,
  },
  statPeriod: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
    fontWeight: Typography.weights.medium,
    marginBottom: 2,
  },
  statAmount: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  statCurrency: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  statWhole: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.black,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  statDec: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  sectionHeader: {
    marginBottom: Spacing.md,
    marginTop: Spacing.lg,
  },
  cardDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginTop: Spacing.md,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.border,
  },
  dotActive: {
    backgroundColor: Colors.primary,
    width: 18,
  },
  spendingRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  spendCard: {
    flex: 1,
    borderRadius: Radius.xl,
    padding: Spacing.md,
    alignItems: 'center',
    gap: 4,
  },
  spendIcon: { fontSize: 22 },
  spendLabel: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
    fontWeight: Typography.weights.medium,
  },
  spendAmt: {
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.bold,
  },
  txCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    paddingHorizontal: Spacing.base,
    ...Shadow.sm,
  },
  txDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.borderLight,
  },
  fab: {
    position: 'absolute',
    bottom: 28,
    right: Spacing.base,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.lg,
  },
  fabIcon: {
    fontSize: 30,
    color: Colors.white,
    fontWeight: Typography.weights.regular,
    lineHeight: 34,
  },
});
