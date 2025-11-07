import { Card } from '@/components/ui/card';
import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  ChartOptions,
} from 'chart.js';
import { Transaction } from '@/types/transaction';
import { getCategoryExpenses } from '@/utils/storage';

ChartJS.register(ArcElement, Tooltip, Legend);

interface ExpenseChartProps {
  transactions: Transaction[];
}

const categoryColors: Record<string, string> = {
  food: '#8b5cf6',
  transport: '#14b8a6',
  shopping: '#ec4899',
  entertainment: '#f59e0b',
  bills: '#3b82f6',
  healthcare: '#ef4444',
  education: '#10b981',
  other: '#6366f1',
};

const ExpenseChart = ({ transactions }: ExpenseChartProps) => {
  const categoryExpenses = getCategoryExpenses(transactions);

  if (categoryExpenses.length === 0) {
    return (
      <Card className="bg-gradient-card backdrop-blur-md border border-border/50 shadow-glass p-8 text-center">
        <p className="text-muted-foreground">No expense data to display</p>
      </Card>
    );
  }

  const data = {
    labels: categoryExpenses.map(item => 
      item.category.charAt(0).toUpperCase() + item.category.slice(1)
    ),
    datasets: [
      {
        data: categoryExpenses.map(item => item.amount),
        backgroundColor: categoryExpenses.map(item => categoryColors[item.category] || '#6366f1'),
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 2,
      },
    ],
  };

  const options: ChartOptions<'pie'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: 'hsl(210 40% 98%)',
          padding: 15,
          font: {
            size: 12,
          },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(10, 14, 39, 0.9)',
        titleColor: 'hsl(210 40% 98%)',
        bodyColor: 'hsl(210 40% 98%)',
        borderColor: 'hsl(262 83% 58%)',
        borderWidth: 1,
        padding: 12,
        displayColors: true,
        callbacks: {
          label: (context) => {
            const label = context.label || '';
            const value = context.parsed || 0;
            return `${label}: ₹${value.toLocaleString('en-IN')}`;
          },
        },
      },
    },
  };

  return (
    <Card className="bg-gradient-card backdrop-blur-md border border-border/50 shadow-glass p-6 animate-slide-up">
      <h2 className="text-xl font-semibold mb-4">Expense Breakdown</h2>
      <div className="h-[300px]">
        <Pie data={data} options={options} />
      </div>
    </Card>
  );
};

export default ExpenseChart;
