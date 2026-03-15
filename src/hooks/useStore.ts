// src/hooks/useStore.ts

import { useState, useEffect } from 'react';
import { Transaction, Bill, TransactionType, Category } from '../types';
import {
  transactions as initTx,
  bills as initBills,
  monthlyStats as initStats,
} from '../data/mockData';
import { v4 as uuidv4 } from 'uuid';

// Module-level state
let _transactions: Transaction[] = [...initTx];
let _bills: Bill[] = [...initBills];
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach(fn => fn());
}

export function addTransactionGlobal(tx: Omit<Transaction, 'id' | 'date'>) {
  const newTx: Transaction = {
    ...tx,
    id: `t_${Date.now()}`,
    date: new Date().toISOString(),
  };
  _transactions = [newTx, ..._transactions];
  notify();
}

export function toggleBillGlobal(id: string) {
  _bills = _bills.map(b => (b.id === id ? { ...b, isPaid: !b.isPaid } : b));
  notify();
}

export function useStore() {
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    const fn = () => forceUpdate(n => n + 1);
    listeners.add(fn);
    return () => { listeners.delete(fn); };
  }, []);

  const totalIncome = _transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = _transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const todayTotal = _transactions
    .filter(t => {
      const d = new Date(t.date);
      const today = new Date();
      return d.toDateString() === today.toDateString();
    })
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  return {
    transactions: _transactions,
    bills: _bills,
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
    todayTotal,
    addTransaction: addTransactionGlobal,
    toggleBill: toggleBillGlobal,
  };
}
