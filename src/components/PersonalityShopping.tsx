import { Link } from 'react-router-dom';
import { Crown, Flower, Moon, Heart, Minimize2 } from 'lucide-react';

const personalities = [
  {
    name: 'The Elegant Woman',
    icon: Crown,
    description: 'Sophisticated, timeless, and always poised. You appreciate classics with a modern twist.',
    traits: ['Refined', 'Confident', 'Graceful'],
    scents: ['velvet-rose', 'midnight-oud', 'jasmine-noir', 'golden-amber'],
    color: '#8B7355'
  },
  {
    name: 'The Romantic',
    icon: Heart,
    description: 'Soft, feminine, and dreamy. You love delicate florals and warm, comforting scents.',
    traits: ['Gentle', 'Nurturing', 'Sentimental'],
    scents: ['velvet-rose', 'vanilla-orchid', 'peony-dream'],
    color: '#D4A59A'
  },
  {
    name: 'The Night Goddess',
    icon: Moon,
    description: 'Mysterious, bold, and captivating. You own the room when you enter.',
    traits: ['Daring', 'Sensual', 'Magnetic'],
    scents: ['midnight-oud', 'jasmine-noir', 'vanilla-orchid', 'golden-amber'],
    color: '#6B5D52'
  },
  {
    name: 'The Minimalist',
    icon: Minimize2,
    description: 'Clean, fresh, and effortlessly chic. You prefer understated elegance.',
    traits: ['Simple', 'Modern', 'Fresh'],
    scents: ['citrus-breeze', 'ocean-mist', 'peony-dream'],
    color: '#A8C5B0'
  }
];

export function PersonalityShopping() {
  return (
    <div className="min-h-screen py-20 bg-gradient-to-b from-[#FAF8F5] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl text-[#8B7355] mb-4">Shop by Personality</h1>
          <p className="text-xl text-[#6B5D52] max-w-3xl mx-auto">
            Your fragrance should reflect who you are. Discover scents curated for your unique personality.
          </p>
        </div>

        {/* Personality Types */}
        <div className="space-y-16">
          {personalities.map((personality) => {
            const Icon = personality.icon;
            
            return (
              <div 
                key={personality.name}
                className="bg-white p-12 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                  {/* Left: Description */}
                  <div>
                    <div 
                      className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                      style={{ backgroundColor: personality.color }}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-3xl text-[#8B7355] mb-4">
                      {personality.name}
                    </h2>
                    <p className="text-[#6B5D52] mb-6">
                      {personality.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {personality.traits.map(trait => (
                        <span 
                          key={trait} 
                          className="px-4 py-2 text-sm text-white"
                          style={{ backgroundColor: personality.color }}
                        >
                          {trait}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right: Recommended Products */}
                  <div className="lg:col-span-2">
                    <h3 className="text-xl text-[#8B7355] mb-6">
                      Recommended Fragrances
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                      {personality.scents.map(scentId => {
                        const product = require('../data/products').products.find(
                          (p: any) => p.id === scentId
                        );
                        if (!product) return null;

                        return (
                          <Link
                            key={product.id}
                            to={`/product/${product.id}`}
                            className="group"
                          >
                            <div className="aspect-[3/4] bg-[#F5F0EB] mb-3 overflow-hidden">
                              <img
                                src="https://images.unsplash.com/photo-1760113559708-84e7a148ec68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlJTIwZWxlZ2FudHxlbnwxfHx8fDE3NjUzODIyNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                                alt={product.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                            <h4 className="text-[#8B7355] mb-1">
                              {product.name}
                            </h4>
                            <p className="text-sm text-[#A89080] mb-2">
                              {product.tagline}
                            </p>
                            <p className="text-[#6B5D52]">${product.price}</p>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 bg-[#F5F0EB] p-12">
          <h3 className="text-2xl text-[#8B7355] mb-4">
            Can't Decide Which Personality Fits You?
          </h3>
          <p className="text-[#6B5D52] mb-6">
            Take our personalized quiz to discover your fragrance personality
          </p>
          <Link
            to="/quiz"
            className="inline-block bg-[#8B7355] text-white px-8 py-4 hover:bg-[#6B5D52] transition-colors"
          >
            Take the Quiz
          </Link>
        </div>
      </div>
    </div>
  );
}
