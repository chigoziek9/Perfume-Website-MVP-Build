import { Link } from 'react-router-dom';
import { Layers, Sparkles } from 'lucide-react';
import { products } from '../data/products';

const layeringCombinations = [
  {
    name: 'Romantic Evening',
    products: ['velvet-rose', 'vanilla-orchid'],
    description: 'Layer Velvet Rose with Vanilla Orchid for a sensual, romantic evening scent',
    result: 'A rich floral-gourmand blend that\'s both elegant and seductive'
  },
  {
    name: 'Fresh Sophistication',
    products: ['citrus-breeze', 'ocean-mist'],
    description: 'Combine Citrus Breeze with Ocean Mist for an ultra-fresh daytime scent',
    result: 'Crisp, clean, and effortlessly sophisticated'
  },
  {
    name: 'Bold Elegance',
    products: ['midnight-oud', 'golden-amber'],
    description: 'Mix Midnight Oud with Golden Amber for maximum impact',
    result: 'A powerful, luxurious scent that commands attention'
  },
  {
    name: 'Soft Luxury',
    products: ['peony-dream', 'velvet-rose'],
    description: 'Layer Peony Dream with Velvet Rose for delicate femininity',
    result: 'Soft, powdery florals with depth and warmth'
  }
];

export function LayeringGuide() {
  return (
    <div className="min-h-screen py-20 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#8B7355] text-white rounded-full mb-6">
            <Layers className="w-8 h-8" />
          </div>
          <h1 className="text-5xl text-[#8B7355] mb-4">Fragrance Layering Guide</h1>
          <p className="text-xl text-[#6B5D52] max-w-3xl mx-auto">
            Create your own unique signature scent by combining fragrances. 
            Layering allows you to personalize and intensify your fragrance experience.
          </p>
        </div>

        {/* How to Layer */}
        <div className="bg-white p-12 mb-16">
          <h2 className="text-3xl text-[#8B7355] mb-8 text-center">How to Layer Fragrances</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-[#D4A59A] text-white rounded-full flex items-center justify-center mx-auto mb-4">
                1
              </div>
              <h3 className="text-lg text-[#8B7355] mb-2">Start with Heavier Scents</h3>
              <p className="text-[#6B5D52]">
                Apply the stronger, base fragrance first. Rich, warm scents work well as a foundation.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#8B7355] text-white rounded-full flex items-center justify-center mx-auto mb-4">
                2
              </div>
              <h3 className="text-lg text-[#8B7355] mb-2">Layer Lighter Scents</h3>
              <p className="text-[#6B5D52]">
                Add lighter, fresher fragrances on top. Citrus and florals blend beautifully.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#A8C5B0] text-white rounded-full flex items-center justify-center mx-auto mb-4">
                3
              </div>
              <h3 className="text-lg text-[#8B7355] mb-2">Apply to Pulse Points</h3>
              <p className="text-[#6B5D52]">
                Wrists, neck, and behind ears. Let each layer dry before adding the next.
              </p>
            </div>
          </div>
        </div>

        {/* Curated Combinations */}
        <div className="mb-16">
          <h2 className="text-3xl text-[#8B7355] mb-8 text-center">Curated Layering Combinations</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {layeringCombinations.map((combo) => {
              const comboProducts = combo.products.map(id => 
                products.find(p => p.id === id)!
              );

              return (
                <div key={combo.name} className="bg-white p-8">
                  <h3 className="text-2xl text-[#8B7355] mb-4">{combo.name}</h3>
                  
                  {/* Products */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {comboProducts.map((product, index) => (
                      <div key={product.id}>
                        <div className="aspect-[3/4] bg-[#F5F0EB] mb-2">
                          <img
                            src="https://images.unsplash.com/photo-1760113559708-84e7a148ec68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlJTIwZWxlZ2FudHxlbnwxfHx8fDE3NjUzODIyNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <p className="text-sm text-[#8B7355]">{product.name}</p>
                        <p className="text-xs text-[#A89080]">
                          {index === 0 ? 'Base Layer' : 'Top Layer'}
                        </p>
                      </div>
                    ))}
                  </div>

                  <p className="text-[#6B5D52] mb-3">{combo.description}</p>
                  <div className="bg-[#F5F0EB] p-4 mb-6">
                    <p className="text-sm text-[#6B5D52]">
                      <span className="text-[#8B7355]">Result:</span> {combo.result}
                    </p>
                  </div>

                  <div className="flex gap-3">
                    {comboProducts.map(product => (
                      <Link
                        key={product.id}
                        to={`/product/${product.id}`}
                        className="flex-1 border-2 border-[#8B7355] text-[#8B7355] py-2 text-center text-sm hover:bg-[#8B7355] hover:text-white transition-colors"
                      >
                        View {product.name}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tips */}
        <div className="bg-gradient-to-r from-[#8B7355] to-[#6B5D52] text-white p-12">
          <h2 className="text-3xl mb-8 text-center">Pro Layering Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="flex gap-4">
              <Sparkles className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h4 className="mb-2">Similar Families Work Best</h4>
                <p className="text-white/90 text-sm">
                  Florals layer well with florals, orientals with orientals
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Sparkles className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h4 className="mb-2">Contrast Creates Interest</h4>
                <p className="text-white/90 text-sm">
                  Try pairing fresh citrus with warm vanilla for complexity
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Sparkles className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h4 className="mb-2">Less is More</h4>
                <p className="text-white/90 text-sm">
                  Start with 2 fragrances before experimenting with more
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Sparkles className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h4 className="mb-2">Sample First</h4>
                <p className="text-white/90 text-sm">
                  Test combinations with samples before committing
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <h3 className="text-2xl text-[#8B7355] mb-6">Ready to Create Your Signature?</h3>
          <Link
            to="/samples"
            className="inline-block bg-[#8B7355] text-white px-8 py-4 hover:bg-[#6B5D52] transition-colors"
          >
            Build Sample Kit
          </Link>
        </div>
      </div>
    </div>
  );
}
