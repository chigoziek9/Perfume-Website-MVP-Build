import { useState } from 'react';
import { Package, Check, X } from 'lucide-react';
import { products } from '../data/products';
import { imageMap } from '../data/imageMap';

interface SampleKitBuilderProps {
  onBack: () => void;
}

export function SampleKitBuilder({ onBack }: SampleKitBuilderProps) {
  const [selectedSamples, setSelectedSamples] = useState<string[]>([]);
  const maxSamples = 5;

  const toggleSample = (productId: string) => {
    if (selectedSamples.includes(productId)) {
      setSelectedSamples(selectedSamples.filter(id => id !== productId));
    } else if (selectedSamples.length < maxSamples) {
      setSelectedSamples([...selectedSamples, productId]);
    }
  };

  const total = 25;
  const discount = 15;

  return (
    <div className="min-h-screen bg-cream py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-rose mb-4">
            <Package className="w-6 h-6" />
            <p className="tracking-widest uppercase text-sm">Sample Discovery Kit</p>
          </div>
          <h1 className="text-4xl md:text-5xl mb-4">Build Your Sample Kit</h1>
          <p className="text-charcoal/70 max-w-2xl mx-auto">
            Choose 5 mini samples (2ml each) to discover your perfect scent. Get $15 off any full-size bottle!
          </p>
        </div>

        {/* Selection Counter */}
        <div className="bg-gradient-to-r from-blush to-beige p-6 rounded-lg elegant-shadow mb-8 text-center">
          <div className="flex items-center justify-center gap-4 mb-2">
            <span className="text-2xl">{selectedSamples.length} / {maxSamples}</span>
            <span className="text-charcoal/60">samples selected</span>
          </div>
          {selectedSamples.length === maxSamples && (
            <p className="text-rose text-sm">✓ Your kit is complete!</p>
          )}
        </div>

        {/* Product Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12">
          {products.map(product => {
            const isSelected = selectedSamples.includes(product.id);
            const canSelect = selectedSamples.length < maxSamples;

            return (
              <button
                key={product.id}
                onClick={() => toggleSample(product.id)}
                disabled={!isSelected && !canSelect}
                className={`relative p-4 rounded-lg border-2 soft-transition text-left ${
                  isSelected
                    ? 'border-rose bg-rose/10'
                    : canSelect
                    ? 'border-charcoal/10 hover:border-rose'
                    : 'border-charcoal/10 opacity-50 cursor-not-allowed'
                }`}
              >
                {/* Selected Badge */}
                {isSelected && (
                  <div className="absolute top-4 right-4 w-8 h-8 bg-rose text-cream rounded-full flex items-center justify-center">
                    <Check className="w-5 h-5" />
                  </div>
                )}

                <img
                  src={imageMap[product.image]}
                  alt={product.name}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-lg mb-1">{product.name}</h3>
                <p className="text-sm text-charcoal/60 mb-2">{product.tagline}</p>
                <div className="text-xs text-charcoal/50">
                  {product.notes.top.map(n => n.name).join(', ')}
                </div>
              </button>
            );
          })}
        </div>

        {/* Checkout Section */}
        {selectedSamples.length === maxSamples && (
          <div className="bg-gradient-to-br from-beige to-blush/30 p-8 rounded-lg elegant-shadow">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-2xl mb-6">Your Sample Kit</h2>
              
              <div className="space-y-3 mb-6">
                {selectedSamples.map(id => {
                  const product = products.find(p => p.id === id);
                  if (!product) return null;

                  return (
                    <div key={id} className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-3">
                        <img
                          src={imageMap[product.image]}
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded"
                        />
                        <span>{product.name}</span>
                      </div>
                      <button
                        onClick={() => toggleSample(id)}
                        className="text-rose hover:text-rose/70"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-charcoal/10 pt-6 space-y-3">
                <div className="flex justify-between">
                  <span>Sample Kit (5 × 2ml)</span>
                  <span>${total}</span>
                </div>
                <div className="flex justify-between text-rose">
                  <span>Discount on full-size bottle</span>
                  <span>-${discount}</span>
                </div>
                <div className="flex justify-between text-xl pt-3 border-t border-charcoal/10">
                  <span>Total</span>
                  <span>${total}</span>
                </div>
              </div>

              <div className="bg-cream/60 p-4 rounded mt-6 mb-6">
                <p className="text-sm">
                  ✨ <strong>Exclusive Offer:</strong> Use code <strong className="text-rose">SAMPLE15</strong> to get $15 off any full-size bottle after trying your samples!
                </p>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={onBack}
                  className="flex-1 px-8 py-4 border border-charcoal hover:bg-charcoal hover:text-cream soft-transition"
                >
                  Continue Shopping
                </button>
                <button className="flex-1 px-8 py-4 bg-charcoal text-cream hover:bg-charcoal/90 soft-transition">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        )}

        {selectedSamples.length === 0 && (
          <div className="text-center">
            <button
              onClick={onBack}
              className="px-8 py-3 border border-charcoal hover:bg-charcoal hover:text-cream soft-transition"
            >
              Back to Shop
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
