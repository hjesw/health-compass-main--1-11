import { Layout } from '@/components/layout/Layout';
import { StatCard } from '@/components/dashboard/StatCard';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { RecentScans } from '@/components/dashboard/RecentScans';
import { ConfidenceOverview } from '@/components/dashboard/ConfidenceMeter';
import { 
  WeeklyScansChart, 
  ProcessingLevelChart, 
  NutrientRadarChart,
  ConcernTrendsChart,
  IngredientsBarChart 
} from '@/components/dashboard/HealthChart';
import { ScanLine, AlertTriangle, Leaf, Zap, Brain } from 'lucide-react';

export default function Index() {
  return (
    <Layout>
      <div className="p-8">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-glow">
              <Brain className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Welcome back!</h1>
              <p className="text-muted-foreground">Your health intelligence dashboard</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Scans"
            value="37"
            subtitle="This month"
            icon={<ScanLine className="w-6 h-6 text-primary" />}
            trend="up"
            trendValue="+12%"
          />
          <StatCard
            title="Concerns Found"
            value="14"
            subtitle="Items flagged"
            icon={<AlertTriangle className="w-6 h-6 text-coral" />}
            trend="down"
            trendValue="-8%"
            colorClass="text-coral"
          />
          <StatCard
            title="Healthy Choices"
            value="23"
            subtitle="Clean products"
            icon={<Leaf className="w-6 h-6 text-mint" />}
            trend="up"
            trendValue="+15%"
            colorClass="text-mint"
          />
          <StatCard
            title="Health Score"
            value="78"
            subtitle="Out of 100"
            icon={<Zap className="w-6 h-6 text-warning" />}
            trend="up"
            trendValue="+5pts"
            colorClass="text-warning"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <WeeklyScansChart />
          </div>
          <QuickActions />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <ProcessingLevelChart />
          <NutrientRadarChart />
          <ConfidenceOverview />
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <ConcernTrendsChart />
          <IngredientsBarChart />
        </div>

        {/* Recent Scans */}
        <RecentScans />
      </div>
    </Layout>
  );
}
