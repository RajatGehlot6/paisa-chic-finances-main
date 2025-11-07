import { Link, useLocation } from 'react-router-dom';
import { Home, BarChart3, Settings, Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';

const Navigation = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/reports', label: 'Reports', icon: BarChart3 },
    { path: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/0 backdrop-blur-xl border-b border-border/50 shadow-glass">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-1 group hover:opacity-65 transition-all duration-500 ease-in-out">
            <div className="relative overflow-hidden rounded-lg transform group-hover:scale-105 transition-all duration-500 ease-out">
              <img 
                src="/logoo.png" 
                alt="PaisaTrack Logo" 
                className="w-10 h-10 object-contain filter drop-shadow-lg transform group-hover:brightness-100 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent:translate-x-full transition-transform duration-1000 ease-in-out "></div>
            </div>
            <span className="text-x1 font-bold bg-gradient-primary bg-clip-text text-transparent transform group-hover:scale-105 transition-all duration-500 ease-out">
              PaisaTrack
            </span>
          </Link>

          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300",
                    isActive 
                      ? "bg-primary/20 text-primary shadow-glow" 
                      : "text-muted-foreground hover:text-foreground hover:bg-card/60"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
