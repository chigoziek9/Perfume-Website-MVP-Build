import { useState } from 'react';
import { ChevronRight, ChevronLeft, Sparkles } from 'lucide-react';
import { products, Product } from '../data/products';
import { imageMap } from '../data/imageMap';

interface ScentQuizProps {
  onViewProduct: (productId: string) => void;
  onAddToCart: (productId: string, size: '30ml' | '50ml' | '100ml') => void;
}

interface QuizQuestion {
  id: string;
  question: string;
  options: { label: string; value: string; mood?: string; family?: string }[];
}

const quizQuestions: QuizQuestion[] = [
  {
    id: 'personality',
    question: 'How would you describe your personal style?',
    options: [
      { label: 'Elegant & Sophisticated', value: 'elegant' },
      { label: 'Bold & Confident', value: 'confident' },
      { label: 'Soft & Romantic', value: 'romantic' },
      { label: 'Clean & Minimalist', value: 'minimalist' }
    ]
  },
  {
    id: 'occasion',
    question: 'When will you wear this fragrance most?',
    options: [
      { label: 'Daily wear', value: 'daily', mood: 'fresh' },
      { label: 'Special evenings', value: 'evening', mood: 'evening' },
      { label: 'Romantic dates', value: 'romantic', mood: 'soft' },
      { label: 'Professional settings', value: 'work', mood: 'fresh' }
    ]
  },
  {
    id: 'notes',
    question: 'Which scent profile appeals to you?',
    options: [
      { label: 'Floral & Soft', value: 'floral', family: 'floral' },
      { label: 'Woody & Warm', value: 'woody', family: 'woody' },
      { label: 'Fresh & Citrus', value: 'citrus', family: 'citrus' },
      { label: 'Exotic & Oriental', value: 'oriental', family: 'oriental' }
    ]
  },
  {
    id: 'intensity',
    question: 'How strong do you want your fragrance?',
    options: [
      { label: 'Subtle & Light', value: 'light' },
      { label: 'Moderate', value: 'moderate' },
      { label: 'Strong & Long-lasting', value: 'strong' }
    ]
  },
  {
    id: 'mood',
    question: 'What feeling do you want to evoke?',
    options: [
      { label: 'Confidence & Power', value: 'bold', mood: 'bold' },
      { label: 'Calm & Serenity', value: 'calm', mood: 'warm' },
      { label: 'Romance & Softness', value: 'romantic', mood: 'soft' },
      { label: 'Energy & Freshness', value: 'energy', mood: 'fresh' }
    ]
  }
];

export function ScentQuiz({ onViewProduct, onAddToCart }: ScentQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);

  const handleAnswer = (questionId: string, value: string) => {
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResults(newAnswers);
    }
  };

  const calculateResults = (finalAnswers: Record<string, string>) => {
    const scores = products.map(product => {
      let score = 0;

      // Match personality
      if (product.personality === finalAnswers.personality) score += 3;

      // Match mood
      const moodAnswer = quizQuestions.find(q => q.id === 'occasion')?.options
        .find(o => o.value === finalAnswers.occasion)?.mood;
      if (product.mood === moodAnswer || product.mood === finalAnswers.mood) score += 2;

      // Match fragrance family
      const familyAnswer = quizQuestions.find(q => q.id === 'notes')?.options
        .find(o => o.value === finalAnswers.notes)?.family;
      if (product.fragranceFamily === familyAnswer) score += 3;

      // Match intensity
      if (finalAnswers.intensity === 'light' && product.projection <= 2) score += 2;
      if (finalAnswers.intensity === 'moderate' && product.projection === 3) score += 2;
      if (finalAnswers.intensity === 'strong' && product.projection >= 4) score += 2;

      return { product, score };
    });

    scores.sort((a, b) => b.score - a.score);
    setRecommendedProducts(scores.slice(0, 3).map(s => s.product));
    setShowResults(true);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setRecommendedProducts([]);
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blush via-cream to-beige py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-rose mb-4">
              <Sparkles className="w-6 h-6" />
              <p className="tracking-widest uppercase text-sm">Your Perfect Match</p>
            </div>
            <h2 className="text-4xl md:text-5xl mb-4">We Found Your Scents</h2>
            <p className="text-charcoal/70 max-w-2xl mx-auto">
              Based on your preferences, these fragrances are perfectly curated for you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {recommendedProducts.map((product, index) => (
              <div key={product.id} className="bg-cream p-6 rounded-lg elegant-shadow">
                {index === 0 && (
                  <div className="bg-rose text-cream text-xs px-3 py-1 rounded-full inline-block mb-4">
                    Best Match
                  </div>
                )}
                <img
                  src={imageMap[product.image]}
                  alt={product.name}
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
                <h3 className="text-2xl mb-2">{product.name}</h3>
                <p className="text-sm text-charcoal/60 mb-4">{product.tagline}</p>
                <p className="text-charcoal/70 text-sm mb-6 line-clamp-3">{product.description}</p>
                
                <div className="flex gap-2 mb-4">
                  <button
                    onClick={() => onViewProduct(product.id)}
                    className="flex-1 px-4 py-3 border border-charcoal hover:bg-charcoal hover:text-cream soft-transition text-sm"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => onAddToCart(product.id, '50ml')}
                    className="flex-1 px-4 py-3 bg-charcoal text-cream hover:bg-charcoal/90 soft-transition text-sm"
                  >
                    Add to Cart
                  </button>
                </div>
                
                <button className="w-full text-sm text-rose hover:underline">
                  Try Sample ($15)
                </button>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={resetQuiz}
              className="px-8 py-3 border border-charcoal hover:bg-charcoal hover:text-cream soft-transition"
            >
              Retake Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  const question = quizQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blush via-cream to-beige py-16 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-charcoal/60">Question {currentQuestion + 1} of {quizQuestions.length}</span>
            <span className="text-rose">{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-beige rounded-full overflow-hidden">
            <div
              className="h-full bg-rose soft-transition"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div className="bg-cream p-8 md:p-12 rounded-lg elegant-shadow">
          <h2 className="text-3xl md:text-4xl mb-8">{question.question}</h2>

          <div className="space-y-4">
            {question.options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleAnswer(question.id, option.value)}
                className="w-full p-5 border-2 border-charcoal/10 hover:border-rose hover:bg-blush/30 soft-transition text-left rounded-lg group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg">{option.label}</span>
                  <ChevronRight className="w-5 h-5 text-charcoal/30 group-hover:text-rose soft-transition" />
                </div>
              </button>
            ))}
          </div>

          {/* Back button */}
          {currentQuestion > 0 && (
            <button
              onClick={() => setCurrentQuestion(currentQuestion - 1)}
              className="mt-8 flex items-center gap-2 text-charcoal/60 hover:text-charcoal soft-transition"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous Question
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
