import { Heart, Sparkles, Wind, Flame, Moon } from 'lucide-react';

interface MoodExplorerProps {
  onNavigate: (page: string) => void;
}

const moods = [
  {
    id: 'soft',
    name: 'Soft & Romantic',
    description: 'Delicate florals and gentle musks',
    icon: Heart,
    gradient: 'from-blush to-rose/30'
  },
  {
    id: 'bold',
    name: 'Bold & Confident',
    description: 'Rich oud and exotic spices',
    icon: Flame,
    gradient: 'from-charcoal/20 to-rose/40'
  },
  {
    id: 'fresh',
    name: 'Fresh & Clean',
    description: 'Citrus and green tea notes',
    icon: Wind,
    gradient: 'from-sage/20 to-beige'
  },
  {
    id: 'warm',
    name: 'Warm & Seductive',
    description: 'Sandalwood and vanilla embrace',
    icon: Sparkles,
    gradient: 'from-gold/20 to-beige'
  },
  {
    id: 'evening',
    name: 'Luxury Evening',
    description: 'Opulent and unforgettable',
    icon: Moon,
    gradient: 'from-charcoal/30 to-blush/30'
  }
];

export function MoodExplorer({ onNavigate }: MoodExplorerProps) {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-beige via-cream to-blush">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl mb-4">Find Your Mood </h2>
          <p className="text-charcoal/70 max-w-2xl mx-auto">
            Every mood has its perfect scent. Discover fragrances that match your feeling.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {moods.map(mood => {
            const Icon = mood.icon;
            return (
              <button
                key={mood.id}
                onClick={() => onNavigate('shop')}
                className={`bg-gradient-to-br ${mood.gradient} p-6 rounded-lg text-center hover:scale-105 soft-transition elegant-shadow group`}
              >
                <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-rose group-hover:text-cream soft-transition">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl mb-2">{mood.name}</h3>
                <p className="text-sm text-charcoal/60">{mood.description}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
