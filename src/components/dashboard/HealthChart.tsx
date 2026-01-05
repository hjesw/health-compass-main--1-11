import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, Radar, LineChart, Line } from 'recharts';

const weeklyData = [
  { day: 'Mon', scans: 4, healthy: 3, concerns: 1 },
  { day: 'Tue', scans: 6, healthy: 4, concerns: 2 },
  { day: 'Wed', scans: 3, healthy: 2, concerns: 1 },
  { day: 'Thu', scans: 8, healthy: 5, concerns: 3 },
  { day: 'Fri', scans: 5, healthy: 4, concerns: 1 },
  { day: 'Sat', scans: 7, healthy: 5, concerns: 2 },
  { day: 'Sun', scans: 4, healthy: 3, concerns: 1 },
];

const processingData = [
  { name: 'Minimally\nProcessed', value: 35, color: 'hsl(160, 60%, 75%)' },
  { name: 'Moderately\nProcessed', value: 40, color: 'hsl(45, 93%, 70%)' },
  { name: 'Ultra\nProcessed', value: 25, color: 'hsl(350, 89%, 80%)' },
];

const nutrientData = [
  { nutrient: 'Protein', value: 75 },
  { nutrient: 'Fiber', value: 60 },
  { nutrient: 'Vitamins', value: 85 },
  { nutrient: 'Minerals', value: 70 },
  { nutrient: 'Healthy Fats', value: 55 },
  { nutrient: 'Hydration', value: 80 },
];

const concernTrends = [
  { week: 'W1', sugar: 45, additives: 30, preservatives: 25 },
  { week: 'W2', sugar: 40, additives: 35, preservatives: 20 },
  { week: 'W3', sugar: 38, additives: 28, preservatives: 22 },
  { week: 'W4', sugar: 32, additives: 25, preservatives: 18 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 border border-border/50">
        <p className="text-sm font-medium text-foreground mb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-xs" style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function WeeklyScansChart() {
  return (
    <div className="glass-card p-6 animate-slide-up">
      <h3 className="text-lg font-semibold mb-4 text-foreground">Weekly Scan Activity</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={weeklyData}>
            <defs>
              <linearGradient id="colorScans" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(330, 76%, 85%)" stopOpacity={0.4} />
                <stop offset="95%" stopColor="hsl(330, 76%, 85%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorHealthy" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(160, 60%, 75%)" stopOpacity={0.4} />
                <stop offset="95%" stopColor="hsl(160, 60%, 75%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 20%)" />
            <XAxis dataKey="day" stroke="hsl(222, 20%, 65%)" fontSize={12} />
            <YAxis stroke="hsl(222, 20%, 65%)" fontSize={12} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="scans"
              stroke="hsl(330, 76%, 85%)"
              fillOpacity={1}
              fill="url(#colorScans)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="healthy"
              stroke="hsl(160, 60%, 75%)"
              fillOpacity={1}
              fill="url(#colorHealthy)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="flex items-center justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary" />
          <span className="text-xs text-muted-foreground">Total Scans</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-mint" />
          <span className="text-xs text-muted-foreground">Healthy Items</span>
        </div>
      </div>
    </div>
  );
}

export function ProcessingLevelChart() {
  return (
    <div className="glass-card p-6 animate-slide-up">
      <h3 className="text-lg font-semibold mb-4 text-foreground">Processing Level Distribution</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={processingData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={4}
              dataKey="value"
            >
              {processingData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex items-center justify-center gap-4 mt-4 flex-wrap">
        {processingData.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
            <span className="text-xs text-muted-foreground">{item.name.replace('\n', ' ')}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function NutrientRadarChart() {
  return (
    <div className="glass-card p-6 animate-slide-up">
      <h3 className="text-lg font-semibold mb-4 text-foreground">Nutrition Balance Score</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={nutrientData}>
            <PolarGrid stroke="hsl(222, 30%, 25%)" />
            <PolarAngleAxis 
              dataKey="nutrient" 
              tick={{ fill: 'hsl(222, 20%, 65%)', fontSize: 10 }}
            />
            <Radar
              name="Score"
              dataKey="value"
              stroke="hsl(270, 67%, 85%)"
              fill="hsl(270, 67%, 85%)"
              fillOpacity={0.3}
              strokeWidth={2}
            />
            <Tooltip content={<CustomTooltip />} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function ConcernTrendsChart() {
  return (
    <div className="glass-card p-6 animate-slide-up">
      <h3 className="text-lg font-semibold mb-4 text-foreground">Concern Reduction Trends</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={concernTrends}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 20%)" />
            <XAxis dataKey="week" stroke="hsl(222, 20%, 65%)" fontSize={12} />
            <YAxis stroke="hsl(222, 20%, 65%)" fontSize={12} />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              type="monotone" 
              dataKey="sugar" 
              stroke="hsl(350, 89%, 80%)" 
              strokeWidth={2}
              dot={{ fill: 'hsl(350, 89%, 80%)' }}
            />
            <Line 
              type="monotone" 
              dataKey="additives" 
              stroke="hsl(45, 93%, 70%)" 
              strokeWidth={2}
              dot={{ fill: 'hsl(45, 93%, 70%)' }}
            />
            <Line 
              type="monotone" 
              dataKey="preservatives" 
              stroke="hsl(270, 67%, 85%)" 
              strokeWidth={2}
              dot={{ fill: 'hsl(270, 67%, 85%)' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="flex items-center justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-coral" />
          <span className="text-xs text-muted-foreground">Sugar</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-warning" />
          <span className="text-xs text-muted-foreground">Additives</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-lavender" />
          <span className="text-xs text-muted-foreground">Preservatives</span>
        </div>
      </div>
    </div>
  );
}

export function IngredientsBarChart() {
  const data = [
    { name: 'Sugar', count: 24, color: 'hsl(350, 89%, 80%)' },
    { name: 'Salt', count: 18, color: 'hsl(45, 93%, 70%)' },
    { name: 'Preservatives', count: 15, color: 'hsl(270, 67%, 85%)' },
    { name: 'Additives', count: 12, color: 'hsl(330, 76%, 85%)' },
    { name: 'Natural', count: 31, color: 'hsl(160, 60%, 75%)' },
  ];

  return (
    <div className="glass-card p-6 animate-slide-up">
      <h3 className="text-lg font-semibold mb-4 text-foreground">Ingredient Categories Scanned</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 20%)" />
            <XAxis type="number" stroke="hsl(222, 20%, 65%)" fontSize={12} />
            <YAxis dataKey="name" type="category" stroke="hsl(222, 20%, 65%)" fontSize={12} width={100} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="count" radius={[0, 8, 8, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
