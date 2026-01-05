import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { 
  History, 
  Search, 
  Trash2, 
  Eye, 
  Calendar,
  Star,
  GitCompare
} from 'lucide-react';

interface ScanHistoryItem {
  input: string;
  result: {
    overallScore: number;
    processingLevel: string;
    summary: string;
  };
  date: string;
}

export default function HistoryPage() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [scanHistory, setScanHistory] = useLocalStorage<ScanHistoryItem[]>('scanHistory', []);
  const [favorites, setFavorites] = useLocalStorage<ScanHistoryItem[]>('favorites', []);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest' | 'highest' | 'lowest'>('newest');
  const [selectedItems, setSelectedItems] = useState<number[]>([]);

  const handleDelete = (index: number) => {
    const newHistory = [...scanHistory];
    newHistory.splice(index, 1);
    setScanHistory(newHistory);
    toast({
      title: "Scan deleted",
      description: "The scan has been removed from history.",
    });
  };

  const handleClearAll = () => {
    setScanHistory([]);
    toast({
      title: "History cleared",
      description: "All scan history has been removed.",
    });
  };

  const handleAddToFavorites = (item: ScanHistoryItem) => {
    if (!favorites.some(f => f.input === item.input && f.date === item.date)) {
      setFavorites([item, ...favorites]);
      toast({
        title: "Added to favorites",
        description: "This scan has been saved to favorites.",
      });
    } else {
      toast({
        title: "Already in favorites",
        description: "This scan is already in your favorites.",
      });
    }
  };

  const handleCompareSelected = () => {
    if (selectedItems.length === 2) {
      const item1 = sortedHistory[selectedItems[0]];
      const item2 = sortedHistory[selectedItems[1]];
      navigate('/compare', { 
        state: { 
          product1: item1.input, 
          product2: item2.input 
        } 
      });
    } else {
      toast({
        title: "Select 2 items",
        description: "Please select exactly 2 items to compare.",
        variant: "destructive"
      });
    }
  };

  const toggleSelect = (index: number) => {
    if (selectedItems.includes(index)) {
      setSelectedItems(selectedItems.filter(i => i !== index));
    } else if (selectedItems.length < 2) {
      setSelectedItems([...selectedItems, index]);
    } else {
      toast({
        title: "Maximum selection reached",
        description: "You can only compare 2 items at a time.",
      });
    }
  };

  const sortedHistory = [...scanHistory]
    .filter(item => item.input.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      switch (sortOrder) {
        case 'newest':
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        case 'oldest':
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        case 'highest':
          return b.result.overallScore - a.result.overallScore;
        case 'lowest':
          return a.result.overallScore - b.result.overallScore;
        default:
          return 0;
      }
    });

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'bg-mint/20 text-mint border-mint/30';
    if (score >= 40) return 'bg-warning/20 text-warning border-warning/30';
    return 'bg-coral/20 text-coral border-coral/30';
  };

  const getProcessingColor = (level: string) => {
    if (level === 'minimally') return 'bg-mint/20 text-mint';
    if (level === 'moderately') return 'bg-warning/20 text-warning';
    return 'bg-coral/20 text-coral';
  };

  return (
    <Layout>
      <div className="p-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-glow">
                <History className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Scan History</h1>
                <p className="text-muted-foreground">View all your past scans ({scanHistory.length} total)</p>
              </div>
            </div>
            <div className="flex gap-2">
              {selectedItems.length === 2 && (
                <Button onClick={handleCompareSelected}>
                  <GitCompare className="w-4 h-4 mr-2" />
                  Compare Selected
                </Button>
              )}
              {scanHistory.length > 0 && (
                <Button variant="outline" onClick={handleClearAll}>
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear All
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search scans..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-muted border-border"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {(['newest', 'oldest', 'highest', 'lowest'] as const).map((order) => (
              <Button
                key={order}
                variant={sortOrder === order ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSortOrder(order)}
              >
                {order === 'highest' ? 'Best Score' : order === 'lowest' ? 'Worst Score' : order.charAt(0).toUpperCase() + order.slice(1)}
              </Button>
            ))}
          </div>
        </div>

        {selectedItems.length > 0 && (
          <div className="mb-4 p-3 rounded-xl bg-primary/10 border border-primary/30">
            <p className="text-sm text-foreground">
              <span className="font-medium">{selectedItems.length}/2 items selected</span> - Select 2 items to compare them
            </p>
          </div>
        )}

        {/* History List */}
        {sortedHistory.length === 0 ? (
          <Card className="glass-card">
            <CardContent className="py-16 text-center">
              <History className="w-16 h-16 mx-auto text-muted-foreground mb-4 opacity-50" />
              <h3 className="text-xl font-medium text-foreground mb-2">No Scan History</h3>
              <p className="text-muted-foreground mb-4">
                {searchQuery ? 'No scans match your search.' : 'Start scanning food labels to build your history.'}
              </p>
              <Button onClick={() => navigate('/scan')}>
                Start Scanning
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {sortedHistory.map((item, index) => (
              <Card 
                key={index} 
                className={`glass-card transition-all duration-200 ${selectedItems.includes(index) ? 'ring-2 ring-primary' : ''}`}
              >
                <CardContent className="py-4">
                  <div className="flex items-start justify-between gap-4">
                    <div 
                      className="flex items-center gap-3 cursor-pointer"
                      onClick={() => toggleSelect(index)}
                    >
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        selectedItems.includes(index) 
                          ? 'bg-primary border-primary' 
                          : 'border-muted-foreground'
                      }`}>
                        {selectedItems.includes(index) && (
                          <div className="w-3 h-3 bg-primary-foreground rounded-full" />
                        )}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <Badge className={getScoreColor(item.result.overallScore)}>
                          Score: {item.result.overallScore}
                        </Badge>
                        <Badge className={getProcessingColor(item.result.processingLevel)}>
                          {item.result.processingLevel} processed
                        </Badge>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(item.date).toLocaleDateString()} at {new Date(item.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="text-sm text-foreground line-clamp-2 mb-2">
                        {item.input}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.result.summary}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleAddToFavorites(item)}
                        title="Add to favorites"
                      >
                        <Star className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => navigate('/scan', { state: { prefill: item.input } })}
                        title="Re-analyze"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => handleDelete(index)}
                        className="text-coral hover:text-coral hover:bg-coral/10"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
