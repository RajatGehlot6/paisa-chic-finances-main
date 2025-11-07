import { Card } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { TransactionSummary } from '@/types/transaction';

interface BalanceCardProps {
  summary: TransactionSummary;
}

const BalanceCard = ({ summary }: BalanceCardProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in">
      <Card className="bg-gradient-card backdrop-blur-md border border-border/50 shadow-glass p-6 hover:scale-105 transition-transform duration-300">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Total Balance</p>
            <p className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              ₹{summary.balance.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="bg-primary/20 p-3 rounded-full">
            <Wallet className="w-6 h-6 text-primary" />
          </div>
        </div>
      </Card>

      <Card className="bg-gradient-card backdrop-blur-md border border-border/50 shadow-glass p-6 hover:scale-105 transition-transform duration-300">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Total Income</p>
            <p className="text-3xl font-bold text-success">
              ₹{summary.totalIncome.toLocaleString('en-IN')}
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
            <p className="text-sm text-muted-foreground mb-1">Total Expense</p>
            <p className="text-3xl font-bold text-destructive">
              ₹{summary.totalExpense.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="bg-destructive/20 p-3 rounded-full">
            <TrendingDown className="w-6 h-6 text-destructive" />
          </div>
        </div>
      </Card>
    </div>
  );
};

export default BalanceCard;
