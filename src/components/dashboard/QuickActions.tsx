import { Link } from 'react-router-dom';
import { Camera, Keyboard, Mic, ArrowRight, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const actions = [
  {
    icon: Camera,
    title: 'Scan Image',
    description: 'Upload a photo of food label',
    color: 'from-primary/20 to-primary/5',
    iconColor: 'text-primary',
  },
  {
    icon: Keyboard,
    title: 'Type Ingredients',
    description: 'Enter ingredients manually',
    color: 'from-secondary/20 to-secondary/5',
    iconColor: 'text-secondary',
  },
  {
    icon: Mic,
    title: 'Voice Input',
    description: 'Speak the ingredients',
    color: 'from-accent/20 to-accent/5',
    iconColor: 'text-accent',
  },
];

export function QuickActions() {
  return (
    <div className="glass-card p-6 animate-slide-up">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Quick Scan</h3>
          <p className="text-sm text-muted-foreground">Analyze any food product</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center animate-pulse-soft">
          <Zap className="w-5 h-5 text-primary-foreground" />
        </div>
      </div>

      <div className="grid gap-4">
        {actions.map((action, index) => (
          <Link
            key={index}
            to="/scan"
            className={`group flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r ${action.color} border border-border/30 transition-all duration-300 hover:border-primary/30 hover:scale-[1.02]`}
          >
            <div className={`w-12 h-12 rounded-xl bg-card flex items-center justify-center ${action.iconColor}`}>
              <action.icon className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-foreground">{action.title}</h4>
              <p className="text-sm text-muted-foreground">{action.description}</p>
            </div>
            <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" />
          </Link>
        ))}
      </div>

      <Link to="/scan">
        <Button variant="gradient" size="lg" className="w-full mt-6">
          Start New Analysis
          <ArrowRight className="w-4 h-4" />
        </Button>
      </Link>
    </div>
  );
}
