import { cn } from '@/lib/utils';
import { CheckCircle, AlertCircle, HelpCircle } from 'lucide-react';

interface ConfidenceMeterProps {
  level: 'high' | 'mixed' | 'low';
  label?: string;
  className?: string;
}

const confidenceConfig = {
  high: {
    icon: CheckCircle,
    color: 'text-mint',
    bgColor: 'bg-mint/20',
    barColor: 'bg-mint',
    label: 'High Confidence',
    description: 'Well-researched with strong evidence',
    percentage: 90,
  },
  mixed: {
    icon: AlertCircle,
    color: 'text-warning',
    bgColor: 'bg-warning/20',
    barColor: 'bg-warning',
    label: 'Mixed Evidence',
    description: 'Some conflicting studies exist',
    percentage: 55,
  },
  low: {
    icon: HelpCircle,
    color: 'text-lavender',
    bgColor: 'bg-lavender/20',
    barColor: 'bg-lavender',
    label: 'Limited Data',
    description: 'More research is needed',
    percentage: 25,
  },
};

export function ConfidenceMeter({ level, label, className }: ConfidenceMeterProps) {
  const config = confidenceConfig[level];
  const Icon = config.icon;

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center", config.bgColor)}>
        <Icon className={cn("w-4 h-4", config.color)} />
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm font-medium text-foreground">
            {label || config.label}
          </span>
          <span className={cn("text-xs font-medium", config.color)}>
            {config.percentage}%
          </span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div 
            className={cn("h-full rounded-full transition-all duration-500", config.barColor)}
            style={{ width: `${config.percentage}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-1">{config.description}</p>
      </div>
    </div>
  );
}

export function ConfidenceOverview() {
  return (
    <div className="glass-card p-6 animate-slide-up">
      <h3 className="text-lg font-semibold mb-4 text-foreground">AI Confidence Overview</h3>
      <p className="text-sm text-muted-foreground mb-6">
        How confident our AI is in its analysis based on available research
      </p>
      
      <div className="space-y-6">
        <ConfidenceMeter level="high" label="Sugar Impact Analysis" />
        <ConfidenceMeter level="mixed" label="Preservative Effects" />
        <ConfidenceMeter level="low" label="New Additive Research" />
      </div>

      <div className="mt-6 p-4 rounded-xl bg-muted/30 border border-border/50">
        <p className="text-xs text-muted-foreground">
          <span className="font-medium text-foreground">Transparency Note:</span> We clearly indicate when evidence is limited or evolving. Science is never 100% certain.
        </p>
      </div>
    </div>
  );
}
