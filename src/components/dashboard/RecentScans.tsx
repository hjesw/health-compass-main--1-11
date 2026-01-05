import { Clock, AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const recentScans = [
  {
    id: 1,
    name: 'Organic Granola Bar',
    time: '2 hours ago',
    status: 'healthy',
    processingLevel: 'Minimally Processed',
    concerns: 0,
  },
  {
    id: 2,
    name: 'Instant Noodles',
    time: '5 hours ago',
    status: 'concerns',
    processingLevel: 'Ultra Processed',
    concerns: 4,
  },
  {
    id: 3,
    name: 'Greek Yogurt',
    time: '1 day ago',
    status: 'healthy',
    processingLevel: 'Lightly Processed',
    concerns: 1,
  },
  {
    id: 4,
    name: 'Energy Drink',
    time: '1 day ago',
    status: 'concerns',
    processingLevel: 'Ultra Processed',
    concerns: 6,
  },
];

export function RecentScans() {
  return (
    <div className="glass-card p-6 animate-slide-up">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Recent Scans</h3>
        <Link to="/analytics" className="text-sm text-primary hover:underline flex items-center gap-1">
          View all <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      <div className="space-y-4">
        {recentScans.map((scan) => (
          <div
            key={scan.id}
            className="flex items-center gap-4 p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-all duration-300 cursor-pointer group"
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              scan.status === 'healthy' 
                ? 'bg-mint/20 text-mint' 
                : 'bg-coral/20 text-coral'
            }`}>
              {scan.status === 'healthy' ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <AlertTriangle className="w-5 h-5" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-foreground truncate">{scan.name}</h4>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-3 h-3" />
                <span>{scan.time}</span>
                <span>•</span>
                <span className={`${
                  scan.processingLevel === 'Ultra Processed' 
                    ? 'text-coral' 
                    : scan.processingLevel === 'Lightly Processed'
                    ? 'text-mint'
                    : 'text-warning'
                }`}>
                  {scan.processingLevel}
                </span>
              </div>
            </div>

            {scan.concerns > 0 && (
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-coral/20 text-coral">
                {scan.concerns} concerns
              </span>
            )}

            <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        ))}
      </div>
    </div>
  );
}
