import { Layout } from '@/components/layout/Layout';
import { 
  Bell, 
  AlertTriangle, 
  CheckCircle, 
  Info, 
  Sparkles,
  Clock,
  Trash2,
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const initialNotifications = [
  {
    id: 1,
    type: 'insight',
    title: 'Weekly Health Summary Ready',
    message: 'You scanned 12 products this week. 8 were healthy choices. View your detailed report.',
    time: '2 hours ago',
    read: false,
  },
  {
    id: 2,
    type: 'alert',
    title: 'New Ingredient Alert',
    message: 'A product you frequently buy (Protein Bar X) has changed its formula. New analysis available.',
    time: '5 hours ago',
    read: false,
  },
  {
    id: 3,
    type: 'success',
    title: 'Health Goal Achieved!',
    message: 'You\'ve reduced ultra-processed food consumption by 30% this month. Keep it up!',
    time: '1 day ago',
    read: true,
  },
  {
    id: 4,
    type: 'suggestion',
    title: 'Better Alternative Found',
    message: 'A new product matches your preferences better than your usual yogurt. Check it out.',
    time: '2 days ago',
    read: true,
  },
  {
    id: 5,
    type: 'info',
    title: 'Research Update',
    message: 'New studies about artificial sweeteners have been added to our database. Analysis updated.',
    time: '3 days ago',
    read: true,
  },
];

const typeConfig = {
  insight: { icon: Sparkles, color: 'text-secondary', bg: 'bg-secondary/20' },
  alert: { icon: AlertTriangle, color: 'text-coral', bg: 'bg-coral/20' },
  success: { icon: CheckCircle, color: 'text-mint', bg: 'bg-mint/20' },
  suggestion: { icon: Info, color: 'text-primary', bg: 'bg-primary/20' },
  info: { icon: Info, color: 'text-lavender', bg: 'bg-lavender/20' },
};

export default function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <Layout>
      <div className="p-8 max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 animate-slide-up">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-warning to-coral flex items-center justify-center shadow-glow">
              <Bell className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Notifications</h1>
              <p className="text-muted-foreground">
                {unreadCount > 0 ? `${unreadCount} unread notifications` : 'All caught up!'}
              </p>
            </div>
          </div>
          {unreadCount > 0 && (
            <Button variant="outline" onClick={markAllRead}>
              <Check className="w-4 h-4 mr-2" />
              Mark all read
            </Button>
          )}
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {notifications.length === 0 ? (
            <div className="glass-card p-12 text-center animate-slide-up">
              <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-lg font-medium text-foreground mb-2">No notifications</p>
              <p className="text-sm text-muted-foreground">
                You're all caught up! We'll notify you when there's something new.
              </p>
            </div>
          ) : (
            notifications.map((notification, index) => {
              const config = typeConfig[notification.type as keyof typeof typeConfig];
              const Icon = config.icon;

              return (
                <div
                  key={notification.id}
                  className={cn(
                    "glass-card p-5 animate-slide-up cursor-pointer transition-all duration-300",
                    !notification.read && "border-l-4 border-l-primary bg-primary/5"
                  )}
                  style={{ animationDelay: `${index * 0.05}s` }}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex items-start gap-4">
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", config.bg)}>
                      <Icon className={cn("w-5 h-5", config.color)} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className={cn(
                          "font-semibold text-foreground",
                          !notification.read && "font-bold"
                        )}>
                          {notification.title}
                        </h3>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {notification.time}
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteNotification(notification.id);
                            }}
                            className="p-1 rounded-lg hover:bg-muted/50 transition-colors"
                          >
                            <Trash2 className="w-4 h-4 text-muted-foreground hover:text-coral" />
                          </button>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{notification.message}</p>
                    </div>
                    {!notification.read && (
                      <div className="w-2 h-2 rounded-full bg-primary animate-pulse-soft shrink-0 mt-2" />
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Notification Settings Link */}
        <div className="mt-8 text-center">
          <Button variant="ghost" asChild>
            <a href="/profile" className="text-muted-foreground">
              Manage notification settings
            </a>
          </Button>
        </div>
      </div>
    </Layout>
  );
}
