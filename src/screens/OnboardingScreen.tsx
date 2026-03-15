// src/screens/OnboardingScreen.tsx

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors, Typography, Spacing, Radius, Shadow } from '../theme';

const steps = [
  {
    emoji: '💰',
    title: 'Budgeting is as Simple as What\'s Left Over.',
    items: [
      { icon: '📈', label: 'Your Income' },
      { icon: '📉', label: 'Your Expense' },
      { icon: '💎', label: 'Left over for savings' },
    ],
  },
];

export const OnboardingScreen: React.FC = () => {
  const navigation = useNavigation();
  const [step, setStep] = useState<'intro' | 'income' | 'expense'>('intro');
  const [income, setIncome] = useState('');
  const [expense, setExpense] = useState('');

  const handleContinue = () => {
    if (step === 'intro') setStep('income');
    else if (step === 'income') setStep('expense');
    else (navigation as any).replace('MainTabs');
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.backgroundMint} />

        {step === 'intro' && (
          <View style={styles.introWrap}>
            {/* Mint hero */}
            <View style={styles.heroSection}>
              <View style={styles.bagEmoji}>
                <Text style={styles.bagIcon}>💰</Text>
              </View>
              <View style={styles.floatingGems}>
                <Text style={{ fontSize: 24, position: 'absolute', top: 20, right: 20 }}>💎</Text>
                <Text style={{ fontSize: 18, position: 'absolute', top: 60, left: 10 }}>💳</Text>
                <Text style={{ fontSize: 20, position: 'absolute', bottom: 10, right: 40 }}>🟡</Text>
              </View>
            </View>

            <View style={styles.introContent}>
              <Text style={styles.introTitle}>
                Budgeting is as Simple as What's Left Over.
              </Text>

              <View style={styles.featureList}>
                {steps[0].items.map(item => (
                  <View key={item.label} style={styles.featureItem}>
                    <View style={styles.featureIconWrap}>
                      <Text style={styles.featureIcon}>{item.icon}</Text>
                    </View>
                    <Text style={styles.featureLabel}>{item.label}</Text>
                  </View>
                ))}
              </View>

              <TouchableOpacity style={styles.ctaBtn} onPress={handleContinue}>
                <Text style={styles.ctaBtnText}>Tell Us Your Monthly Income</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {step === 'income' && (
          <View style={styles.formWrap}>
            <Text style={styles.formEmoji}>📈</Text>
            <Text style={styles.formTitle}>What's your monthly income?</Text>
            <Text style={styles.formSub}>This helps us build your budget baseline</Text>
            <View style={styles.inputCard}>
              <Text style={styles.inputPrefix}>$</Text>
              <TextInput
                style={styles.bigInput}
                value={income}
                onChangeText={setIncome}
                placeholder="0.00"
                placeholderTextColor={Colors.textMuted}
                keyboardType="decimal-pad"
                autoFocus
              />
            </View>
            <TouchableOpacity style={styles.ctaBtn} onPress={handleContinue}>
              <Text style={styles.ctaBtnText}>Continue →</Text>
            </TouchableOpacity>
          </View>
        )}

        {step === 'expense' && (
          <View style={styles.formWrap}>
            <Text style={styles.formEmoji}>📉</Text>
            <Text style={styles.formTitle}>Estimated monthly expenses?</Text>
            <Text style={styles.formSub}>Bills, rent, food — your regular spending</Text>
            <View style={styles.inputCard}>
              <Text style={styles.inputPrefix}>$</Text>
              <TextInput
                style={styles.bigInput}
                value={expense}
                onChangeText={setExpense}
                placeholder="0.00"
                placeholderTextColor={Colors.textMuted}
                keyboardType="decimal-pad"
                autoFocus
              />
            </View>
            <TouchableOpacity style={styles.ctaBtn} onPress={handleContinue}>
              <Text style={styles.ctaBtnText}>Get Started 🚀</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundMint },
  introWrap: { flex: 1 },
  heroSection: {
    height: '45%',
    backgroundColor: Colors.mint + '30',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  bagEmoji: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.mint + '40',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bagIcon: { fontSize: 70 },
  floatingGems: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
  },
  introContent: {
    flex: 1,
    backgroundColor: Colors.white,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    padding: Spacing.xl,
    paddingTop: Spacing.xxl,
  },
  introTitle: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    lineHeight: 32,
    marginBottom: Spacing.xl,
  },
  featureList: { gap: Spacing.md, marginBottom: Spacing.xxl },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.base,
    backgroundColor: Colors.background,
    padding: Spacing.md,
    borderRadius: Radius.xl,
  },
  featureIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.sm,
  },
  featureIcon: { fontSize: 20 },
  featureLabel: {
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.semibold,
    color: Colors.textPrimary,
  },
  ctaBtn: {
    backgroundColor: Colors.textPrimary,
    borderRadius: Radius.xl,
    paddingVertical: Spacing.base + 2,
    alignItems: 'center',
    ...Shadow.md,
  },
  ctaBtnText: {
    color: Colors.white,
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.bold,
    letterSpacing: 0.3,
  },
  formWrap: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: Spacing.xl,
    paddingTop: Spacing.xxxl + Spacing.xl,
  },
  formEmoji: { fontSize: 60, marginBottom: Spacing.xl, textAlign: 'center' },
  formTitle: {
    fontSize: Typography.sizes.xxl,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
    textAlign: 'center',
  },
  formSub: {
    fontSize: Typography.sizes.base,
    color: Colors.textMuted,
    textAlign: 'center',
    marginBottom: Spacing.xxl,
  },
  inputCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    marginBottom: Spacing.xxl,
    ...Shadow.sm,
  },
  inputPrefix: {
    fontSize: Typography.sizes.xxxl,
    fontWeight: Typography.weights.black,
    color: Colors.primary,
    marginRight: Spacing.sm,
  },
  bigInput: {
    flex: 1,
    fontSize: Typography.sizes.xxxl,
    fontWeight: Typography.weights.black,
    color: Colors.textPrimary,
    letterSpacing: -1,
  },
});
