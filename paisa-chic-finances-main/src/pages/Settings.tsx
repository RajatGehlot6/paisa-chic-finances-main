import Navigation from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { loadTransactions, saveTransactions } from '@/utils/storage';
import { toast } from 'sonner';
import { Trash2, Download, Upload, Info } from 'lucide-react';

const Settings = () => {
  const handleClearData = () => {
    if (confirm('Are you sure you want to clear all transactions? This action cannot be undone.')) {
      saveTransactions([]);
      toast.success('All transactions cleared');
      setTimeout(() => window.location.reload(), 1000);
    }
  };

  const handleExportData = () => {
    const transactions = loadTransactions();
    const dataStr = JSON.stringify(transactions, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `paisatrack-export-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Data exported successfully');
  };

  const handleImportData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        saveTransactions(data);
        toast.success('Data imported successfully');
        setTimeout(() => window.location.reload(), 1000);
      } catch (error) {
        toast.error('Failed to import data. Please check the file format.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-glow fixed top-0 left-0 right-0 h-96 pointer-events-none" />
      
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 pb-12 relative max-w-2xl">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
            Settings
          </h1>
          <p className="text-muted-foreground">Manage your data and preferences</p>
        </div>

        <div className="space-y-6">
          <Card className="bg-gradient-card backdrop-blur-md border border-border/50 shadow-glass p-6 animate-slide-up">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Info className="w-5 h-5 text-primary" />
              About PaisaTrack
            </h2>
            <div className="space-y-2 text-muted-foreground">
              <p>A minimalist expense and budget tracker to help you manage your finances.</p>
              <p className="text-sm">All data is stored locally in your browser.</p>
            </div>
          </Card>

          <Card className="bg-gradient-card backdrop-blur-md border border-border/50 shadow-glass p-6 animate-slide-up">
            <h2 className="text-xl font-semibold mb-4">Data Management</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-card/30 rounded-lg border border-border/30">
                <div>
                  <p className="font-medium">Export Data</p>
                  <p className="text-sm text-muted-foreground">Download your transactions as JSON</p>
                </div>
                <Button onClick={handleExportData} variant="glass" size="sm">
                  <Download className="w-4 h-4" />
                  Export
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 bg-card/30 rounded-lg border border-border/30">
                <div>
                  <p className="font-medium">Import Data</p>
                  <p className="text-sm text-muted-foreground">Restore from a JSON backup</p>
                </div>
                <label>
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImportData}
                    className="hidden"
                  />
                  <Button variant="glass" size="sm" asChild>
                    <span className="cursor-pointer">
                      <Upload className="w-4 h-4" />
                      Import
                    </span>
                  </Button>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-destructive/10 rounded-lg border border-destructive/30">
                <div>
                  <p className="font-medium text-destructive">Clear All Data</p>
                  <p className="text-sm text-muted-foreground">Permanently delete all transactions</p>
                </div>
                <Button onClick={handleClearData} variant="destructive" size="sm">
                  <Trash2 className="w-4 h-4" />
                  Clear
                </Button>
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-card backdrop-blur-md border border-border/50 shadow-glass p-6 animate-slide-up">
            <h2 className="text-xl font-semibold mb-4">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {['React', 'TypeScript', 'Tailwind CSS', 'Chart.js', 'LocalStorage'].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm border border-primary/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Settings;
