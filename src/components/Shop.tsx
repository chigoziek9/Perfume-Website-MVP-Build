import { useState } from 'react';
import { Filter, X } from 'lucide-react';
import { products, Product } from '../data/products';
import { ProductCard } from './ProductCard';

interface ShopProps {
  onViewProduct: (productId: string) => void;
  onAddToCart: (productId: string, size: '30ml' | '50ml' | '100ml') => void;
}

export function Shop({ onViewProduct, onAddToCart }: ShopProps) {
  const [selectedFamily, setSelectedFamily] = useState<string>('all');
  const [selectedMood, setSelectedMood] = useState<string>('all');
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = products.filter(product => {
    if (selectedFamily !== 'all' && product.fragranceFamily !== selectedFamily) return false;
    if (selectedMood !== 'all' && product.mood !== selectedMood) return false;
    return true;
  });

  const clearFilters = () => {
    setSelectedFamily('all');
    setSelectedMood('all');
    setSelectedSize('all');
  };

  const hasActiveFilters = selectedFamily !== 'all' || selectedMood !== 'all' || selectedSize !== 'all';

  return (
    <div className="min-h-screen bg-cream py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl mb-4">Explore Our Collection</h2>
          <p className="text-charcoal/70 max-w-2xl mx-auto">
            Handcrafted fragrances for every mood, every moment, every woman.
          </p>
        </div>

        {/* Filter toggle for mobile */}
        <div className="mb-8 lg:hidden">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 border border-charcoal hover:bg-charcoal hover:text-cream soft-transition"
          >
            <Filter className="w-4 h-4" />
            Filters
            {hasActiveFilters && <span className="bg-rose text-cream text-xs px-2 py-1 rounded-full">Active</span>}
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:w-64 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-beige/30 p-6 rounded-lg sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl">Filters</h3>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-rose hover:underline"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* Fragrance Family */}
              <div className="mb-6">
                <h4 className="mb-3 text-sm uppercase tracking-wide text-charcoal/60">Fragrance Family</h4>
                <div className="space-y-2">
                  {['all', 'floral', 'oriental', 'woody', 'fresh', 'citrus'].map(family => (
                    <label key={family} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="radio"
                        name="family"
                        checked={selectedFamily === family}
                        onChange={() => setSelectedFamily(family)}
                        className="w-4 h-4 text-rose"
                      />
                      <span className="capitalize group-hover:text-rose soft-transition">
                        {family}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Mood */}
              <div className="mb-6">
                <h4 className="mb-3 text-sm uppercase tracking-wide text-charcoal/60">Mood</h4>
                <div className="space-y-2">
                  {['all', 'soft', 'bold', 'fresh', 'warm', 'evening'].map(mood => (
                    <label key={mood} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="radio"
                        name="mood"
                        checked={selectedMood === mood}
                        onChange={() => setSelectedMood(mood)}
                        className="w-4 h-4 text-rose"
                      />
                      <span className="capitalize group-hover:text-rose soft-transition">
                        {mood}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Bottle Size */}
              <div className="mb-6">
                <h4 className="mb-3 text-sm uppercase tracking-wide text-charcoal/60">Bottle Size</h4>
                <div className="space-y-2">
                  {['all', '30ml', '50ml', '100ml'].map(size => (
                    <label key={size} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="radio"
                        name="size"
                        checked={selectedSize === size}
                        onChange={() => setSelectedSize(size)}
                        className="w-4 h-4 text-rose"
                      />
                      <span className="capitalize group-hover:text-rose soft-transition">
                        {size}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-charcoal/60">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
              </p>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onViewProduct={onViewProduct}
                    onAddToCart={onAddToCart}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-charcoal/60 mb-4">No products match your filters.</p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-3 border border-charcoal hover:bg-charcoal hover:text-cream soft-transition"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
