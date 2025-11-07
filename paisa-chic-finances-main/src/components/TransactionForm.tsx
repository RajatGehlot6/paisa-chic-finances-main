import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Transaction, TransactionType, TransactionCategory } from '@/types/transaction';
import { toast } from 'sonner';
import { Plus } from 'lucide-react';

interface TransactionFormProps {
  onAddTransaction: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
}

const incomeCategories: TransactionCategory[] = ['salary', 'freelance', 'investment', 'other'];
const expenseCategories: TransactionCategory[] = [
  'food', 'transport', 'shopping', 'entertainment', 'bills', 'healthcare', 'education', 'other'
];

const TransactionForm = ({ onAddTransaction }: TransactionFormProps) => {
  const [type, setType] = useState<TransactionType>('expense');
  const [category, setCategory] = useState<TransactionCategory>('food');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  const categories = type === 'income' ? incomeCategories : expenseCategories;

  useEffect(() => {
    setCategory(categories[0]);
  }, [type]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!amount || parseFloat(amount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    if (!description.trim()) {
      toast.error('Please enter a description');
      return;
    }

    onAddTransaction({
      type,
      category,
      amount: parseFloat(amount),
      description: description.trim(),
    });

    // Reset form
    setAmount('');
    setDescription('');
    toast.success(`${type === 'income' ? 'Income' : 'Expense'} added successfully!`);
  };

  return (
    <Card className="bg-gradient-card backdrop-blur-md border border-border/50 shadow-glass p-6 animate-slide-up">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <Plus className="w-5 h-5 text-primary" />
        Add Transaction
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="type">Type</Label>
            <Select value={type} onValueChange={(value) => setType(value as TransactionType)}>
              <SelectTrigger id="type" className="bg-card/30 border-border/50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card backdrop-blur-xl border-border/50">
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select value={category} onValueChange={(value) => setCategory(value as TransactionCategory)}>
              <SelectTrigger id="category" className="bg-card/30 border-border/50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card backdrop-blur-xl border-border/50">
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="amount">Amount (₹)</Label>
          <Input
            id="amount"
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="bg-card/30 border-border/50"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Input
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter description"
            className="bg-card/30 border-border/50"
          />
        </div>

        <Button type="submit" variant="gradient" className="w-full" size="lg">
          <Plus className="w-4 h-4" />
          Add Transaction
        </Button>
      </form>
    </Card>
  );
};

export default TransactionForm;
