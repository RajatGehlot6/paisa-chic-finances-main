import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Transaction } from '@/types/transaction';
import { Trash2, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { format } from 'date-fns';

interface TransactionListProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: string) => void;
}

const TransactionList = ({ transactions, onDeleteTransaction }: TransactionListProps) => {
  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  if (transactions.length === 0) {
    return (
      <Card className="bg-gradient-card backdrop-blur-md border border-border/50 shadow-glass p-8 text-center">
        <p className="text-muted-foreground">No transactions yet. Add your first transaction!</p>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-card backdrop-blur-md border border-border/50 shadow-glass p-6 animate-slide-up">
      <h2 className="text-xl font-semibold mb-4">Recent Transactions</h2>
      
      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {sortedTransactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center justify-between p-4 bg-card/30 backdrop-blur-sm rounded-lg border border-border/30 hover:border-primary/50 transition-all duration-300 group"
          >
            <div className="flex items-center gap-3 flex-1">
              <div className={`p-2 rounded-full ${
                transaction.type === 'income' 
                  ? 'bg-success/20 text-success' 
                  : 'bg-destructive/20 text-destructive'
              }`}>
                {transaction.type === 'income' ? (
                  <ArrowUpRight className="w-4 h-4" />
                ) : (
                  <ArrowDownLeft className="w-4 h-4" />
                )}
              </div>
              
              <div className="flex-1">
                <p className="font-medium">{transaction.description}</p>
                <p className="text-sm text-muted-foreground capitalize">
                  {transaction.category} • {format(new Date(transaction.date), 'MMM dd, yyyy')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className={`text-lg font-semibold ${
                transaction.type === 'income' ? 'text-success' : 'text-destructive'
              }`}>
                {transaction.type === 'income' ? '+' : '-'}₹{transaction.amount.toLocaleString('en-IN')}
              </span>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDeleteTransaction(transaction.id)}
                className="opacity-0 group-hover:opacity-100 transition-opacity hover:text-destructive"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: hsl(var(--muted));
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: hsl(var(--primary));
          border-radius: 10px;
        }
      `}</style>
    </Card>
  );
};

export default TransactionList;
