// src/screens/ProfileScreen.tsx

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Switch,
} from 'react-native';
import { Colors, Typography, Spacing, Radius, Shadow } from '../theme';
import { useStore } from '../hooks/useStore';

export const ProfileScreen: React.FC = () => {
  const { totalIncome, totalExpense } = useStore();
  const balance = totalIncome - totalExpense;
  const [dark, setDark] = React.useState(false);
  const [notifs, setNotifs] = React.useState(true);
  const [biometric, setBiometric] = React.useState(false);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>
        </View>

        {/* User card */}
        <View style={styles.userCard}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>IK</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>Imran Khan</Text>
            <Text style={styles.userEmail}>imran@email.com</Text>
          </View>
          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.editIcon}>✏️</Text>
          </TouchableOpacity>
        </View>

        {/* Balance summary */}
        <View style={styles.balanceRow}>
          <View style={[styles.balCard, { backgroundColor: Colors.incomeLight }]}>
            <Text style={styles.balLabel}>Income</Text>
            <Text style={[styles.balAmt, { color: Colors.income }]}>${totalIncome.toFixed(0)}</Text>
          </View>
          <View style={[styles.balCard, { backgroundColor: Colors.expenseLight }]}>
            <Text style={styles.balLabel}>Expenses</Text>
            <Text style={[styles.balAmt, { color: Colors.expense }]}>${totalExpense.toFixed(0)}</Text>
          </View>
          <View style={[styles.balCard, { backgroundColor: Colors.primaryPale }]}>
            <Text style={styles.balLabel}>Savings</Text>
            <Text style={[styles.balAmt, { color: Colors.primary }]}>${balance.toFixed(0)}</Text>
          </View>
        </View>

        {/* Settings */}
        <View style={styles.settingsSection}>
          <Text style={styles.settingsTitle}>Preferences</Text>
          <View style={styles.settingsCard}>
            {[
              { label: '🌙 Dark Mode', value: dark, onToggle: setDark },
              { label: '🔔 Notifications', value: notifs, onToggle: setNotifs },
              { label: '🔒 Biometric Lock', value: biometric, onToggle: setBiometric },
            ].map((item, i) => (
              <View key={item.label} style={[styles.settingRow, i > 0 && styles.settingBorder]}>
                <Text style={styles.settingLabel}>{item.label}</Text>
                <Switch
                  value={item.value}
                  onValueChange={item.onToggle}
                  trackColor={{ false: Colors.border, true: Colors.primaryLight }}
                  thumbColor={item.value ? Colors.primary : Colors.white}
                />
              </View>
            ))}
          </View>
        </View>

        <View style={styles.settingsSection}>
          <Text style={styles.settingsTitle}>Account</Text>
          <View style={styles.settingsCard}>
            {[
              { label: '💳 Payment Methods', icon: '›' },
              { label: '🔔 Notification Settings', icon: '›' },
              { label: '📤 Export Data', icon: '›' },
              { label: '🆘 Help & Support', icon: '›' },
              { label: '🚪 Log Out', icon: '›', danger: true },
            ].map((item, i) => (
              <TouchableOpacity
                key={item.label}
                style={[styles.settingRow, i > 0 && styles.settingBorder]}
                activeOpacity={0.7}
              >
                <Text style={[styles.settingLabel, item.danger && { color: Colors.expense }]}>
                  {item.label}
                </Text>
                <Text style={styles.settingArrow}>{item.icon}</Text>
              </TouchableOpacity>
            ))}
          </View>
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
    paddingTop: Spacing.xl + 8,
    paddingBottom: Spacing.md,
  },
  headerTitle: {
    fontSize: Typography.sizes.xxl,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  userCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    padding: Spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
    gap: Spacing.md,
    ...Shadow.sm,
  },
  avatarCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: Colors.white,
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
  },
  userInfo: { flex: 1 },
  userName: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  userEmail: {
    fontSize: Typography.sizes.sm,
    color: Colors.textMuted,
  },
  editBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.primaryPale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editIcon: { fontSize: 16 },
  balanceRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  balCard: {
    flex: 1,
    borderRadius: Radius.xl,
    padding: Spacing.md,
    alignItems: 'center',
    gap: 4,
  },
  balLabel: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
    fontWeight: Typography.weights.medium,
  },
  balAmt: {
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.bold,
  },
  settingsSection: { marginBottom: Spacing.xl },
  settingsTitle: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.semibold,
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: Spacing.sm,
  },
  settingsCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    ...Shadow.sm,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
  },
  settingBorder: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.borderLight,
  },
  settingLabel: {
    fontSize: Typography.sizes.base,
    color: Colors.textPrimary,
    fontWeight: Typography.weights.medium,
  },
  settingArrow: {
    fontSize: Typography.sizes.xl,
    color: Colors.textMuted,
  },
});
