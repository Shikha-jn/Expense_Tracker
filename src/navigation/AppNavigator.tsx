// src/navigation/AppNavigator.tsx

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

import { HomeScreen } from '../screens/HomeScreen';
import { StatsScreen } from '../screens/StatsScreen';
import { BillsScreen } from '../screens/BillsScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { AddTransactionScreen } from '../screens/AddTransactionScreen';
import { OnboardingScreen } from '../screens/OnboardingScreen';

import { Colors, Typography, Spacing, Shadow, Radius } from '../theme';
import { RootStackParamList, MainTabParamList } from '../types';
import { useStore } from '../hooks/useStore';

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

const TAB_CONFIG: Record<string, { active: string; inactive: string; label: string }> = {
  Home: { active: '🏠', inactive: '🏠', label: 'Home' },
  Stats: { active: '📊', inactive: '📊', label: 'Stats' },
  Bills: { active: '📋', inactive: '📋', label: 'Bills' },
  Profile: { active: '👤', inactive: '👤', label: 'Profile' },
};

function CustomTabBar({ state, navigation }: any) {
  const insets = useSafeAreaInsets();
  const { bills } = useStore();
  const unpaidBills = bills.filter(b => !b.isPaid).length;

  return (
    <View style={[styles.tabBar, { paddingBottom: insets.bottom || Spacing.md }]}>
      {state.routes.map((route: any, index: number) => {
        const isFocused = state.index === index;
        const cfg = TAB_CONFIG[route.name] || { active: '•', inactive: '•', label: route.name };
        const showBadge = route.name === 'Bills' && unpaidBills > 0;

        return (
          <TouchableOpacity
            key={route.key}
            style={styles.tabItem}
            onPress={() => {
              const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
              if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name);
            }}
            activeOpacity={0.7}
          >
            {isFocused && <View style={styles.tabPill} />}
            <View style={styles.tabIconRow}>
              <Text style={[styles.tabIcon, !isFocused && { opacity: 0.4 }]}>
                {isFocused ? cfg.active : cfg.inactive}
              </Text>
              {showBadge && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{unpaidBills}</Text>
                </View>
              )}
            </View>
            <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>
              {cfg.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Stats" component={StatsScreen} />
      <Tab.Screen name="Bills" component={BillsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// Placeholder screens
const AllCardsScreen = () => (
  <View style={{ flex: 1, backgroundColor: Colors.background, alignItems: 'center', justifyContent: 'center' }}>
    <Text style={{ fontSize: 48 }}>💳</Text>
    <Text style={{ fontSize: Typography.sizes.xl, fontWeight: Typography.weights.bold, color: Colors.textPrimary, marginTop: 16 }}>All Cards</Text>
  </View>
);

const TransactionDetailScreen = () => (
  <View style={{ flex: 1, backgroundColor: Colors.background, alignItems: 'center', justifyContent: 'center' }}>
    <Text style={{ fontSize: 48 }}>🧾</Text>
    <Text style={{ fontSize: Typography.sizes.xl, fontWeight: Typography.weights.bold, color: Colors.textPrimary, marginTop: 16 }}>Transaction Detail</Text>
  </View>
);

export function AppNavigator() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen
            name="AddTransaction"
            component={AddTransactionScreen}
            options={{ presentation: 'modal' }}
          />
          <Stack.Screen name="AllCards" component={AllCardsScreen} />
          <Stack.Screen name="TransactionDetail" component={TransactionDetailScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    paddingTop: Spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
    ...Shadow.lg,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 4,
  },
  tabPill: {
    position: 'absolute',
    top: 0,
    width: 28,
    height: 3,
    borderRadius: 2,
    backgroundColor: Colors.primary,
  },
  tabIconRow: {
    position: 'relative',
    marginBottom: 2,
  },
  tabIcon: { fontSize: 22 },
  badge: {
    position: 'absolute',
    top: -4,
    right: -10,
    backgroundColor: Colors.expense,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 1.5,
    borderColor: Colors.white,
  },
  badgeText: {
    color: Colors.white,
    fontSize: 9,
    fontWeight: Typography.weights.bold,
  },
  tabLabel: {
    fontSize: 10,
    color: Colors.textMuted,
    fontWeight: Typography.weights.medium,
  },
  tabLabelActive: {
    color: Colors.primary,
    fontWeight: Typography.weights.bold,
  },
});
