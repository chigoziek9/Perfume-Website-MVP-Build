import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Heart, SlidersHorizontal } from 'lucide-react';
import { products } from '../data/products';
import { useWishlist } from '../hooks/useWishlist';

export function ProductCatalog() {
  const [searchParams] = useSearchParams();
  const [selectedFamily, setSelectedFamily] = useState<string>('all');
  const [selectedMood, setSelectedMood] = useState<string>('all');
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);
  const { isInWishlist, toggleItem } = useWishlist();

  useEffect(() => {
    const moodParam = searchParams.get('filter');
    if (moodParam) {
      setSelectedMood(moodParam);
    }
  }, [searchParams]);

  const families = ['all', ...Array.from(new Set(products.map(p => p.fragranceFamily)))];
  const moods = ['all', ...Array.from(new Set(products.flatMap(p => p.mood)))];
  const sizes = ['all', 30, 50, 100];

  const filteredProducts = products.filter(product => {
    if (selectedFamily !== 'all' && product.fragranceFamily !== selectedFamily) return false;
    if (selectedMood !== 'all' && !product.mood.includes(selectedMood)) return false;
    if (selectedSize !== 'all' && !product.sizes.includes(Number(selectedSize))) return false;
    return true;
  });

  return (
    <div className="min-h-screen py-20 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl text-[#8B7355] mb-4">Our Fragrances</h1>
          <p className="text-[#6B5D52]">Discover your signature scent</p>
        </div>

        {/* Filter Toggle (Mobile) */}
        <div className="md:hidden mb-6">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-[#8B7355] border-2 border-[#8B7355] px-4 py-2 w-full justify-center"
          >
            <SlidersHorizontal className="w-5 h-5" />
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className={`md:w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden md:block'}`}>
            <div className="bg-white p-6 sticky top-24">
              <h3 className="text-lg text-[#8B7355] mb-4">Filters</h3>

              {/* Fragrance Family */}
              <div className="mb-6">
                <h4 className="text-sm text-[#6B5D52] mb-3">Fragrance Family</h4>
                <div className="space-y-2">
                  {families.map(family => (
                    <label key={family} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="family"
                        value={family}
                        checked={selectedFamily === family}
                        onChange={(e) => setSelectedFamily(e.target.value)}
                        className="text-[#8B7355]"
                      />
                      <span className="text-[#6B5D52] capitalize">{family}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Mood */}
              <div className="mb-6">
                <h4 className="text-sm text-[#6B5D52] mb-3">Mood</h4>
                <div className="space-y-2">
                  {moods.map(mood => (
                    <label key={mood} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="mood"
                        value={mood}
                        checked={selectedMood === mood}
                        onChange={(e) => setSelectedMood(e.target.value)}
                        className="text-[#8B7355]"
                      />
                      <span className="text-[#6B5D52] capitalize">{mood}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div className="mb-6">
                <h4 className="text-sm text-[#6B5D52] mb-3">Bottle Size</h4>
                <div className="space-y-2">
                  {sizes.map(size => (
                    <label key={size} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="size"
                        value={size}
                        checked={selectedSize === size}
                        onChange={(e) => setSelectedSize(e.target.value)}
                        className="text-[#8B7355]"
                      />
                      <span className="text-[#6B5D52]">
                        {size === 'all' ? 'All Sizes' : `${size}ml`}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Reset */}
              <button
                onClick={() => {
                  setSelectedFamily('all');
                  setSelectedMood('all');
                  setSelectedSize('all');
                }}
                className="text-sm text-[#8B7355] hover:underline"
              >
                Reset Filters
              </button>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="mb-6 flex justify-between items-center">
              <p className="text-[#6B5D52]">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'fragrance' : 'fragrances'}
              </p>
              <Link
                to="/compare"
                className="text-[#8B7355] hover:underline text-sm"
              >
                Compare Scents →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div key={product.id} className="group relative bg-white">
                  {/* Wishlist Button */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      toggleItem({
                        productId: product.id,
                        name: product.name,
                        price: product.price,
                        image: '',
                        tagline: product.tagline
                      });
                    }}
                    className="absolute top-4 right-4 z-10 bg-white/90 p-2 hover:bg-white transition-colors"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        isInWishlist(product.id)
                          ? 'fill-[#D4A59A] text-[#D4A59A]'
                          : 'text-[#6B5D52]'
                      }`}
                    />
                  </button>

                  {/* Badges */}
                  {product.bestseller && (
                    <div className="absolute top-4 left-4 bg-[#8B7355] text-white px-3 py-1 text-sm z-10">
                      Bestseller
                    </div>
                  )}
                  {product.trending && !product.bestseller && (
                    <div className="absolute top-4 left-4 bg-[#D4A59A] text-white px-3 py-1 text-sm z-10">
                      Trending
                    </div>
                  )}

                  <Link to={`/product/${product.id}`}>
                    <div className="aspect-[3/4] bg-[#F5F0EB] overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1760113559708-84e7a148ec68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlJTIwZWxlZ2FudHxlbnwxfHx8fDE3NjUzODIyNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    
                    <div className="p-4">
                      <h3 className="text-lg text-[#8B7355] mb-1">{product.name}</h3>
                      <p className="text-sm text-[#A89080] mb-2">{product.tagline}</p>
                      
                      {/* Notes Preview */}
                      <div className="flex flex-wrap gap-1 mb-3">
                        {product.notes.top.slice(0, 3).map(note => (
                          <span key={note} className="text-xs bg-[#F5F0EB] text-[#6B5D52] px-2 py-1">
                            {note}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between">
                        <p className="text-lg text-[#6B5D52]">${product.price}</p>
                        <span className="text-sm text-[#A89080]">
                          {product.sizes[0]}ml
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-[#6B5D52] mb-4">No fragrances match your filters</p>
                <button
                  onClick={() => {
                    setSelectedFamily('all');
                    setSelectedMood('all');
                    setSelectedSize('all');
                  }}
                  className="text-[#8B7355] hover:underline"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
