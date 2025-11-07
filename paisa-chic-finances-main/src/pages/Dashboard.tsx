import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import BalanceCard from '@/components/BalanceCard';
import TransactionForm from '@/components/TransactionForm';
import TransactionList from '@/components/TransactionList';
import ExpenseChart from '@/components/ExpenseChart';
import { Transaction } from '@/types/transaction';
import { loadTransactions, saveTransactions, calculateSummary } from '@/utils/storage';
import { toast } from 'sonner';

const Dashboard = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const loaded = loadTransactions();
    console.log('Loaded transactions:', loaded);
    setTransactions(loaded);
  }, []);

  useEffect(() => {
    console.log('Saving transactions:', transactions);
    saveTransactions(transactions);
  }, [transactions]);

  const handleAddTransaction = (transaction: Omit<Transaction, 'id' | 'date'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      description: transaction.description || '',  // Ensure description is included
    };

    console.log('Adding new transaction:', newTransaction);
    
    setTransactions(prev => {
      const newTransactions = [newTransaction, ...prev];
      console.log('New transactions state:', newTransactions);
      return newTransactions;
    });
    
    // Double-check storage
    setTimeout(() => {
      const stored = loadTransactions();
      console.log('Stored transactions after add:', stored);
    }, 100);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
    toast.success('Transaction deleted');
  };

  const summary = calculateSummary(transactions);

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-glow fixed top-0 left-0 right-0 h-96 pointer-events-none" />
      
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 pb-12 relative">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-muted-foreground">Track your income and expenses</p>
        </div>

        <div className="space-y-6">
          <BalanceCard summary={summary} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <TransactionForm onAddTransaction={handleAddTransaction} />
            <ExpenseChart transactions={transactions} />
          </div>

          <TransactionList 
            transactions={transactions} 
            onDeleteTransaction={handleDeleteTransaction}
          />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
