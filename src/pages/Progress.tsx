import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { 
  TrendingUp, 
  Target, 
  Calendar, 
  Award,
  Flame,
  CheckCircle,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const weeklyData = [
  { day: 'Mon', score: 72, scans: 5 },
  { day: 'Tue', score: 75, scans: 6 },
  { day: 'Wed', score: 71, scans: 4 },
  { day: 'Thu', score: 78, scans: 7 },
  { day: 'Fri', score: 80, scans: 8 },
  { day: 'Sat', score: 82, scans: 6 },
  { day: 'Sun', score: 85, scans: 5 },
];

const monthlyTrend = [
  { week: 'Week 1', avgScore: 68 },
  { week: 'Week 2', avgScore: 72 },
  { week: 'Week 3', avgScore: 75 },
  { week: 'Week 4', avgScore: 78 },
];

export default function ProgressPage() {
  const [scanHistory] = useLocalStorage<any[]>('scanHistory', []);
  
  const currentStreak = 14;
  const longestStreak = 21;
  const totalScans = scanHistory.length || 37;
  const averageScore = 78;
  const improvementPercent = 12;

  const goals = [
    { name: 'Weekly Scans', current: 41, target: 50, icon: Target },
    { name: 'Healthy Choices', current: 28, target: 35, icon: CheckCircle },
    { name: 'Streak Days', current: currentStreak, target: 30, icon: Flame },
  ];

  const achievements = [
    { name: 'First Scan', description: 'Complete your first scan', completed: true, icon: Award },
    { name: '7-Day Streak', description: 'Scan for 7 days in a row', completed: true, icon: Flame },
    { name: '14-Day Streak', description: 'Scan for 14 days in a row', completed: true, icon: Flame },
    { name: 'Health Expert', description: 'Reach 80+ health score', completed: true, icon: TrendingUp },
    { name: '30-Day Streak', description: 'Scan for 30 days in a row', completed: false, icon: Flame },
    { name: 'Century Club', description: 'Complete 100 scans', completed: false, icon: Target },
  ];

  return (
    <Layout>
      <div className="p-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-glow">
              <TrendingUp className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Health Progress</h1>
              <p className="text-muted-foreground">Track your journey to healthier eating</p>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-muted-foreground text-sm">Current Streak</span>
                <Flame className="w-5 h-5 text-coral" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-foreground">{currentStreak}</span>
                <span className="text-muted-foreground">days</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Best: {longestStreak} days
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-muted-foreground text-sm">Average Score</span>
                <Target className="w-5 h-5 text-mint" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-foreground">{averageScore}</span>
                <span className="text-muted-foreground">/100</span>
              </div>
              <div className="flex items-center text-xs text-mint mt-1">
                <ArrowUp className="w-3 h-3 mr-1" />
                +{improvementPercent}% this month
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-muted-foreground text-sm">Total Scans</span>
                <Calendar className="w-5 h-5 text-primary" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-foreground">{totalScans}</span>
                <span className="text-muted-foreground">scans</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                This month: 37
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-muted-foreground text-sm">Achievements</span>
                <Award className="w-5 h-5 text-warning" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-foreground">
                  {achievements.filter(a => a.completed).length}
                </span>
                <span className="text-muted-foreground">/ {achievements.length}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                2 more to unlock
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Weekly Score Chart */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-foreground">Weekly Health Score</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={weeklyData}>
                  <defs>
                    <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(326, 78%, 85%)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(326, 78%, 85%)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 25%)" />
                  <XAxis dataKey="day" stroke="hsl(215, 20%, 65%)" fontSize={12} />
                  <YAxis stroke="hsl(215, 20%, 65%)" fontSize={12} domain={[60, 100]} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(222, 47%, 14%)', 
                      border: '1px solid hsl(222, 30%, 25%)',
                      borderRadius: '8px',
                      color: 'white'
                    }} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="score" 
                    stroke="hsl(326, 78%, 85%)" 
                    strokeWidth={2}
                    fill="url(#scoreGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Monthly Trend */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-foreground">Monthly Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 25%)" />
                  <XAxis dataKey="week" stroke="hsl(215, 20%, 65%)" fontSize={12} />
                  <YAxis stroke="hsl(215, 20%, 65%)" fontSize={12} domain={[60, 100]} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(222, 47%, 14%)', 
                      border: '1px solid hsl(222, 30%, 25%)',
                      borderRadius: '8px',
                      color: 'white'
                    }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="avgScore" 
                    stroke="hsl(158, 64%, 72%)" 
                    strokeWidth={3}
                    dot={{ fill: 'hsl(158, 64%, 72%)', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Goals */}
        <Card className="glass-card mb-8">
          <CardHeader>
            <CardTitle className="text-foreground">Monthly Goals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {goals.map((goal, index) => {
                const Icon = goal.icon;
                const percentage = Math.min((goal.current / goal.target) * 100, 100);
                return (
                  <div key={index} className="p-4 bg-muted/50 rounded-xl">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Icon className="w-5 h-5 text-primary" />
                        <span className="font-medium text-foreground">{goal.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {goal.current}/{goal.target}
                      </span>
                    </div>
                    <Progress value={percentage} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-2">
                      {goal.target - goal.current > 0 
                        ? `${goal.target - goal.current} more to go`
                        : 'Goal achieved! 🎉'
                      }
                    </p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-foreground">Achievements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon;
                return (
                  <div 
                    key={index}
                    className={`p-4 rounded-xl border ${
                      achievement.completed 
                        ? 'bg-primary/10 border-primary/30' 
                        : 'bg-muted/30 border-border opacity-60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        achievement.completed ? 'bg-primary/20' : 'bg-muted'
                      }`}>
                        <Icon className={`w-5 h-5 ${
                          achievement.completed ? 'text-primary' : 'text-muted-foreground'
                        }`} />
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground">{achievement.name}</h4>
                        <p className="text-xs text-muted-foreground">{achievement.description}</p>
                      </div>
                      {achievement.completed && (
                        <CheckCircle className="w-5 h-5 text-mint ml-auto" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
