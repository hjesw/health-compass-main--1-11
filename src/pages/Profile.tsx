import { useState, useRef } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/hooks/use-toast';
import { 
  User, 
  Heart, 
  Upload, 
  Shield, 
  Bell, 
  ChevronRight,
  Plus,
  X,
  FileText,
  AlertCircle,
  CheckCircle,
  Trash2,
  Camera
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface HealthCondition {
  id: string;
  label: string;
  selected: boolean;
}

interface DietaryPreference {
  id: string;
  label: string;
  selected: boolean;
}

interface HealthReport {
  id: string;
  name: string;
  date: string;
  status: 'analyzing' | 'analyzed';
  fileType: string;
}

interface UserProfile {
  name: string;
  email: string;
  avatar: string | null;
}

interface NotificationSettings {
  weeklyInsights: boolean;
  ingredientAlerts: boolean;
  alternativeSuggestions: boolean;
}

const defaultConditions: HealthCondition[] = [
  { id: 'diabetes', label: 'Diabetes', selected: false },
  { id: 'hypertension', label: 'Hypertension', selected: false },
  { id: 'heart', label: 'Heart Condition', selected: false },
  { id: 'allergies', label: 'Food Allergies', selected: false },
  { id: 'celiac', label: 'Celiac Disease', selected: false },
  { id: 'kidney', label: 'Kidney Issues', selected: false },
];

const defaultPreferences: DietaryPreference[] = [
  { id: 'low-sugar', label: 'Low Sugar', selected: false },
  { id: 'low-sodium', label: 'Low Sodium', selected: false },
  { id: 'high-protein', label: 'High Protein', selected: false },
  { id: 'vegetarian', label: 'Vegetarian', selected: false },
  { id: 'vegan', label: 'Vegan', selected: false },
  { id: 'keto', label: 'Keto', selected: false },
  { id: 'gluten-free', label: 'Gluten Free', selected: false },
  { id: 'dairy-free', label: 'Dairy Free', selected: false },
];

export default function Profile() {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const [profile, setProfile] = useLocalStorage<UserProfile>('userProfile', {
    name: '',
    email: '',
    avatar: null
  });
  const [conditions, setConditions] = useLocalStorage<HealthCondition[]>('healthConditions', defaultConditions);
  const [preferences, setPreferences] = useLocalStorage<DietaryPreference[]>('dietaryPreferences', defaultPreferences);
  const [reports, setReports] = useLocalStorage<HealthReport[]>('healthReports', []);
  const [notifications, setNotifications] = useLocalStorage<NotificationSettings>('notificationSettings', {
    weeklyInsights: true,
    ingredientAlerts: true,
    alternativeSuggestions: true
  });
  const [customCondition, setCustomCondition] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);

  const toggleCondition = (id: string) => {
    setConditions(conditions.map(c => 
      c.id === id ? { ...c, selected: !c.selected } : c
    ));
  };

  const togglePreference = (id: string) => {
    setPreferences(preferences.map(p => 
      p.id === id ? { ...p, selected: !p.selected } : p
    ));
  };

  const addCustomCondition = () => {
    if (customCondition.trim()) {
      const newCondition: HealthCondition = {
        id: customCondition.toLowerCase().replace(/\s+/g, '-'),
        label: customCondition,
        selected: true
      };
      setConditions([...conditions, newCondition]);
      setCustomCondition('');
      setShowCustomInput(false);
      toast({
        title: "Condition added",
        description: `${customCondition} has been added to your health conditions.`,
      });
    }
  };

  const handleAvatarUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile({ ...profile, avatar: reader.result as string });
        toast({
          title: "Avatar updated",
          description: "Your profile picture has been updated.",
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleReportUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const newReport: HealthReport = {
        id: Date.now().toString(),
        name: file.name,
        date: new Date().toISOString().split('T')[0],
        status: 'analyzing',
        fileType: file.type.includes('pdf') ? 'PDF' : file.type.includes('image') ? 'Image' : 'Document'
      };
      
      setReports([newReport, ...reports]);
      
      // Simulate analysis
      setTimeout(() => {
        setReports(prev => prev.map(r => 
          r.id === newReport.id ? { ...r, status: 'analyzed' as const } : r
        ));
        toast({
          title: "Report analyzed",
          description: "Your health report has been processed and will influence future recommendations.",
        });
      }, 3000);

      toast({
        title: "Report uploaded",
        description: "Analyzing your health report...",
      });
    }
  };

  const deleteReport = (id: string) => {
    setReports(reports.filter(r => r.id !== id));
    toast({
      title: "Report deleted",
      description: "The health report has been removed.",
    });
  };

  const toggleNotification = (key: keyof NotificationSettings) => {
    setNotifications({ ...notifications, [key]: !notifications[key] });
  };

  const handleSave = () => {
    toast({
      title: "Profile saved",
      description: "Your preferences have been saved successfully.",
    });
  };

  return (
    <Layout>
      <div className="p-8 max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <div className="flex items-center gap-4">
            <div className="relative">
              <input
                ref={avatarInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="hidden"
              />
              <div 
                className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-glow cursor-pointer overflow-hidden group"
                onClick={() => avatarInputRef.current?.click()}
              >
                {profile.avatar ? (
                  <img src={profile.avatar} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-10 h-10 text-primary-foreground" />
                )}
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-foreground">My Profile</h1>
              <p className="text-muted-foreground">Personalize your health analysis</p>
            </div>
          </div>
        </div>

        {/* Personal Info */}
        <div className="glass-card p-6 mb-6 animate-slide-up">
          <h2 className="text-lg font-semibold text-foreground mb-4">Personal Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Name</label>
              <Input
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                placeholder="Enter your name"
                className="bg-muted border-border"
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Email</label>
              <Input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                placeholder="Enter your email"
                className="bg-muted border-border"
              />
            </div>
          </div>
        </div>

        {/* Health Conditions */}
        <div className="glass-card p-6 mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center gap-3 mb-4">
            <Heart className="w-5 h-5 text-coral" />
            <h2 className="text-lg font-semibold text-foreground">Health Conditions</h2>
            <span className="text-xs text-muted-foreground">(Optional)</span>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            Select any conditions so our AI can provide more relevant advice
          </p>
          <div className="flex flex-wrap gap-2">
            {conditions.map((condition) => (
              <button
                key={condition.id}
                onClick={() => toggleCondition(condition.id)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                  condition.selected
                    ? "bg-coral/20 text-coral border border-coral/50"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                )}
              >
                {condition.selected && <X className="w-3 h-3 inline mr-1" />}
                {condition.label}
              </button>
            ))}
            {showCustomInput ? (
              <div className="flex items-center gap-2">
                <Input
                  value={customCondition}
                  onChange={(e) => setCustomCondition(e.target.value)}
                  placeholder="Enter condition"
                  className="w-40 h-9 bg-muted border-border"
                  onKeyDown={(e) => e.key === 'Enter' && addCustomCondition()}
                />
                <Button size="sm" onClick={addCustomCondition}>
                  <Plus className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setShowCustomInput(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <button 
                onClick={() => setShowCustomInput(true)}
                className="px-4 py-2 rounded-full text-sm font-medium bg-muted/50 text-muted-foreground hover:bg-muted transition-all duration-200"
              >
                <Plus className="w-3 h-3 inline mr-1" />
                Add Custom
              </button>
            )}
          </div>
        </div>

        {/* Dietary Preferences */}
        <div className="glass-card p-6 mb-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-5 h-5 text-mint" />
            <h2 className="text-lg font-semibold text-foreground">Dietary Preferences</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            Help us filter alternatives based on your diet
          </p>
          <div className="flex flex-wrap gap-2">
            {preferences.map((pref) => (
              <button
                key={pref.id}
                onClick={() => togglePreference(pref.id)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                  pref.selected
                    ? "bg-mint/20 text-mint border border-mint/50"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                )}
              >
                {pref.selected && <CheckCircle className="w-3 h-3 inline mr-1" />}
                {pref.label}
              </button>
            ))}
          </div>
        </div>

        {/* Health Reports */}
        <div className="glass-card p-6 mb-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleReportUpload}
            className="hidden"
          />
          
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-secondary" />
              <h2 className="text-lg font-semibold text-foreground">Health Reports</h2>
              <span className="text-xs text-muted-foreground">(Optional)</span>
            </div>
          </div>
          
          <div className="p-4 rounded-xl bg-secondary/10 border border-secondary/30 mb-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-secondary mt-0.5" />
              <div>
                <p className="text-sm text-foreground font-medium">Enhanced Analysis Available</p>
                <p className="text-xs text-muted-foreground">
                  Upload blood tests or health reports for personalized ingredient recommendations based on your specific health markers.
                </p>
              </div>
            </div>
          </div>

          {reports.length > 0 && (
            <div className="space-y-3 mb-4">
              {reports.map((report) => (
                <div 
                  key={report.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-muted/30"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium text-foreground">{report.name}</p>
                      <p className="text-xs text-muted-foreground">{report.date} • {report.fileType}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "text-xs px-2 py-1 rounded-full",
                      report.status === 'analyzed' 
                        ? "bg-mint/20 text-mint" 
                        : "bg-warning/20 text-warning"
                    )}>
                      {report.status === 'analyzed' ? 'Analyzed' : 'Analyzing...'}
                    </span>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => deleteReport(report.id)}
                      className="text-coral hover:text-coral hover:bg-coral/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div 
            className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-primary/50 transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
            <p className="text-sm font-medium text-foreground mb-1">Upload Health Report</p>
            <p className="text-xs text-muted-foreground mb-4">PDF, JPG, or PNG up to 10MB</p>
            <Button variant="outline" size="sm">
              Choose File
            </Button>
          </div>

          <p className="text-xs text-muted-foreground mt-4 flex items-center gap-2">
            <Shield className="w-3 h-3" />
            Your data is encrypted and never shared with third parties
          </p>
        </div>

        {/* Notification Preferences */}
        <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-5 h-5 text-warning" />
            <h2 className="text-lg font-semibold text-foreground">Notification Settings</h2>
          </div>
          
          <div className="space-y-4">
            {[
              { key: 'weeklyInsights' as const, label: 'Weekly health insights', description: 'Get a summary of your scan patterns' },
              { key: 'ingredientAlerts' as const, label: 'New ingredient alerts', description: 'Be notified about newly flagged ingredients' },
              { key: 'alternativeSuggestions' as const, label: 'Alternative product suggestions', description: 'Receive recommendations for healthier options' },
            ].map((setting) => (
              <div key={setting.key} className="flex items-center justify-between p-4 rounded-xl bg-muted/30">
                <div>
                  <p className="text-sm font-medium text-foreground">{setting.label}</p>
                  <p className="text-xs text-muted-foreground">{setting.description}</p>
                </div>
                <button 
                  onClick={() => toggleNotification(setting.key)}
                  className={cn(
                    "w-12 h-7 rounded-full flex items-center px-1 transition-all duration-200",
                    notifications[setting.key] ? "bg-primary" : "bg-muted"
                  )}
                >
                  <div className={cn(
                    "w-5 h-5 rounded-full bg-white shadow-sm transition-all duration-200",
                    notifications[setting.key] ? "ml-auto" : "ml-0"
                  )} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <div className="mt-8 flex justify-end">
          <Button variant="gradient" size="lg" onClick={handleSave}>
            Save Preferences
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Layout>
  );
}
