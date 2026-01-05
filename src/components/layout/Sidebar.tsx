import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ScanLine, 
  BarChart3, 
  User, 
  HelpCircle, 
  Bell,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Users,
  TrendingUp,
  History,
  Heart,
  GitCompare,
  Settings
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: ScanLine, label: 'Scan Label', path: '/scan' },
  { icon: BarChart3, label: 'Analytics', path: '/analytics' },
  { icon: TrendingUp, label: 'Health Progress', path: '/progress' },
  { icon: History, label: 'Scan History', path: '/history' },
  { icon: Heart, label: 'Favorites', path: '/favorites' },
  { icon: GitCompare, label: 'Compare Products', path: '/compare' },
  { icon: Users, label: 'Friends', path: '/friends' },
  { icon: User, label: 'My Profile', path: '/profile' },
  { icon: Settings, label: 'Settings', path: '/settings' },
  { icon: HelpCircle, label: 'About & Help', path: '/about' },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <aside 
      className={cn(
        "fixed left-0 top-0 h-screen glass-card border-r border-border/50 transition-all duration-300 z-50 flex flex-col",
        collapsed ? "w-20" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-glow">
          <Sparkles className="w-5 h-5 text-primary-foreground" />
        </div>
        {!collapsed && (
          <div className="animate-fade-in">
            <h1 className="text-lg font-bold gradient-text">NutriAI</h1>
            <p className="text-xs text-muted-foreground">Health Companion</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-300 group",
                isActive 
                  ? "bg-primary/20 text-primary border border-primary/30" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5 transition-transform duration-300 flex-shrink-0",
                isActive && "scale-110",
                !isActive && "group-hover:scale-110"
              )} />
              {!collapsed && (
                <span className="font-medium animate-fade-in truncate">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Notifications */}
      <div className="px-3 pb-4">
        <Link
          to="/notifications"
          className={cn(
            "flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-300 group",
            location.pathname === '/notifications'
              ? "bg-accent/20 text-accent border border-accent/30"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          <div className="relative flex-shrink-0">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full animate-pulse-soft" />
          </div>
          {!collapsed && <span className="font-medium">Notifications</span>}
        </Link>
      </div>

      {/* Collapse Button */}
      <div className="p-4 border-t border-border/50">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className="w-full justify-center"
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <>
              <ChevronLeft className="w-4 h-4" />
              <span>Collapse</span>
            </>
          )}
        </Button>
      </div>
    </aside>
  );
}
