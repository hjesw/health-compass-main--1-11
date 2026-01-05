import { useState, useRef } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { 
  Camera, 
  Upload, 
  Keyboard, 
  Mic, 
  Sparkles, 
  ArrowRight,
  AlertTriangle,
  CheckCircle,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  ExternalLink,
  Square,
  Star,
  Image as ImageIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ConfidenceMeter } from '@/components/dashboard/ConfidenceMeter';
import { useVoiceRecording } from '@/hooks/useVoiceRecording';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';

interface Ingredient {
  chemical: string;
  common: string;
  plain: string;
  quantity: string;
  confidence: 'high' | 'mixed' | 'low';
  impact: 'concern' | 'beneficial' | 'moderate';
  category: string;
}

interface ScanResult {
  input: string;
  ingredients: Ingredient[];
  overallScore: number;
  processingLevel: string;
  summary: string;
  concerns: number;
  benefits: number;
  date: string;
  timeContext: string;
}

interface ScanHistoryItem {
  input: string;
  result: {
    overallScore: number;
    processingLevel: string;
    summary: string;
  };
  date: string;
}

const ingredientDatabase: Record<string, Omit<Ingredient, 'quantity'>> = {
  'msg': { chemical: 'INS 621', common: 'Monosodium Glutamate (MSG)', plain: 'A flavour enhancer that can cause headaches in some people', confidence: 'high', impact: 'moderate', category: 'Additives' },
  'maltodextrin': { chemical: 'Maltodextrin', common: 'Maltodextrin', plain: 'A fast-digesting carb that spikes blood sugar quickly', confidence: 'high', impact: 'concern', category: 'Sweeteners' },
  'sodium benzoate': { chemical: 'Sodium Benzoate', common: 'Sodium Benzoate', plain: 'A preservative that may form harmful compounds when combined with vitamin C', confidence: 'mixed', impact: 'moderate', category: 'Preservatives' },
  'ascorbic acid': { chemical: 'Ascorbic Acid', common: 'Vitamin C', plain: 'Essential vitamin that supports immune function', confidence: 'high', impact: 'beneficial', category: 'Vitamins' },
  'sugar': { chemical: 'Sucrose', common: 'Sugar', plain: 'Simple carbohydrate that provides quick energy but can spike blood sugar', confidence: 'high', impact: 'concern', category: 'Sweeteners' },
  'salt': { chemical: 'Sodium Chloride', common: 'Salt', plain: 'Essential mineral but excess can raise blood pressure', confidence: 'high', impact: 'moderate', category: 'Minerals' },
  'water': { chemical: 'H2O', common: 'Water', plain: 'Essential for hydration and all bodily functions', confidence: 'high', impact: 'beneficial', category: 'Base' },
  'palm oil': { chemical: 'Palm Oil', common: 'Palm Oil', plain: 'High in saturated fat, linked to heart disease when consumed excessively', confidence: 'high', impact: 'concern', category: 'Fats' },
  'wheat flour': { chemical: 'Wheat Flour', common: 'Wheat Flour', plain: 'Refined carbohydrate, contains gluten, moderate glycemic index', confidence: 'high', impact: 'moderate', category: 'Carbohydrates' },
  'natural flavors': { chemical: 'Natural Flavors', common: 'Natural Flavors', plain: 'Extracted from natural sources but exact composition often unclear', confidence: 'low', impact: 'moderate', category: 'Additives' },
  'citric acid': { chemical: 'Citric Acid', common: 'Citric Acid', plain: 'Natural preservative found in citrus fruits, generally safe', confidence: 'high', impact: 'beneficial', category: 'Preservatives' },
  'high fructose corn syrup': { chemical: 'HFCS', common: 'High Fructose Corn Syrup', plain: 'Highly processed sweetener linked to obesity and metabolic issues', confidence: 'high', impact: 'concern', category: 'Sweeteners' },
  'artificial colors': { chemical: 'Synthetic Dyes', common: 'Artificial Colors', plain: 'Synthetic colorants some linked to hyperactivity in children', confidence: 'mixed', impact: 'concern', category: 'Additives' },
  'potassium sorbate': { chemical: 'Potassium Sorbate', common: 'Potassium Sorbate', plain: 'Common preservative, generally recognized as safe in small amounts', confidence: 'high', impact: 'moderate', category: 'Preservatives' },
  'whole grain': { chemical: 'Whole Grain', common: 'Whole Grain', plain: 'Contains fiber and nutrients, slower digestion than refined grains', confidence: 'high', impact: 'beneficial', category: 'Carbohydrates' },
  'protein': { chemical: 'Protein', common: 'Protein', plain: 'Essential macronutrient for muscle building and repair', confidence: 'high', impact: 'beneficial', category: 'Macronutrients' },
  'fiber': { chemical: 'Dietary Fiber', common: 'Fiber', plain: 'Aids digestion and promotes gut health', confidence: 'high', impact: 'beneficial', category: 'Carbohydrates' },
};

const alternatives = [
  { name: 'Organic Alternative A', reason: 'No artificial preservatives, 50% less sugar', match: 92 },
  { name: 'Natural Brand B', reason: 'Clean label, no MSG or maltodextrin', match: 87 },
  { name: 'Health Choice C', reason: 'Minimally processed, whole food ingredients', match: 81 },
];

function analyzeIngredients(input: string): Ingredient[] {
  const ingredients: Ingredient[] = [];
  const lowerInput = input.toLowerCase();
  
  Object.entries(ingredientDatabase).forEach(([key, data]) => {
    if (lowerInput.includes(key)) {
      const quantity = `${(Math.random() * 10 + 0.1).toFixed(1)}%`;
      ingredients.push({ ...data, quantity });
    }
  });

  // If no known ingredients found, create generic ones from input
  if (ingredients.length === 0) {
    const words = input.split(/[,;]+/).map(w => w.trim()).filter(w => w.length > 2);
    words.slice(0, 5).forEach((word, index) => {
      ingredients.push({
        chemical: word,
        common: word,
        plain: 'Ingredient requiring further analysis',
        quantity: `${(Math.random() * 15 + 1).toFixed(1)}%`,
        confidence: 'low',
        impact: index % 3 === 0 ? 'concern' : index % 3 === 1 ? 'beneficial' : 'moderate',
        category: 'Unknown'
      });
    });
  }

  return ingredients;
}

function getTimeBasedAdvice(timeContext: string, processingLevel: string): string {
  const adviceMap: Record<string, string> = {
    morning: 'Morning consumption is generally fine. Your metabolism is most active now.',
    afternoon: 'Good timing for this type of food. Energy levels can benefit.',
    evening: 'Consider portion size as digestion slows in the evening.',
    'late night': `Late night consumption of ${processingLevel} processed foods may affect sleep quality and digestion.`,
    'post-workout': 'Post-workout timing is good for nutrient absorption, especially if it contains protein.',
    anytime: 'This can be consumed at any time, but mindful eating is always recommended.',
  };
  return adviceMap[timeContext] || adviceMap.anytime;
}

export default function Scan() {
  const [inputMethod, setInputMethod] = useState<'image' | 'text' | 'voice'>('text');
  const [textInput, setTextInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [expandedIngredient, setExpandedIngredient] = useState<number | null>(null);
  const [timeContext, setTimeContext] = useState('anytime');
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { isRecording, startRecording, stopRecording, transcript, setTranscript } = useVoiceRecording();
  const [scanHistory, setScanHistory] = useLocalStorage<ScanHistoryItem[]>('scanHistory', []);
  const [favorites, setFavorites] = useLocalStorage<ScanHistoryItem[]>('favorites', []);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
        // Simulate OCR - in reality this would call an AI service
        const simulatedText = "Water, Sugar, Palm Oil, Wheat Flour, Salt, MSG, Natural Flavors, Citric Acid, Sodium Benzoate";
        setTextInput(simulatedText);
        toast({
          title: "Image processed",
          description: "Ingredients extracted from image. You can edit if needed.",
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVoiceToggle = async () => {
    if (isRecording) {
      stopRecording();
      // Simulate speech-to-text
      setTimeout(() => {
        const simulatedTranscript = "Sugar, Salt, Wheat Flour, Natural Flavors, Maltodextrin, Ascorbic Acid";
        setTranscript(simulatedTranscript);
        setTextInput(simulatedTranscript);
        toast({
          title: "Voice processed",
          description: "Speech converted to text. You can edit if needed.",
        });
      }, 500);
    } else {
      await startRecording();
      toast({
        title: "Recording started",
        description: "Speak the ingredients clearly. Click again to stop.",
      });
    }
  };

  const handleAnalyze = () => {
    const inputToAnalyze = textInput || transcript;
    
    if (!inputToAnalyze.trim()) {
      toast({
        title: "No input provided",
        description: "Please enter ingredients via text, image, or voice.",
        variant: "destructive"
      });
      return;
    }

    setIsAnalyzing(true);
    
    setTimeout(() => {
      const ingredients = analyzeIngredients(inputToAnalyze);
      const concerns = ingredients.filter(i => i.impact === 'concern').length;
      const benefits = ingredients.filter(i => i.impact === 'beneficial').length;
      const score = Math.max(20, Math.min(95, 70 + (benefits * 8) - (concerns * 12)));
      const processingLevel = concerns > 2 ? 'ultra' : concerns > 0 ? 'moderately' : 'minimally';
      
      const result: ScanResult = {
        input: inputToAnalyze,
        ingredients,
        overallScore: score,
        processingLevel,
        summary: `This product is ${processingLevel} processed with ${concerns} concern(s) and ${benefits} beneficial ingredient(s).`,
        concerns,
        benefits,
        date: new Date().toISOString(),
        timeContext
      };
      
      setScanResult(result);
      setShowResults(true);
      setIsAnalyzing(false);

      // Save to history
      const historyItem: ScanHistoryItem = {
        input: inputToAnalyze,
        result: {
          overallScore: score,
          processingLevel,
          summary: result.summary
        },
        date: result.date
      };
      setScanHistory([historyItem, ...scanHistory.slice(0, 49)]);

      toast({
        title: "Analysis complete",
        description: `Found ${ingredients.length} ingredients to analyze.`,
      });
    }, 2000);
  };

  const handleAddToFavorites = () => {
    if (scanResult) {
      const favoriteItem: ScanHistoryItem = {
        input: scanResult.input,
        result: {
          overallScore: scanResult.overallScore,
          processingLevel: scanResult.processingLevel,
          summary: scanResult.summary
        },
        date: scanResult.date
      };
      setFavorites([favoriteItem, ...favorites]);
      toast({
        title: "Added to favorites",
        description: "This scan has been saved to your favorites.",
      });
    }
  };

  const handleCompare = () => {
    if (scanResult) {
      navigate('/compare', { state: { product1: scanResult.input } });
    }
  };

  return (
    <Layout>
      <div className="p-8 max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <h1 className="text-3xl font-bold text-foreground mb-2">Scan Food Label</h1>
          <p className="text-muted-foreground">
            Upload an image, type, or speak the ingredients for AI analysis
          </p>
        </div>

        {/* Input Method Selector */}
        <div className="flex gap-4 mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          {[
            { id: 'image', icon: Camera, label: 'Image' },
            { id: 'text', icon: Keyboard, label: 'Text' },
            { id: 'voice', icon: Mic, label: 'Voice' },
          ].map((method) => (
            <button
              key={method.id}
              onClick={() => setInputMethod(method.id as 'image' | 'text' | 'voice')}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-300",
                inputMethod === method.id
                  ? "bg-primary text-primary-foreground shadow-button"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              )}
            >
              <method.icon className="w-5 h-5" />
              <span className="font-medium">{method.label}</span>
            </button>
          ))}
        </div>

        {/* Input Area */}
        <div className="glass-card p-8 mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          {inputMethod === 'image' && (
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              {uploadedImage ? (
                <div className="space-y-4">
                  <div className="relative rounded-xl overflow-hidden max-h-64">
                    <img src={uploadedImage} alt="Uploaded food label" className="w-full object-contain" />
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Different Image
                    </Button>
                    <Button variant="outline" onClick={() => { setUploadedImage(null); setTextInput(''); }}>
                      Clear
                    </Button>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground mb-2">Extracted Ingredients (editable):</p>
                    <textarea
                      value={textInput}
                      onChange={(e) => setTextInput(e.target.value)}
                      className="w-full h-24 bg-muted/50 border border-border rounded-xl p-4 text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                </div>
              ) : (
                <div 
                  className="border-2 border-dashed border-border rounded-xl p-12 text-center cursor-pointer hover:border-primary/50 transition-colors"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <ImageIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-foreground font-medium mb-2">Drop your image here</p>
                  <p className="text-sm text-muted-foreground mb-4">or click to browse</p>
                  <Button variant="outline">
                    <Camera className="w-4 h-4 mr-2" />
                    Choose Image
                  </Button>
                </div>
              )}
            </div>
          )}

          {inputMethod === 'text' && (
            <div>
              <textarea
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder="Enter ingredients list here... (e.g., Water, Sugar, Maltodextrin, Salt, MSG, Sodium Benzoate, Ascorbic Acid)"
                className="w-full h-40 bg-muted/50 border border-border rounded-xl p-4 text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <p className="text-xs text-muted-foreground mt-2">
                Tip: Copy and paste directly from the product label
              </p>
            </div>
          )}

          {inputMethod === 'voice' && (
            <div className="text-center py-8">
              <button 
                onClick={handleVoiceToggle}
                className={cn(
                  "w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300",
                  isRecording 
                    ? "bg-coral/30 animate-pulse" 
                    : "bg-primary/20 hover:bg-primary/30"
                )}
              >
                {isRecording ? (
                  <Square className="w-10 h-10 text-coral" />
                ) : (
                  <Mic className="w-10 h-10 text-primary" />
                )}
              </button>
              <p className="text-foreground font-medium mb-2">
                {isRecording ? 'Recording... Click to stop' : 'Click to start recording'}
              </p>
              <p className="text-sm text-muted-foreground">Speak the ingredients clearly</p>
              
              {transcript && (
                <div className="mt-6 text-left">
                  <p className="text-sm font-medium text-foreground mb-2">Transcribed text (editable):</p>
                  <textarea
                    value={textInput || transcript}
                    onChange={(e) => setTextInput(e.target.value)}
                    className="w-full h-24 bg-muted/50 border border-border rounded-xl p-4 text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              )}
            </div>
          )}

          {/* Time Context */}
          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-sm font-medium text-foreground mb-3">When are you eating this?</p>
            <div className="flex flex-wrap gap-2">
              {['Morning', 'Afternoon', 'Evening', 'Late Night', 'Post-Workout', 'Anytime'].map((time) => (
                <button
                  key={time}
                  onClick={() => setTimeContext(time.toLowerCase())}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm transition-all duration-200",
                    timeContext === time.toLowerCase()
                      ? "bg-secondary text-secondary-foreground"
                      : "bg-muted/50 text-muted-foreground hover:bg-muted"
                  )}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          <Button 
            variant="gradient" 
            size="lg" 
            className="w-full mt-6"
            onClick={handleAnalyze}
            disabled={isAnalyzing}
          >
            {isAnalyzing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Analyze Ingredients
              </>
            )}
          </Button>
        </div>

        {/* Results */}
        {showResults && scanResult && (
          <div className="space-y-6 animate-slide-up">
            {/* Summary Card */}
            <div className="glass-card p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-foreground mb-1">Analysis Summary</h2>
                  <p className="text-sm text-muted-foreground">Based on the ingredients provided</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleAddToFavorites}>
                    <Star className="w-4 h-4 mr-1" />
                    Save
                  </Button>
                  <div className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full",
                    scanResult.processingLevel === 'ultra' ? "bg-coral/20 text-coral" :
                    scanResult.processingLevel === 'moderately' ? "bg-warning/20 text-warning" :
                    "bg-mint/20 text-mint"
                  )}>
                    <AlertTriangle className="w-4 h-4" />
                    <span className="text-sm font-medium capitalize">{scanResult.processingLevel} Processed</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-muted/30 text-center">
                  <p className="text-2xl font-bold text-foreground">{scanResult.overallScore}</p>
                  <p className="text-xs text-muted-foreground">Health Score</p>
                </div>
                <div className="p-4 rounded-xl bg-muted/30 text-center">
                  <p className="text-2xl font-bold text-coral">{scanResult.concerns}</p>
                  <p className="text-xs text-muted-foreground">Concerns</p>
                </div>
                <div className="p-4 rounded-xl bg-muted/30 text-center">
                  <p className="text-2xl font-bold text-warning">{scanResult.ingredients.filter(i => i.impact === 'moderate').length}</p>
                  <p className="text-xs text-muted-foreground">Worth Limiting</p>
                </div>
                <div className="p-4 rounded-xl bg-muted/30 text-center">
                  <p className="text-2xl font-bold text-mint">{scanResult.benefits}</p>
                  <p className="text-xs text-muted-foreground">Beneficial</p>
                </div>
              </div>

              {/* Time-based advice */}
              <div className="p-4 rounded-xl bg-secondary/10 border border-secondary/30 mb-4">
                <p className="text-sm text-foreground">
                  <span className="font-semibold">Time-based advice ({timeContext}):</span> {getTimeBasedAdvice(timeContext, scanResult.processingLevel)}
                </p>
              </div>

              {/* Decision Summary */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
                <p className="text-sm text-foreground">
                  <span className="font-semibold">Quick Decision:</span> {scanResult.summary}
                </p>
              </div>
            </div>

            {/* Ingredient Breakdown */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Ingredient Breakdown</h3>
              <div className="space-y-3">
                {scanResult.ingredients.map((ingredient, index) => (
                  <div
                    key={index}
                    className={cn(
                      "rounded-xl border transition-all duration-300 cursor-pointer",
                      ingredient.impact === 'concern' 
                        ? "border-coral/30 bg-coral/5" 
                        : ingredient.impact === 'beneficial'
                        ? "border-mint/30 bg-mint/5"
                        : "border-border bg-muted/20"
                    )}
                  >
                    <div 
                      className="p-4 flex items-center justify-between"
                      onClick={() => setExpandedIngredient(expandedIngredient === index ? null : index)}
                    >
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-10 h-10 rounded-lg flex items-center justify-center",
                          ingredient.impact === 'concern' 
                            ? "bg-coral/20 text-coral" 
                            : ingredient.impact === 'beneficial'
                            ? "bg-mint/20 text-mint"
                            : "bg-warning/20 text-warning"
                        )}>
                          {ingredient.impact === 'concern' ? (
                            <AlertTriangle className="w-5 h-5" />
                          ) : ingredient.impact === 'beneficial' ? (
                            <CheckCircle className="w-5 h-5" />
                          ) : (
                            <HelpCircle className="w-5 h-5" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{ingredient.common}</p>
                          <p className="text-xs text-muted-foreground">{ingredient.chemical}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-medium text-secondary">{ingredient.quantity}</span>
                        {expandedIngredient === index ? (
                          <ChevronUp className="w-5 h-5 text-muted-foreground" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-muted-foreground" />
                        )}
                      </div>
                    </div>

                    {expandedIngredient === index && (
                      <div className="px-4 pb-4 space-y-4 animate-fade-in">
                        <div className="p-4 rounded-lg bg-card/50">
                          <p className="text-sm font-medium text-foreground mb-1">In Plain Language:</p>
                          <p className="text-sm text-muted-foreground">{ingredient.plain}</p>
                        </div>

                        <ConfidenceMeter level={ingredient.confidence} />

                        <div className="flex items-center justify-between pt-2">
                          <span className="text-xs text-muted-foreground">
                            Category: {ingredient.category}
                          </span>
                          <button className="text-xs text-primary hover:underline flex items-center gap-1">
                            Learn more <ExternalLink className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Alternatives */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Better Alternatives</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Based on your concerns, here are cleaner options:
              </p>
              <div className="space-y-3">
                {alternatives.map((alt, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-4 p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-xl bg-mint/20 flex items-center justify-center text-mint font-bold">
                      {alt.match}%
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{alt.name}</p>
                      <p className="text-sm text-muted-foreground">{alt.reason}</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={handleCompare}>
                      Compare <ArrowRight className="w-3 h-3 ml-1" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Follow-up Questions */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Ask Follow-up Questions</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "Is this okay daily?",
                  "Why is MSG controversial?",
                  "What's the least processed alternative?",
                  "How does time of day affect this?",
                ].map((question, index) => (
                  <button
                    key={index}
                    className="px-4 py-2 rounded-full bg-secondary/20 text-secondary hover:bg-secondary/30 transition-all duration-200 text-sm"
                    onClick={() => toast({ title: "AI Response", description: "This feature requires AI integration. Coming soon!" })}
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
