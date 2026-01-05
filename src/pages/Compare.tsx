import { useState, useEffect } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { useLocation } from 'react-router-dom';
import { 
  GitCompare, 
  CheckCircle,
  XCircle,
  Equal,
  Sparkles,
  Loader2,
  TrendingUp,
  TrendingDown,
  Minus
} from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

interface ProductData {
  name: string;
  ingredients: string;
  score: number;
  concerns: string[];
  benefits: string[];
  metrics: {
    sugar: number;
    sodium: number;
    fiber: number;
    protein: number;
    additives: number;
    naturalness: number;
  };
}

interface ComparisonResult {
  product1: ProductData;
  product2: ProductData;
  winner: 1 | 2 | 'tie';
  reason: string;
  detailedComparison: {
    category: string;
    product1Value: string;
    product2Value: string;
    winner: 1 | 2 | 'tie';
  }[];
}

export default function Compare() {
  const { toast } = useToast();
  const location = useLocation();
  const [product1, setProduct1] = useState('');
  const [product2, setProduct2] = useState('');
  const [isComparing, setIsComparing] = useState(false);
  const [result, setResult] = useState<ComparisonResult | null>(null);

  useEffect(() => {
    if (location.state?.product1) {
      setProduct1(location.state.product1);
    }
    if (location.state?.product2) {
      setProduct2(location.state.product2);
    }
  }, [location.state]);

  const analyzeProduct = (ingredients: string, name: string): ProductData => {
    const lower = ingredients.toLowerCase();
    
    const hasSugar = lower.includes('sugar') || lower.includes('syrup') || lower.includes('fructose');
    const hasSalt = lower.includes('salt') || lower.includes('sodium');
    const hasFiber = lower.includes('fiber') || lower.includes('whole grain');
    const hasProtein = lower.includes('protein') || lower.includes('whey');
    const hasAdditives = lower.includes('msg') || lower.includes('benzoate') || lower.includes('artificial');
    const hasNatural = lower.includes('organic') || lower.includes('natural') || lower.includes('whole');

    const concerns: string[] = [];
    const benefits: string[] = [];

    if (hasSugar) concerns.push('Contains added sugars');
    if (hasAdditives) concerns.push('Contains additives/preservatives');
    if (lower.includes('palm oil')) concerns.push('Contains palm oil');
    if (lower.includes('high fructose')) concerns.push('High fructose corn syrup');

    if (hasFiber) benefits.push('Good fiber content');
    if (hasProtein) benefits.push('Good protein source');
    if (hasNatural) benefits.push('Natural ingredients');
    if (lower.includes('vitamin')) benefits.push('Vitamin fortified');

    const metrics = {
      sugar: hasSugar ? Math.floor(Math.random() * 40) + 30 : Math.floor(Math.random() * 20) + 10,
      sodium: hasSalt ? Math.floor(Math.random() * 40) + 40 : Math.floor(Math.random() * 30) + 10,
      fiber: hasFiber ? Math.floor(Math.random() * 30) + 50 : Math.floor(Math.random() * 30) + 10,
      protein: hasProtein ? Math.floor(Math.random() * 30) + 50 : Math.floor(Math.random() * 30) + 20,
      additives: hasAdditives ? Math.floor(Math.random() * 40) + 40 : Math.floor(Math.random() * 20) + 5,
      naturalness: hasNatural ? Math.floor(Math.random() * 30) + 60 : Math.floor(Math.random() * 40) + 20,
    };

    const score = Math.floor(
      (100 - metrics.sugar * 0.3) + 
      (100 - metrics.sodium * 0.2) + 
      (metrics.fiber * 0.2) + 
      (metrics.protein * 0.15) + 
      (100 - metrics.additives * 0.25) + 
      (metrics.naturalness * 0.2)
    ) / 6;

    return {
      name,
      ingredients,
      score: Math.max(20, Math.min(95, score)),
      concerns,
      benefits,
      metrics
    };
  };

  const handleCompare = () => {
    if (!product1.trim() || !product2.trim()) {
      toast({
        title: "Missing ingredients",
        description: "Please enter ingredients for both products.",
        variant: "destructive"
      });
      return;
    }

    setIsComparing(true);

    setTimeout(() => {
      const p1 = analyzeProduct(product1, 'Product A');
      const p2 = analyzeProduct(product2, 'Product B');

      const detailedComparison = [
        { 
          category: 'Health Score', 
          product1Value: `${p1.score}/100`, 
          product2Value: `${p2.score}/100`, 
          winner: p1.score > p2.score ? 1 : p1.score < p2.score ? 2 : 'tie' as 1 | 2 | 'tie'
        },
        { 
          category: 'Sugar Content', 
          product1Value: `${p1.metrics.sugar}%`, 
          product2Value: `${p2.metrics.sugar}%`, 
          winner: p1.metrics.sugar < p2.metrics.sugar ? 1 : p1.metrics.sugar > p2.metrics.sugar ? 2 : 'tie' as 1 | 2 | 'tie'
        },
        { 
          category: 'Sodium Level', 
          product1Value: `${p1.metrics.sodium}%`, 
          product2Value: `${p2.metrics.sodium}%`, 
          winner: p1.metrics.sodium < p2.metrics.sodium ? 1 : p1.metrics.sodium > p2.metrics.sodium ? 2 : 'tie' as 1 | 2 | 'tie'
        },
        { 
          category: 'Fiber Content', 
          product1Value: `${p1.metrics.fiber}%`, 
          product2Value: `${p2.metrics.fiber}%`, 
          winner: p1.metrics.fiber > p2.metrics.fiber ? 1 : p1.metrics.fiber < p2.metrics.fiber ? 2 : 'tie' as 1 | 2 | 'tie'
        },
        { 
          category: 'Protein Content', 
          product1Value: `${p1.metrics.protein}%`, 
          product2Value: `${p2.metrics.protein}%`, 
          winner: p1.metrics.protein > p2.metrics.protein ? 1 : p1.metrics.protein < p2.metrics.protein ? 2 : 'tie' as 1 | 2 | 'tie'
        },
        { 
          category: 'Additives', 
          product1Value: `${p1.metrics.additives}%`, 
          product2Value: `${p2.metrics.additives}%`, 
          winner: p1.metrics.additives < p2.metrics.additives ? 1 : p1.metrics.additives > p2.metrics.additives ? 2 : 'tie' as 1 | 2 | 'tie'
        },
        { 
          category: 'Naturalness', 
          product1Value: `${p1.metrics.naturalness}%`, 
          product2Value: `${p2.metrics.naturalness}%`, 
          winner: p1.metrics.naturalness > p2.metrics.naturalness ? 1 : p1.metrics.naturalness < p2.metrics.naturalness ? 2 : 'tie' as 1 | 2 | 'tie'
        },
        { 
          category: 'Concerns', 
          product1Value: `${p1.concerns.length} issues`, 
          product2Value: `${p2.concerns.length} issues`, 
          winner: p1.concerns.length < p2.concerns.length ? 1 : p1.concerns.length > p2.concerns.length ? 2 : 'tie' as 1 | 2 | 'tie'
        },
        { 
          category: 'Benefits', 
          product1Value: `${p1.benefits.length} benefits`, 
          product2Value: `${p2.benefits.length} benefits`, 
          winner: p1.benefits.length > p2.benefits.length ? 1 : p1.benefits.length < p2.benefits.length ? 2 : 'tie' as 1 | 2 | 'tie'
        },
      ];

      let winner: 1 | 2 | 'tie' = 'tie';
      let reason = '';

      if (p1.score > p2.score + 5) {
        winner = 1;
        reason = `Product A scores ${p1.score - p2.score} points higher with ${p1.benefits.length} benefits and only ${p1.concerns.length} concern(s). It's the better choice for overall health.`;
      } else if (p2.score > p1.score + 5) {
        winner = 2;
        reason = `Product B scores ${p2.score - p1.score} points higher with ${p2.benefits.length} benefits and only ${p2.concerns.length} concern(s). It's the better choice for overall health.`;
      } else {
        reason = 'Both products are comparable in terms of overall health impact. Choose based on your specific dietary needs and preferences.';
      }

      setResult({
        product1: p1,
        product2: p2,
        winner,
        reason,
        detailedComparison
      });
      setIsComparing(false);
    }, 2000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'text-mint';
    if (score >= 40) return 'text-warning';
    return 'text-coral';
  };

  const getWinnerIcon = (winner: 1 | 2 | 'tie') => {
    if (winner === 'tie') return <Minus className="w-4 h-4 text-muted-foreground" />;
    return winner === 1 
      ? <TrendingUp className="w-4 h-4 text-mint" /> 
      : <TrendingDown className="w-4 h-4 text-coral" />;
  };

  const barChartData = result ? [
    { name: 'Sugar', 'Product A': result.product1.metrics.sugar, 'Product B': result.product2.metrics.sugar },
    { name: 'Sodium', 'Product A': result.product1.metrics.sodium, 'Product B': result.product2.metrics.sodium },
    { name: 'Fiber', 'Product A': result.product1.metrics.fiber, 'Product B': result.product2.metrics.fiber },
    { name: 'Protein', 'Product A': result.product1.metrics.protein, 'Product B': result.product2.metrics.protein },
    { name: 'Additives', 'Product A': result.product1.metrics.additives, 'Product B': result.product2.metrics.additives },
    { name: 'Natural', 'Product A': result.product1.metrics.naturalness, 'Product B': result.product2.metrics.naturalness },
  ] : [];

  const radarChartData = result ? [
    { subject: 'Health Score', A: result.product1.score, B: result.product2.score, fullMark: 100 },
    { subject: 'Low Sugar', A: 100 - result.product1.metrics.sugar, B: 100 - result.product2.metrics.sugar, fullMark: 100 },
    { subject: 'Low Sodium', A: 100 - result.product1.metrics.sodium, B: 100 - result.product2.metrics.sodium, fullMark: 100 },
    { subject: 'Fiber', A: result.product1.metrics.fiber, B: result.product2.metrics.fiber, fullMark: 100 },
    { subject: 'Protein', A: result.product1.metrics.protein, B: result.product2.metrics.protein, fullMark: 100 },
    { subject: 'Naturalness', A: result.product1.metrics.naturalness, B: result.product2.metrics.naturalness, fullMark: 100 },
  ] : [];

  return (
    <Layout>
      <div className="p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-glow">
              <GitCompare className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Compare Products</h1>
              <p className="text-muted-foreground">Side-by-side ingredient comparison with charts</p>
            </div>
          </div>
        </div>

        {/* Input Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-foreground">Product A</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Enter ingredients for first product..."
                value={product1}
                onChange={(e) => setProduct1(e.target.value)}
                className="min-h-[150px] bg-muted border-border"
              />
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-foreground">Product B</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Enter ingredients for second product..."
                value={product2}
                onChange={(e) => setProduct2(e.target.value)}
                className="min-h-[150px] bg-muted border-border"
              />
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-center mb-8">
          <Button
            size="lg"
            className="bg-gradient-to-r from-primary to-secondary text-primary-foreground"
            onClick={handleCompare}
            disabled={isComparing}
          >
            {isComparing ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Comparing...
              </>
            ) : (
              <>
                <GitCompare className="w-5 h-5 mr-2" />
                Compare Products
              </>
            )}
          </Button>
        </div>

        {/* Results Section */}
        {result && (
          <div className="space-y-6 animate-fade-in">
            {/* Winner Card */}
            <Card className={`glass-card ${
              result.winner === 'tie' 
                ? 'border-secondary/30' 
                : 'border-mint/30'
            }`}>
              <CardContent className="py-6 text-center">
                <div className="flex items-center justify-center gap-2 mb-3">
                  {result.winner === 'tie' ? (
                    <Equal className="w-8 h-8 text-secondary" />
                  ) : (
                    <Sparkles className="w-8 h-8 text-mint" />
                  )}
                  <h2 className="text-2xl font-bold text-foreground">
                    {result.winner === 'tie' 
                      ? "It's a Tie!" 
                      : `Product ${result.winner === 1 ? 'A' : 'B'} is Better`
                    }
                  </h2>
                </div>
                <p className="text-muted-foreground max-w-2xl mx-auto">{result.reason}</p>
              </CardContent>
            </Card>

            {/* Comparison Table */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-foreground">Detailed Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-muted-foreground">Category</TableHead>
                      <TableHead className="text-center text-muted-foreground">Product A</TableHead>
                      <TableHead className="text-center text-muted-foreground">Product B</TableHead>
                      <TableHead className="text-center text-muted-foreground">Winner</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {result.detailedComparison.map((row, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium text-foreground">{row.category}</TableCell>
                        <TableCell className={`text-center ${row.winner === 1 ? 'text-mint font-semibold' : 'text-muted-foreground'}`}>
                          {row.product1Value}
                        </TableCell>
                        <TableCell className={`text-center ${row.winner === 2 ? 'text-mint font-semibold' : 'text-muted-foreground'}`}>
                          {row.product2Value}
                        </TableCell>
                        <TableCell className="text-center">
                          {row.winner === 'tie' ? (
                            <Badge variant="outline" className="bg-muted">Tie</Badge>
                          ) : (
                            <Badge className={row.winner === 1 ? 'bg-primary/20 text-primary' : 'bg-secondary/20 text-secondary'}>
                              {row.winner === 1 ? 'A' : 'B'}
                            </Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Bar Chart */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-foreground">Nutrient Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={barChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                      <YAxis tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--card))', 
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px',
                          color: 'hsl(var(--foreground))'
                        }} 
                      />
                      <Legend />
                      <Bar dataKey="Product A" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="Product B" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Radar Chart */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-foreground">Overall Health Profile</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <RadarChart data={radarChartData}>
                      <PolarGrid stroke="hsl(var(--border))" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                      <Radar name="Product A" dataKey="A" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.3} />
                      <Radar name="Product B" dataKey="B" stroke="hsl(var(--secondary))" fill="hsl(var(--secondary))" fillOpacity={0.3} />
                      <Legend />
                    </RadarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Product Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[result.product1, result.product2].map((product, index) => {
                const isWinner = result.winner === (index + 1);
                return (
                  <Card 
                    key={index} 
                    className={`glass-card ${isWinner ? 'ring-2 ring-mint/50' : ''}`}
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-foreground">
                          {product.name}
                          {isWinner && (
                            <Badge className="ml-2 bg-mint/20 text-mint">Better Choice</Badge>
                          )}
                        </CardTitle>
                        <div className={`text-3xl font-bold ${getScoreColor(product.score)}`}>
                          {product.score}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-muted-foreground">Health Score</span>
                          <span className="text-foreground">{product.score}/100</span>
                        </div>
                        <Progress value={product.score} className="h-2" />
                      </div>

                      <div>
                        <h4 className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                          <XCircle className="w-4 h-4 text-coral" />
                          Concerns ({product.concerns.length})
                        </h4>
                        <ul className="space-y-1">
                          {product.concerns.length > 0 ? product.concerns.map((concern, i) => (
                            <li key={i} className="text-sm text-muted-foreground">• {concern}</li>
                          )) : <li className="text-sm text-muted-foreground">• No major concerns</li>}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-mint" />
                          Benefits ({product.benefits.length})
                        </h4>
                        <ul className="space-y-1">
                          {product.benefits.length > 0 ? product.benefits.map((benefit, i) => (
                            <li key={i} className="text-sm text-muted-foreground">• {benefit}</li>
                          )) : <li className="text-sm text-muted-foreground">• No specific benefits noted</li>}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
