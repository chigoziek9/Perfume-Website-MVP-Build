import { useState } from 'react';
import { Gift, ChevronRight, ChevronLeft } from 'lucide-react';
import { products, Product } from '../data/products';
import { ProductCard } from './ProductCard';

interface GiftFinderProps {
  onViewProduct: (productId: string) => void;
  onAddToCart: (productId: string, size: '30ml' | '50ml' | '100ml') => void;
}

interface GiftQuestion {
  id: string;
  question: string;
  options: { label: string; value: string }[];
}

const giftQuestions: GiftQuestion[] = [
  {
    id: 'recipient',
    question: 'Who is this gift for?',
    options: [
      { label: 'Partner/Spouse', value: 'partner' },
      { label: 'Mother', value: 'mother' },
      { label: 'Sister/Friend', value: 'friend' },
      { label: 'Colleague', value: 'colleague' }
    ]
  },
  {
    id: 'age',
    question: 'Age range?',
    options: [
      { label: '18-25', value: 'young' },
      { label: '26-40', value: 'mid' },
      { label: '41-60', value: 'mature' },
      { label: '60+', value: 'senior' }
    ]
  },
  {
    id: 'occasion',
    question: 'What\'s the occasion?',
    options: [
      { label: 'Birthday', value: 'birthday' },
      { label: 'Anniversary', value: 'anniversary' },
      { label: 'Holiday', value: 'holiday' },
      { label: 'Just Because', value: 'because' }
    ]
  },
  {
    id: 'personality',
    question: 'How would you describe their style?',
    options: [
      { label: 'Classic & Elegant', value: 'elegant' },
      { label: 'Bold & Adventurous', value: 'confident' },
      { label: 'Romantic & Soft', value: 'romantic' },
      { label: 'Modern & Minimalist', value: 'minimalist' }
    ]
  },
  {
    id: 'budget',
    question: 'Your budget?',
    options: [
      { label: 'Under $75', value: 'low' },
      { label: '$75-$125', value: 'mid' },
      { label: '$125-$175', value: 'high' },
      { label: '$175+', value: 'luxury' }
    ]
  }
];

export function GiftFinder({ onViewProduct, onAddToCart }: GiftFinderProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [giftOptions, setGiftOptions] = useState({
    giftWrap: false,
    giftMessage: ''
  });

  const handleAnswer = (questionId: string, value: string) => {
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);

    if (currentQuestion < giftQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateRecommendations(newAnswers);
    }
  };

  const calculateRecommendations = (finalAnswers: Record<string, string>) => {
    let filteredProducts = [...products];

    // Filter by personality
    if (finalAnswers.personality) {
      filteredProducts = filteredProducts.filter(p => p.personality === finalAnswers.personality);
    }

    // Filter by budget
    if (finalAnswers.budget) {
      filteredProducts = filteredProducts.filter(p => {
        const price = p.price['50ml'];
        if (finalAnswers.budget === 'low') return price < 75;
        if (finalAnswers.budget === 'mid') return price >= 75 && price < 125;
        if (finalAnswers.budget === 'high') return price >= 125 && price < 175;
        return price >= 175;
      });
    }

    setRecommendations(filteredProducts.slice(0, 3));
    setShowResults(true);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setRecommendations([]);
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blush via-cream to-beige py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-rose mb-4">
              <Gift className="w-6 h-6" />
              <p className="tracking-widest uppercase text-sm">Perfect Gift Matches</p>
            </div>
            <h2 className="text-4xl md:text-5xl mb-4">We Found the Perfect Gifts</h2>
            <p className="text-charcoal/70 max-w-2xl mx-auto">
              Based on your answers, these fragrances make excellent gifts.
            </p>
          </div>

          {/* Gift Options */}
          <div className="bg-cream p-6 rounded-lg elegant-shadow mb-8">
            <h3 className="text-xl mb-4">Make it Extra Special</h3>
            <div className="space-y-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={giftOptions.giftWrap}
                  onChange={(e) => setGiftOptions({ ...giftOptions, giftWrap: e.target.checked })}
                  className="w-5 h-5"
                />
                <span>Add luxury gift wrapping (+$10)</span>
              </label>
              <div>
                <label className="block mb-2">Add a personal message (optional)</label>
                <textarea
                  value={giftOptions.giftMessage}
                  onChange={(e) => setGiftOptions({ ...giftOptions, giftMessage: e.target.value })}
                  placeholder="Write your heartfelt message here..."
                  className="w-full px-4 py-3 border border-charcoal/20 rounded focus:outline-none focus:border-rose"
                  rows={3}
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {recommendations.map((product, index) => (
              <div key={product.id}>
                {index === 0 && (
                  <div className="bg-rose text-cream text-xs px-3 py-1 rounded-full inline-block mb-3">
                    Top Pick
                  </div>
                )}
                <ProductCard
                  product={product}
                  onViewProduct={onViewProduct}
                  onAddToCart={onAddToCart}
                />
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={resetQuiz}
              className="px-8 py-3 border border-charcoal hover:bg-charcoal hover:text-cream soft-transition"
            >
              Find Another Gift
            </button>
          </div>
        </div>
      </div>
    );
  }

  const question = giftQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / giftQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blush via-cream to-beige py-16 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-charcoal/60">Question {currentQuestion + 1} of {giftQuestions.length}</span>
            <span className="text-rose">{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-beige rounded-full overflow-hidden">
            <div
              className="h-full bg-rose soft-transition"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="bg-cream p-8 md:p-12 rounded-lg elegant-shadow">
          <div className="flex items-center gap-3 mb-6">
            <Gift className="w-8 h-8 text-rose" />
            <h1 className="text-2xl">Gift Finder</h1>
          </div>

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
