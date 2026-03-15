// src/types/index.ts

export type TransactionType = 'income' | 'expense';

export type Category =
  | 'Food'
  | 'Transport'
  | 'Shopping'
  | 'Bills'
  | 'Health'
  | 'Entertainment'
  | 'Salary'
  | 'Freelance'
  | 'Investment'
  | 'Other';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: Category;
  title: string;
  note?: string;
  date: string; // ISO
  cardId?: string;
}

export interface Card {
  id: string;
  type: 'visa' | 'mastercard';
  number: string; // last 4 digits
  holder: string;
  expiry: string;
  color: 'peach' | 'blue' | 'dark';
  balance: number;
}

export interface Bill {
  id: string;
  title: string;
  amount: number;
  dueDate: string;
  isPaid: boolean;
  category: Category;
  icon: string;
  recurring: boolean;
}

export interface Budget {
  category: Category;
  limit: number;
  spent: number;
  icon: string;
  color: string;
}

export type RootStackParamList = {
  MainTabs: undefined;
  AddTransaction: { type?: TransactionType };
  TransactionDetail: { transactionId: string };
  AllCards: undefined;
  AllBills: undefined;
  Onboarding: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Stats: undefined;
  Bills: undefined;
  Profile: undefined;
};
