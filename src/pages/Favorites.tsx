import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/hooks/use-toast';
import { 
  Heart, 
  HeartOff,
  Info,
  AlertTriangle,
  CheckCircle,
  HelpCircle
} from 'lucide-react';

interface FavoriteIngredient {
  name: string;
  concern: 'safe' | 'moderate' | 'caution';
  description: string;
}

const defaultFavorites: FavoriteIngredient[] = [
  { name: 'Maltodextrin', concern: 'caution', description: 'Fast-digesting carb that spikes blood sugar' },
  { name: 'Sugar', concern: 'moderate', description: 'Regular table sugar - provides quick energy' },
  { name: 'Whole Grains', concern: 'safe', description: 'Nutritious grains with fiber' },
];

export default function Favorites() {
  const { toast } = useToast();
  const [favorites, setFavorites] = useLocalStorage<string[]>('favorites', ['Maltodextrin', 'Sugar', 'Whole Grains']);
  const [ingredientData] = useState<FavoriteIngredient[]>(defaultFavorites);

  const handleRemove = (name: string) => {
    setFavorites(favorites.filter(f => f !== name));
    toast({
      title: "Removed from favorites",
      description: `${name} has been removed from your watchlist.`,
    });
  };

  const getConcernBadge = (concern: string) => {
    switch (concern) {
      case 'safe': return <Badge className="bg-mint/20 text-mint border-mint/30">Likely Safe</Badge>;
      case 'moderate': return <Badge className="bg-warning/20 text-warning border-warning/30">Worth Limiting</Badge>;
      case 'caution': return <Badge className="bg-coral/20 text-coral border-coral/30">Use Caution</Badge>;
      default: return null;
    }
  };

  const getConcernIcon = (concern: string) => {
    switch (concern) {
      case 'safe': return <CheckCircle className="w-5 h-5 text-mint" />;
      case 'moderate': return <AlertTriangle className="w-5 h-5 text-warning" />;
      case 'caution': return <AlertTriangle className="w-5 h-5 text-coral" />;
      default: return <HelpCircle className="w-5 h-5 text-muted-foreground" />;
    }
  };

  return (
    <Layout>
      <div className="p-8 max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-glow">
              <Heart className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Favorites & Watchlist</h1>
              <p className="text-muted-foreground">Track ingredients you care about</p>
            </div>
          </div>
        </div>

        {favorites.length === 0 ? (
          <Card className="glass-card">
            <CardContent className="py-16 text-center">
              <Heart className="w-16 h-16 mx-auto text-muted-foreground mb-4 opacity-50" />
              <h3 className="text-xl font-medium text-foreground mb-2">No Favorites Yet</h3>
              <p className="text-muted-foreground">
                Click the heart icon on any ingredient during a scan to add it to your watchlist.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {favorites.map((name) => {
              const data = ingredientData.find(i => i.name === name) || {
                name,
                concern: 'moderate' as const,
                description: 'Added to your watchlist'
              };
              
              return (
                <Card key={name} className="glass-card">
                  <CardContent className="py-4">
                    <div className="flex items-start gap-4">
                      {getConcernIcon(data.concern)}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-foreground">{data.name}</h3>
                          {getConcernBadge(data.concern)}
                        </div>
                        <p className="text-sm text-muted-foreground">{data.description}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemove(name)}
                        className="text-coral hover:text-coral hover:bg-coral/10"
                      >
                        <HeartOff className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        <Card className="glass-card mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Info className="w-5 h-5 text-info" />
              How Favorites Work
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>
              When you add ingredients to your favorites, NutriAI will:
            </p>
            <ul className="list-disc list-inside space-y-2">
              <li>Alert you when these ingredients appear in scanned products</li>
              <li>Track patterns in how often you encounter them</li>
              <li>Provide personalized recommendations based on your concerns</li>
              <li>Help you identify healthier alternatives</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
