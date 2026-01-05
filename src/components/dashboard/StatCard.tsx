import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  colorClass?: string;
}

export function StatCard({ 
  title, 
  value, 
  subtitle, 
  icon, 
  trend, 
  trendValue,
  colorClass = 'text-primary'
}: StatCardProps) {
  return (
    <div className="glass-card-hover p-6 animate-slide-up">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <p className={cn("text-3xl font-bold", colorClass)}>{value}</p>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
        <div className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center",
          "bg-gradient-to-br from-primary/20 to-secondary/20"
        )}>
          {icon}
        </div>
      </div>
      
      {trend && trendValue && (
        <div className="mt-4 flex items-center gap-2">
          {trend === 'up' && (
            <span className="flex items-center text-mint text-sm">
              <TrendingUp className="w-4 h-4 mr-1" />
              {trendValue}
            </span>
          )}
          {trend === 'down' && (
            <span className="flex items-center text-coral text-sm">
              <TrendingDown className="w-4 h-4 mr-1" />
              {trendValue}
            </span>
          )}
          {trend === 'neutral' && (
            <span className="flex items-center text-muted-foreground text-sm">
              <Minus className="w-4 h-4 mr-1" />
              {trendValue}
            </span>
          )}
          <span className="text-xs text-muted-foreground">vs last week</span>
        </div>
      )}
    </div>
  );
}
