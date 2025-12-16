import { useState, useEffect } from 'react';
import { Heart, ShoppingBag, Star, Leaf, Flower, TreeDeciduous, Wind, Sparkles, ChevronLeft } from 'lucide-react';
import { products, Product } from '../data/products';
import { imageMap } from '../data/imageMap';
import { addToWishlist, removeFromWishlist, isInWishlist, addRecentlyViewed } from '../utils/storage';
import { ProductCard } from './ProductCard';

interface ProductDetailProps {
  productId: string;
  onBack: () => void;
  onAddToCart: (productId: string, size: '30ml' | '50ml' | '100ml') => void;
  onViewProduct: (productId: string) => void;
}

const noteIcons: Record<string, any> = {
  citrus: Sparkles,
  flower: Flower,
  'flower-2': Flower,
  leaf: Leaf,
  'tree-deciduous': TreeDeciduous,
  'tree-pine': TreeDeciduous,
  wind: Wind,
  sparkles: Sparkles,
  default: Sparkles
};

export function ProductDetail({ productId, onBack, onAddToCart, onViewProduct }: ProductDetailProps) {
  const product = products.find(p => p.id === productId);
  const [selectedSize, setSelectedSize] = useState<'30ml' | '50ml' | '100ml'>('50ml');
  const [inWishlist, setInWishlist] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product.id);
      setInWishlist(isInWishlist(product.id));
      window.scrollTo(0, 0);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <p className="mb-4">Product not found</p>
          <button onClick={onBack} className="px-6 py-3 bg-charcoal text-cream">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const toggleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
      setInWishlist(false);
    } else {
      addToWishlist(product.id);
      setInWishlist(true);
    }
  };

  const relatedProducts = products
    .filter(p => p.id !== product.id && (p.fragranceFamily === product.fragranceFamily || p.mood === product.mood))
    .slice(0, 3);

  const averageRating = product.reviews.length > 0
    ? product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length
    : 0;

  return (
    <div className="min-h-screen bg-cream">
      {/* Back button */}
      <div className="bg-beige/30 border-b border-charcoal/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 hover:text-rose soft-transition"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Shop
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Product Main Section */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Images */}
          <div>
            <div className="aspect-square bg-beige rounded-lg overflow-hidden mb-4 elegant-shadow">
              <img
                src={imageMap[product.image]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Badges */}
            <div className="flex gap-2">
              {product.bestseller && (
                <span className="bg-rose text-cream text-xs px-3 py-1 rounded-full">Bestseller</span>
              )}
              {product.trending && (
                <span className="bg-gold text-cream text-xs px-3 py-1 rounded-full">Trending</span>
              )}
              {product.limited && (
                <span className="bg-charcoal text-cream text-xs px-3 py-1 rounded-full">Limited Edition</span>
              )}
            </div>

            <div>
              <h1 className="text-4xl md:text-5xl mb-2">{product.name}</h1>
              <p className="text-xl text-charcoal/60">{product.tagline}</p>
            </div>

            {/* Rating */}
            {product.reviews.length > 0 && (
              <div className="flex items-center gap-3">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.round(averageRating) ? 'fill-gold text-gold' : 'text-charcoal/20'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-charcoal/60">
                  {averageRating.toFixed(1)} ({product.reviews.length} reviews)
                </span>
              </div>
            )}

            <p className="text-lg">{product.description}</p>

            {/* Size Selector */}
            <div>
              <h3 className="mb-3">Select Size</h3>
              <div className="flex gap-3">
                {(['30ml', '50ml', '100ml'] as const).map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-6 py-3 border-2 soft-transition ${
                      selectedSize === size
                        ? 'border-rose bg-rose/10'
                        : 'border-charcoal/20 hover:border-rose'
                    }`}
                  >
                    <div>{size}</div>
                    <div className="text-sm">${product.price[size]}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="text-3xl">${product.price[selectedSize]}</div>

            {/* Actions */}
            <div className="flex gap-4">
              <button
                onClick={() => onAddToCart(product.id, selectedSize)}
                className="flex-1 px-8 py-4 bg-charcoal text-cream hover:bg-charcoal/90 soft-transition flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-5 h-5" />
                Add to Cart
              </button>
              <button
                onClick={toggleWishlist}
                className="px-6 py-4 border-2 border-charcoal hover:bg-charcoal hover:text-cream soft-transition"
              >
                <Heart className={`w-5 h-5 ${inWishlist ? 'fill-rose text-rose' : ''}`} />
              </button>
            </div>

            {/* Longevity & Projection */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-charcoal/10">
              <div>
                <p className="text-sm text-charcoal/60 mb-2">Longevity</p>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className={`h-2 w-8 rounded-full ${
                        i < product.longevity ? 'bg-rose' : 'bg-charcoal/10'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm text-charcoal/60 mb-2">Projection</p>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className={`h-2 w-8 rounded-full ${
                        i < product.projection ? 'bg-rose' : 'bg-charcoal/10'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Fragrance Notes */}
        <div className="mb-16">
          <h2 className="text-3xl mb-8 text-center">Fragrance Notes</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Top Notes */}
            <div className="bg-blush/20 p-8 rounded-lg text-center">
              <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-rose" />
              </div>
              <h3 className="text-xl mb-4">Top Notes</h3>
              <div className="space-y-2">
                {product.notes.top.map(note => (
                  <p key={note.name} className="text-charcoal/70">{note.name}</p>
                ))}
              </div>
            </div>

            {/* Middle Notes */}
            <div className="bg-beige/40 p-8 rounded-lg text-center">
              <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mx-auto mb-4">
                <Flower className="w-8 h-8 text-rose" />
              </div>
              <h3 className="text-xl mb-4">Heart Notes</h3>
              <div className="space-y-2">
                {product.notes.middle.map(note => (
                  <p key={note.name} className="text-charcoal/70">{note.name}</p>
                ))}
              </div>
            </div>

            {/* Base Notes */}
            <div className="bg-sage/20 p-8 rounded-lg text-center">
              <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mx-auto mb-4">
                <TreeDeciduous className="w-8 h-8 text-rose" />
              </div>
              <h3 className="text-xl mb-4">Base Notes</h3>
              <div className="space-y-2">
                {product.notes.base.map(note => (
                  <p key={note.name} className="text-charcoal/70">{note.name}</p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Story */}
        <div className="mb-16 max-w-3xl mx-auto text-center">
          <h2 className="text-3xl mb-6">The Story</h2>
          <p className="text-lg text-charcoal/70 leading-relaxed">{product.story}</p>
        </div>

        {/* Reviews */}
        {product.reviews.length > 0 && (
          <div className="mb-16">
            <h2 className="text-3xl mb-8">Customer Reviews</h2>
            <div className="space-y-6">
              {product.reviews.map(review => (
                <div key={review.id} className="bg-beige/20 p-6 rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <p>{review.author}</p>
                        {review.verified && (
                          <span className="text-xs bg-sage text-cream px-2 py-1 rounded">
                            Verified Purchase
                          </span>
                        )}
                      </div>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating ? 'fill-gold text-gold' : 'text-charcoal/20'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-charcoal/60">{new Date(review.date).toLocaleDateString()}</p>
                  </div>
                  <p className="text-charcoal/70">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-3xl mb-8">You May Also Like</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {relatedProducts.map(relatedProduct => (
                <ProductCard
                  key={relatedProduct.id}
                  product={relatedProduct}
                  onViewProduct={onViewProduct}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
