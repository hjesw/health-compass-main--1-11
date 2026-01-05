import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/hooks/use-toast';
import { useTheme } from '@/contexts/ThemeContext';
import { 
  Settings as SettingsIcon, 
  Bell, 
  Moon, 
  Sun,
  Shield,
  Trash2,
  Download,
  Palette
} from 'lucide-react';

interface AppSettings {
  pushNotifications: boolean;
  emailDigest: boolean;
  scanReminders: boolean;
  autoSave: boolean;
}

export default function Settings() {
  const { toast } = useToast();
  const { theme, toggleTheme } = useTheme();
  const [settings, setSettings] = useLocalStorage<AppSettings>('appSettings', {
    pushNotifications: true,
    emailDigest: false,
    scanReminders: true,
    autoSave: true,
  });

  const updateSetting = (key: keyof AppSettings, value: boolean) => {
    setSettings({ ...settings, [key]: value });
    toast({
      title: "Settings updated",
      description: "Your preferences have been saved.",
    });
  };

  const handleExportData = () => {
    const allData = {
      settings,
      theme,
      scanHistory: JSON.parse(localStorage.getItem('scanHistory') || '[]'),
      favorites: JSON.parse(localStorage.getItem('favorites') || '[]'),
      friends: JSON.parse(localStorage.getItem('friends') || '[]'),
      userProfile: JSON.parse(localStorage.getItem('userProfile') || '{}'),
      healthConditions: JSON.parse(localStorage.getItem('healthConditions') || '[]'),
      dietaryPreferences: JSON.parse(localStorage.getItem('dietaryPreferences') || '[]'),
      exportDate: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(allData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nutriai-data-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast({
      title: "Data exported",
      description: "Your data has been downloaded.",
    });
  };

  const handleClearData = () => {
    const keysToKeep = ['theme'];
    const allKeys = Object.keys(localStorage);
    allKeys.forEach(key => {
      if (!keysToKeep.includes(key)) {
        localStorage.removeItem(key);
      }
    });
    toast({
      title: "Data cleared",
      description: "All local data has been removed. The page will reload.",
    });
    setTimeout(() => window.location.reload(), 1500);
  };

  return (
    <Layout>
      <div className="p-8 max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-glow">
              <SettingsIcon className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Settings</h1>
              <p className="text-muted-foreground">Customize your NutriAI experience</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* Appearance */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <Palette className="w-5 h-5" />
                Appearance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30">
                <div className="flex items-center gap-3">
                  {theme === 'dark' ? (
                    <Moon className="w-5 h-5 text-secondary" />
                  ) : (
                    <Sun className="w-5 h-5 text-warning" />
                  )}
                  <div>
                    <Label className="text-foreground">Theme</Label>
                    <p className="text-sm text-muted-foreground">
                      Currently using {theme} mode
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Sun className="w-4 h-4 text-muted-foreground" />
                  <Switch
                    checked={theme === 'dark'}
                    onCheckedChange={toggleTheme}
                  />
                  <Moon className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <Bell className="w-5 h-5" />
                Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-foreground">Push Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive alerts about your scans</p>
                </div>
                <Switch
                  checked={settings.pushNotifications}
                  onCheckedChange={(checked) => updateSetting('pushNotifications', checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-foreground">Weekly Email Digest</Label>
                  <p className="text-sm text-muted-foreground">Receive weekly health summaries</p>
                </div>
                <Switch
                  checked={settings.emailDigest}
                  onCheckedChange={(checked) => updateSetting('emailDigest', checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-foreground">Scan Reminders</Label>
                  <p className="text-sm text-muted-foreground">Daily reminders to scan your food</p>
                </div>
                <Switch
                  checked={settings.scanReminders}
                  onCheckedChange={(checked) => updateSetting('scanReminders', checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Privacy */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <Shield className="w-5 h-5" />
                Privacy & Data
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-foreground">Auto-save Scans</Label>
                  <p className="text-sm text-muted-foreground">Automatically save all scan results</p>
                </div>
                <Switch
                  checked={settings.autoSave}
                  onCheckedChange={(checked) => updateSetting('autoSave', checked)}
                />
              </div>
              <div className="flex gap-4 pt-4 border-t border-border">
                <Button variant="outline" onClick={handleExportData}>
                  <Download className="w-4 h-4 mr-2" />
                  Export Data
                </Button>
                <Button variant="outline" className="text-coral hover:text-coral" onClick={handleClearData}>
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear All Data
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* About */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-foreground">About NutriAI</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p><strong className="text-foreground">Version:</strong> 1.0.0</p>
                <p><strong className="text-foreground">Developer:</strong> NutriAI Team</p>
                <p>
                  NutriAI helps you make informed decisions about the food you eat by analyzing 
                  ingredients and providing clear, actionable health insights.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
