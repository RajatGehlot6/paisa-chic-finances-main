import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import ExpenseChart from '@/components/ExpenseChart';
import { Transaction } from '@/types/transaction';
import { loadTransactions, calculateSummary, getCategoryExpenses } from '@/utils/storage';
import { TrendingUp, TrendingDown, PieChart } from 'lucide-react';

const Reports = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const loaded = loadTransactions();
    setTransactions(loaded);
  }, []);

  const summary = calculateSummary(transactions);
  const categoryExpenses = getCategoryExpenses(transactions);
  const topCategory = categoryExpenses.length > 0 
    ? categoryExpenses.reduce((max, item) => item.amount > max.amount ? item : max)
    : null;

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-glow fixed top-0 left-0 right-0 h-96 pointer-events-none" /> 
      
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 pb-12 relative">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
            Reports
          </h1>
          <p className="text-muted-foreground">Visualize your spending patterns</p>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-gradient-card backdrop-blur-md border border-border/50 shadow-glass p-6 hover:scale-105 transition-transform duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Transactions</p>
                  <p className="text-3xl font-bold">{transactions.length}</p>
                </div>
                <div className="bg-primary/20 p-3 rounded-full">
                  <PieChart className="w-6 h-6 text-primary" />
                </div>
              </div>
            </Card>

            <Card className="bg-gradient-card backdrop-blur-md border border-border/50 shadow-glass p-6 hover:scale-105 transition-transform duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Avg. Income</p>
                  <p className="text-3xl font-bold text-success">
                    ₹{transactions.filter(t => t.type === 'income').length > 0
                      ? Math.round(summary.totalIncome / transactions.filter(t => t.type === 'income').length).toLocaleString('en-IN')
                      : '0'}
                  </p>
                </div>
                <div className="bg-success/20 p-3 rounded-full">
                  <TrendingUp className="w-6 h-6 text-success" />
                </div>
              </div>
            </Card>

            <Card className="bg-gradient-card backdrop-blur-md border border-border/50 shadow-glass p-6 hover:scale-105 transition-transform duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Avg. Expense</p>
                  <p className="text-3xl font-bold text-destructive">
                    ₹{transactions.filter(t => t.type === 'expense').length > 0
                      ? Math.round(summary.totalExpense / transactions.filter(t => t.type === 'expense').length).toLocaleString('en-IN')
                      : '0'}
                  </p>
                </div>
                <div className="bg-destructive/20 p-3 rounded-full">
                  <TrendingDown className="w-6 h-6 text-destructive" />
                </div>
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ExpenseChart transactions={transactions} />

            <Card className="bg-gradient-card backdrop-blur-md border border-border/50 shadow-glass p-6 animate-slide-up">
              <h2 className="text-xl font-semibold mb-4">Category Insights</h2>
              
              {topCategory ? (
                <div className="space-y-4">
                  <div className="p-4 bg-primary/10 rounded-lg border border-primary/30">
                    <p className="text-sm text-muted-foreground mb-1">Highest Spending Category</p>
                    <p className="text-2xl font-bold text-primary capitalize">{topCategory.category}</p>
                    <p className="text-lg text-muted-foreground">
                      ₹{topCategory.amount.toLocaleString('en-IN')}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {categoryExpenses.map((item, index) => {
                      const percentage = (item.amount / summary.totalExpense) * 100;
                      return (
                        <div key={item.category} className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="capitalize">{item.category}</span>
                            <span className="text-muted-foreground">
                              {percentage.toFixed(1)}%
                            </span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-primary transition-all duration-500"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  No expense data available
                </p>
              )}
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Reports;
