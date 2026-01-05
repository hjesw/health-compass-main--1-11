import { Layout } from '@/components/layout/Layout';
import { 
  WeeklyScansChart, 
  ProcessingLevelChart, 
  NutrientRadarChart,
  ConcernTrendsChart,
  IngredientsBarChart 
} from '@/components/dashboard/HealthChart';
import { StatCard } from '@/components/dashboard/StatCard';
import { BarChart3, TrendingUp, TrendingDown, Target, Calendar, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';

const monthlyStats = [
  { label: 'Total Products Scanned', value: '156', change: '+23%', positive: true },
  { label: 'Ultra-Processed Avoided', value: '34', change: '+45%', positive: true },
  { label: 'Sugar Intake Reduced', value: '28%', change: '-28%', positive: true },
  { label: 'Healthy Swaps Made', value: '42', change: '+18%', positive: true },
];

const topConcerns = [
  { name: 'Added Sugars', count: 45, percentage: 65 },
  { name: 'Artificial Preservatives', count: 32, percentage: 47 },
  { name: 'High Sodium', count: 28, percentage: 41 },
  { name: 'Flavor Enhancers', count: 21, percentage: 30 },
  { name: 'Artificial Colors', count: 15, percentage: 22 },
];

export default function Analytics() {
  return (
    <Layout>
      <div className="p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 animate-slide-up">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-secondary to-lavender flex items-center justify-center shadow-glow">
              <BarChart3 className="w-6 h-6 text-secondary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
              <p className="text-muted-foreground">Your health insights and trends</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <Calendar className="w-4 h-4 mr-2" />
              Last 30 Days
            </Button>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>
        </div>

        {/* Monthly Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {monthlyStats.map((stat, index) => (
            <div 
              key={index} 
              className="glass-card p-6 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                <span className={`flex items-center text-sm ${stat.positive ? 'text-mint' : 'text-coral'}`}>
                  {stat.positive ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                  {stat.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <WeeklyScansChart />
          <ConcernTrendsChart />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <ProcessingLevelChart />
          <NutrientRadarChart />
          <IngredientsBarChart />
        </div>

        {/* Top Concerns */}
        <div className="glass-card p-6 animate-slide-up">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Top Ingredient Concerns This Month</h3>
            <Target className="w-5 h-5 text-muted-foreground" />
          </div>
          <div className="space-y-4">
            {topConcerns.map((concern, index) => (
              <div key={index} className="flex items-center gap-4">
                <span className="w-8 text-sm font-medium text-muted-foreground">#{index + 1}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-foreground">{concern.name}</span>
                    <span className="text-sm text-muted-foreground">{concern.count} products</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full bg-gradient-to-r from-coral to-warning"
                      style={{ width: `${concern.percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Insights Panel */}
        <div className="mt-8 glass-card p-6 animate-slide-up">
          <h3 className="text-lg font-semibold text-foreground mb-4">AI-Generated Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-mint/10 border border-mint/30">
              <p className="text-sm text-foreground">
                <span className="font-semibold text-mint">Great progress!</span> You've reduced your ultra-processed food consumption by 34% compared to last month.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-warning/10 border border-warning/30">
              <p className="text-sm text-foreground">
                <span className="font-semibold text-warning">Tip:</span> Consider checking breakfast items more carefully - 60% of your flagged products are consumed in the morning.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-secondary/10 border border-secondary/30">
              <p className="text-sm text-foreground">
                <span className="font-semibold text-secondary">Pattern detected:</span> You tend to choose healthier options on weekdays. Weekend choices could use more attention.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-primary/10 border border-primary/30">
              <p className="text-sm text-foreground">
                <span className="font-semibold text-primary">Achievement:</span> You've made 42 healthy swaps this month - that's above average!
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
