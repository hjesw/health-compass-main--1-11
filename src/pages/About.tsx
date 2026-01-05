import { Layout } from '@/components/layout/Layout';
import { 
  HelpCircle, 
  Camera, 
  Keyboard, 
  Mic, 
  Sparkles, 
  Shield, 
  Brain,
  ChevronRight,
  CheckCircle,
  AlertTriangle,
  HelpCircle as QuestionMark,
  Clock,
  Lightbulb,
  Layers,
  ArrowLeftRight,
  MessageCircle,
  Heart,
  Eye
} from 'lucide-react';

const features = [
  {
    icon: Camera,
    title: 'Multi-Input Analysis',
    description: 'Upload images, type text, or use voice to input ingredient lists. Our AI processes all formats seamlessly.',
    details: [
      'Image recognition for food labels',
      'Text parsing for copied ingredients',
      'Voice-to-text for hands-free input',
    ],
  },
  {
    icon: Sparkles,
    title: 'Ingredient Translation',
    description: 'Chemical names become plain language. "INS 621" becomes "A flavor enhancer that can cause headaches in some people."',
    details: [
      'Over 5,000 ingredients decoded',
      'Context-aware explanations',
      'Impact assessment for each ingredient',
    ],
  },
  {
    icon: Shield,
    title: 'Confidence Meter',
    description: 'We show you how confident our AI is about each piece of advice, so you know when evidence is strong or still evolving.',
    details: [
      'High confidence: Well-researched findings',
      'Mixed evidence: Some conflicting studies',
      'Limited data: More research needed',
    ],
  },
  {
    icon: Clock,
    title: 'Time-Based Advice',
    description: 'The same food has different impacts at different times. We adjust our advice based on when you\'re eating.',
    details: [
      'Morning: Metabolism & energy focus',
      'Post-workout: Recovery optimization',
      'Late night: Digestion considerations',
    ],
  },
  {
    icon: Layers,
    title: 'Processing Level Detection',
    description: 'We classify products as minimally, moderately, or ultra-processed to help you understand what you\'re consuming.',
    details: [
      'Minimally processed: Whole foods',
      'Moderately processed: Some modifications',
      'Ultra-processed: Industrial formulations',
    ],
  },
  {
    icon: ArrowLeftRight,
    title: 'Product Comparison',
    description: 'Compare two products side by side with AI-driven analysis focusing on the differences that actually matter.',
    details: [
      'Ingredient-by-ingredient comparison',
      'Health impact differences highlighted',
      'Clear winner recommendations',
    ],
  },
  {
    icon: Lightbulb,
    title: 'Alternative Suggestions',
    description: 'Based on your concerns and preferences, we suggest healthier alternatives that match your needs.',
    details: [
      'Personalized recommendations',
      'Match percentage scoring',
      'Clear reasoning for each suggestion',
    ],
  },
  {
    icon: MessageCircle,
    title: 'Natural Follow-ups',
    description: 'Ask follow-up questions like "Is this okay daily?" and get conversational, context-aware answers.',
    details: [
      'Unlimited follow-up questions',
      'Context remembered from analysis',
      'Expert-level explanations',
    ],
  },
  {
    icon: Heart,
    title: 'Health Profile Integration',
    description: 'Optionally add your health conditions or upload reports for personalized analysis.',
    details: [
      'Condition-aware recommendations',
      'Health report analysis',
      'Secure and private data handling',
    ],
  },
  {
    icon: Eye,
    title: 'Implicit Learning',
    description: 'Our AI notices your patterns and concerns over time, adjusting future explanations accordingly.',
    details: [
      'Learns your preferences',
      'Remembers repeated concerns',
      'Personalizes without asking',
    ],
  },
];

const howToSteps = [
  {
    step: 1,
    title: 'Choose Your Input Method',
    description: 'Take a photo of the ingredient label, type the ingredients, or speak them aloud.',
    icon: Camera,
  },
  {
    step: 2,
    title: 'Set Your Context',
    description: 'Optionally specify when you\'re eating this product for time-aware advice.',
    icon: Clock,
  },
  {
    step: 3,
    title: 'Review the Analysis',
    description: 'See ingredients explained in plain language with confidence levels and concerns highlighted.',
    icon: Brain,
  },
  {
    step: 4,
    title: 'Explore Alternatives',
    description: 'Check out healthier options based on your specific concerns and preferences.',
    icon: ArrowLeftRight,
  },
  {
    step: 5,
    title: 'Ask Questions',
    description: 'Use natural follow-up questions to dive deeper into any aspect of the analysis.',
    icon: MessageCircle,
  },
];

export default function About() {
  return (
    <Layout>
      <div className="p-8 max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-4 shadow-glow">
            <HelpCircle className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-3">About NutriAI</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your AI-powered health companion that bridges the gap between confusing food labels and informed health decisions.
          </p>
        </div>

        {/* Mission */}
        <div className="glass-card p-8 mb-12 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-2xl font-bold text-foreground mb-4 gradient-text">Our Mission</h2>
          <p className="text-muted-foreground leading-relaxed">
            We believe everyone deserves to understand what's in their food without needing a chemistry degree. 
            NutriAI translates complex ingredient lists into clear, actionable insights while being honest about 
            what science knows—and doesn't know—about each ingredient.
          </p>
        </div>

        {/* How to Use */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">How to Use NutriAI</h2>
          <div className="space-y-4">
            {howToSteps.map((item, index) => (
              <div 
                key={index}
                className="glass-card p-6 flex items-start gap-6 animate-slide-up"
                style={{ animationDelay: `${0.1 + index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center shrink-0">
                  <span className="text-2xl font-bold gradient-text">{item.step}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <item.icon className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                  </div>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
                {index < howToSteps.length - 1 && (
                  <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Confidence Legend */}
        <div className="glass-card p-8 mb-12 animate-slide-up">
          <h2 className="text-2xl font-bold text-foreground mb-6">Understanding Confidence Levels</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-mint/10 border border-mint/30">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle className="w-6 h-6 text-mint" />
                <h3 className="font-semibold text-foreground">High Confidence</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Well-researched with strong scientific consensus. Multiple high-quality studies support this conclusion.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-warning/10 border border-warning/30">
              <div className="flex items-center gap-3 mb-3">
                <AlertTriangle className="w-6 h-6 text-warning" />
                <h3 className="font-semibold text-foreground">Mixed Evidence</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Some conflicting studies exist. The scientific community has differing views on this topic.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-lavender/10 border border-lavender/30">
              <div className="flex items-center gap-3 mb-3">
                <QuestionMark className="w-6 h-6 text-lavender" />
                <h3 className="font-semibold text-foreground">Limited Data</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Not enough research available. This ingredient may be new or understudied.
              </p>
            </div>
          </div>
        </div>

        {/* All Features */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">All Features Explained</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="glass-card-hover p-6 animate-slide-up"
                style={{ animationDelay: `${0.1 + index * 0.05}s` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.details.map((detail, i) => (
                    <li key={i} className="text-xs text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Privacy Note */}
        <div className="glass-card p-8 animate-slide-up">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-6 h-6 text-mint" />
            <h2 className="text-xl font-semibold text-foreground">Your Privacy Matters</h2>
          </div>
          <p className="text-muted-foreground mb-4">
            We take your privacy seriously. All health data you share is encrypted, stored securely, 
            and never sold to third parties. You can delete your data at any time.
          </p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-mint" />
              End-to-end encryption for all data
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-mint" />
              Health reports processed locally when possible
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-mint" />
              No data sharing with advertisers
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-mint" />
              Full data export and deletion available
            </li>
          </ul>
        </div>
      </div>
    </Layout>
  );
}
