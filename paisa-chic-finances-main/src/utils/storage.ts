import { Transaction, TransactionSummary } from '@/types/transaction';

const STORAGE_KEY = 'paisatrack_transactions';

export const saveTransactions = (transactions: Transaction[]): void => {
  try {
    if (!Array.isArray(transactions)) {
      console.error('Invalid transactions data:', transactions);
      return;
    }
    const data = JSON.stringify(transactions);
    localStorage.setItem(STORAGE_KEY, data);
    console.log('Saved transactions to storage:', transactions);
  } catch (error) {
    console.error('Failed to save transactions:', error);
  }
};

export const loadTransactions = (): Transaction[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to load transactions:', error);
    return [];
  }
};

export const calculateSummary = (transactions: Transaction[]): TransactionSummary => {
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  return {
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
    transactions,
  };
};

export const getCategoryExpenses = (transactions: Transaction[]) => {
  const expenses = transactions.filter(t => t.type === 'expense');
  
  const categoryTotals = expenses.reduce((acc, transaction) => {
    acc[transaction.category] = (acc[transaction.category] || 0) + transaction.amount;
    return acc;
  }, {} as Record<string, number>);

  return Object.entries(categoryTotals).map(([category, amount]) => ({
    category,
    amount,
  }));
};
