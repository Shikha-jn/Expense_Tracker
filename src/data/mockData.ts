// src/data/mockData.ts

import { Transaction, Card, Bill, Budget } from '../types';

export const cards: Card[] = [
  {
    id: 'c1',
    type: 'visa',
    number: '4061',
    holder: 'Imran Khan',
    expiry: '02/28',
    color: 'peach',
    balance: 4280.5,
  },
  {
    id: 'c2',
    type: 'visa',
    number: '9038',
    holder: 'Imran Khan',
    expiry: '08/26',
    color: 'blue',
    balance: 12045.0,
  },
  {
    id: 'c3',
    type: 'mastercard',
    number: '3312',
    holder: 'Imran Khan',
    expiry: '11/27',
    color: 'dark',
    balance: 880.75,
  },
];

const now = new Date();
const daysAgo = (d: number) => {
  const date = new Date(now.getTime() - d * 86400000);
  return date.toISOString();
};

export const transactions: Transaction[] = [
  { id: 't1', type: 'expense', amount: 45.5, category: 'Food', title: 'Starbucks Coffee', date: daysAgo(0), cardId: 'c1' },
  { id: 't2', type: 'expense', amount: 120.0, category: 'Shopping', title: 'Amazon Purchase', date: daysAgo(0), cardId: 'c1' },
  { id: 't3', type: 'income', amount: 3500.0, category: 'Salary', title: 'Monthly Salary', date: daysAgo(1), cardId: 'c2' },
  { id: 't4', type: 'expense', amount: 25.0, category: 'Transport', title: 'Uber Ride', date: daysAgo(1), cardId: 'c1' },
  { id: 't5', type: 'expense', amount: 180.0, category: 'Bills', title: 'Electricity Bill', date: daysAgo(2), cardId: 'c2' },
  { id: 't6', type: 'expense', amount: 60.0, category: 'Entertainment', title: 'Netflix + Spotify', date: daysAgo(2), cardId: 'c1' },
  { id: 't7', type: 'income', amount: 850.0, category: 'Freelance', title: 'Design Project', date: daysAgo(3), cardId: 'c2' },
  { id: 't8', type: 'expense', amount: 340.0, category: 'Shopping', title: 'H&M Clothes', date: daysAgo(3), cardId: 'c1' },
  { id: 't9', type: 'expense', amount: 92.0, category: 'Health', title: 'Pharmacy', date: daysAgo(4), cardId: 'c2' },
  { id: 't10', type: 'expense', amount: 15.0, category: 'Food', title: 'McDonald\'s', date: daysAgo(4), cardId: 'c1' },
  { id: 't11', type: 'income', amount: 200.0, category: 'Investment', title: 'Dividend Payment', date: daysAgo(5), cardId: 'c2' },
  { id: 't12', type: 'expense', amount: 55.0, category: 'Transport', title: 'Fuel', date: daysAgo(5), cardId: 'c1' },
  { id: 't13', type: 'expense', amount: 220.0, category: 'Bills', title: 'Internet Bill', date: daysAgo(6), cardId: 'c2' },
  { id: 't14', type: 'expense', amount: 78.0, category: 'Food', title: 'Grocery Store', date: daysAgo(7), cardId: 'c1' },
  { id: 't15', type: 'income', amount: 500.0, category: 'Freelance', title: 'Logo Design', date: daysAgo(8), cardId: 'c2' },
];

export const bills: Bill[] = [
  { id: 'b1', title: 'Home Rent', amount: 1200.0, dueDate: daysAgo(-5), isPaid: false, category: 'Bills', icon: '🏠', recurring: true },
  { id: 'b2', title: 'Netflix', amount: 15.99, dueDate: daysAgo(-3), isPaid: false, category: 'Entertainment', icon: '🎬', recurring: true },
  { id: 'b3', title: 'Gym Membership', amount: 49.0, dueDate: daysAgo(-2), isPaid: false, category: 'Health', icon: '💪', recurring: true },
  { id: 'b4', title: 'Cell Phone', amount: 80.0, dueDate: daysAgo(-1), isPaid: false, category: 'Bills', icon: '📱', recurring: true },
  { id: 'b5', title: 'Internet', amount: 55.0, dueDate: daysAgo(2), isPaid: true, category: 'Bills', icon: '🌐', recurring: true },
  { id: 'b6', title: 'Spotify', amount: 9.99, dueDate: daysAgo(3), isPaid: true, category: 'Entertainment', icon: '🎵', recurring: true },
  { id: 'b7', title: 'Water Bill', amount: 33.5, dueDate: daysAgo(5), isPaid: true, category: 'Bills', icon: '💧', recurring: true },
];

export const budgets: Budget[] = [
  { category: 'Food', limit: 400, spent: 138.5, icon: '🍔', color: '#F5A623' },
  { category: 'Shopping', limit: 300, spent: 460.0, icon: '🛍️', color: '#7C6FCD' },
  { category: 'Transport', limit: 150, spent: 80.0, icon: '🚗', color: '#4ECDC4' },
  { category: 'Entertainment', limit: 100, spent: 60.0, icon: '🎮', color: '#E8785A' },
  { category: 'Health', limit: 200, spent: 92.0, icon: '💊', color: '#5BB566' },
  { category: 'Bills', limit: 600, spent: 455.0, icon: '📋', color: '#A99EDD' },
];

export const categoryIcons: Record<string, string> = {
  Food: '🍔',
  Transport: '🚗',
  Shopping: '🛍️',
  Bills: '📋',
  Health: '💊',
  Entertainment: '🎮',
  Salary: '💼',
  Freelance: '💻',
  Investment: '📈',
  Other: '💡',
};

export const monthlyStats = {
  totalIncome: 5050.0,
  totalExpense: 1230.5,
  savings: 3819.5,
  savingsRate: 75.6,
};
