// src/screens/BillsScreen.tsx

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Animated,
} from 'react-native';
import { Colors, Typography, Spacing, Radius, Shadow } from '../theme';
import { useStore } from '../hooks/useStore';
import dayjs from 'dayjs';

export const BillsScreen: React.FC = () => {
  const { bills, toggleBill } = useStore();
  const [activeTab, setActiveTab] = useState<'payments' | 'paid' | 'subscriptions'>('payments');

  const amountPaid = bills.filter(b => b.isPaid).reduce((s, b) => s + b.amount, 0);
  const totalAmount = bills.reduce((s, b) => s + b.amount, 0);
  const dueBills = bills.filter(b => !b.isPaid);
  const paidBills = bills.filter(b => b.isPaid);

  const displayBills = activeTab === 'paid' ? paidBills : dueBills;

  const ringProgress = amountPaid / totalAmount;
  const ringDeg = ringProgress * 270; // 270° ring

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Bills</Text>
        <TouchableOpacity style={styles.moreBtn}>
          <Text style={styles.moreIcon}>•••</Text>
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {(['payments', 'paid', 'subscriptions'] as const).map(tab => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Ring Chart */}
        <View style={styles.ringSection}>
          <View style={styles.ringWrap}>
            {/* Background ring */}
            <View style={styles.ringBg} />
            {/* Progress ring using border trick */}
            <View style={[styles.ringProgress, {
              borderTopColor: Colors.primary,
              borderRightColor: ringProgress > 0.25 ? Colors.primary : 'transparent',
              borderBottomColor: ringProgress > 0.5 ? Colors.primary : 'transparent',
              borderLeftColor: ringProgress > 0.75 ? Colors.primary : 'transparent',
              transform: [{ rotate: '-135deg' }],
            }]} />
            {/* Center */}
            <View style={styles.ringCenter}>
              <Text style={styles.ringLabel}>Amount Paid</Text>
              <Text style={styles.ringAmount}>${amountPaid.toFixed(0)}</Text>
              <Text style={styles.ringTotal}>of ${totalAmount.toFixed(0)}</Text>
            </View>
          </View>
        </View>

        {/* Tip card */}
        {dueBills.length > 0 && (
          <View style={styles.tipCard}>
            <View style={styles.tipIconWrap}>
              <Text style={styles.tipIcon}>S</Text>
            </View>
            <View style={styles.tipInfo}>
              <Text style={styles.tipText}>
                You paid <Text style={styles.tipBold}>$50 more</Text> on your cell phone bill
              </Text>
              <TouchableOpacity style={styles.trendBtn}>
                <Text style={styles.trendBtnText}>Go to trends</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.tipAction}>
              <Text style={styles.tipActionIcon}>📊</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Due Section */}
        <View style={styles.dueHeader}>
          <Text style={styles.dueTitle}>
            {activeTab === 'paid' ? 'Paid' : 'Due'}
          </Text>
          <TouchableOpacity style={styles.allDuesBtn}>
            <Text style={styles.allDuesText}>All {activeTab === 'paid' ? 'Paid' : 'Dues'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.billsList}>
          {displayBills.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>🎉</Text>
              <Text style={styles.emptyText}>All bills paid!</Text>
            </View>
          ) : (
            displayBills.map((bill, i) => {
              const isOverdue = !bill.isPaid && dayjs(bill.dueDate).isBefore(dayjs());
              return (
                <View key={bill.id} style={styles.billCard}>
                  <View style={styles.billLeft}>
                    <View style={[
                      styles.billIconWrap,
                      { backgroundColor: bill.isPaid ? Colors.incomeLight : (isOverdue ? Colors.expenseLight : Colors.primaryPale) }
                    ]}>
                      <Text style={styles.billIcon}>{bill.icon}</Text>
                    </View>
                    <View>
                      <Text style={styles.billTitle}>{bill.title}</Text>
                      <Text style={[
                        styles.billDue,
                        isOverdue && { color: Colors.expense }
                      ]}>
                        {bill.isPaid ? 'Paid' : (isOverdue ? 'Overdue' : `Due ${dayjs(bill.dueDate).format('MMM D')}`)}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.billRight}>
                    <Text style={styles.billAmount}>${bill.amount.toFixed(2)}</Text>
                    <TouchableOpacity
                      style={[styles.billCheck, bill.isPaid && styles.billCheckDone]}
                      onPress={() => toggleBill(bill.id)}
                    >
                      <Text style={styles.billCheckText}>{bill.isPaid ? '✓' : ''}</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })
          )}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.xl + 8,
    paddingBottom: Spacing.sm,
  },
  headerTitle: {
    fontSize: Typography.sizes.xxl,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  moreBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moreIcon: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
    letterSpacing: 2,
  },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.base,
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  tab: {
    paddingHorizontal: Spacing.base,
    paddingVertical: 8,
    borderRadius: Radius.full,
  },
  tabActive: {
    backgroundColor: Colors.primary,
  },
  tabText: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.medium,
    color: Colors.textMuted,
  },
  tabTextActive: {
    color: Colors.white,
    fontWeight: Typography.weights.semibold,
  },
  scroll: { paddingHorizontal: Spacing.base },
  ringSection: {
    alignItems: 'center',
    marginVertical: Spacing.lg,
  },
  ringWrap: {
    width: 200,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  ringBg: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 18,
    borderColor: Colors.primaryPale,
  },
  ringProgress: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 18,
    borderColor: 'transparent',
  },
  ringCenter: {
    alignItems: 'center',
  },
  ringLabel: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
    marginBottom: 2,
  },
  ringAmount: {
    fontSize: Typography.sizes.xxl,
    fontWeight: Typography.weights.black,
    color: Colors.textPrimary,
    letterSpacing: -1,
  },
  ringTotal: {
    fontSize: Typography.sizes.sm,
    color: Colors.textMuted,
  },
  tipCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    padding: Spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.base,
    gap: Spacing.md,
    ...Shadow.sm,
  },
  tipIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primaryPale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipIcon: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  tipInfo: { flex: 1 },
  tipText: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    lineHeight: 18,
    marginBottom: 6,
  },
  tipBold: { fontWeight: Typography.weights.bold, color: Colors.textPrimary },
  trendBtn: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: 5,
    alignSelf: 'flex-start',
  },
  trendBtnText: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.semibold,
    color: Colors.textPrimary,
  },
  tipAction: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.backgroundPurple,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipActionIcon: { fontSize: 18 },
  dueHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  dueTitle: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  allDuesBtn: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    backgroundColor: Colors.primaryPale,
    borderRadius: Radius.full,
  },
  allDuesText: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.semibold,
    color: Colors.primary,
  },
  billsList: { gap: Spacing.sm },
  billCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    padding: Spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...Shadow.sm,
  },
  billLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  billIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  billIcon: { fontSize: 22 },
  billTitle: {
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.semibold,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  billDue: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
  },
  billRight: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  billAmount: {
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  billCheck: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  billCheckDone: {
    backgroundColor: Colors.income,
    borderColor: Colors.income,
  },
  billCheckText: {
    fontSize: 13,
    color: Colors.white,
    fontWeight: Typography.weights.bold,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.xxxl,
  },
  emptyEmoji: { fontSize: 48, marginBottom: Spacing.md },
  emptyText: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.semibold,
    color: Colors.textMuted,
  },
});
