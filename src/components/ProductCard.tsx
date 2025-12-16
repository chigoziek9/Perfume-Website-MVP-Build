import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../data/products';
import { imageMap } from '../data/imageMap';
import { addToWishlist, removeFromWishlist, isInWishlist } from '../utils/storage';
import { useState, useEffect } from 'react';

interface ProductCardProps {
  product: Product;
  onViewProduct: (productId: string) => void;
  onAddToCart: (productId: string, size: '30ml' | '50ml' | '100ml') => void;
}

export function ProductCard({ product, onViewProduct, onAddToCart }: ProductCardProps) {
  const [inWishlist, setInWishlist] = useState(false);

  useEffect(() => {
    setInWishlist(isInWishlist(product.id));
    
    const handleWishlistUpdate = () => {
      setInWishlist(isInWishlist(product.id));
    };
    
    window.addEventListener('wishlist-updated', handleWishlistUpdate);
    return () => window.removeEventListener('wishlist-updated', handleWishlistUpdate);
  }, [product.id]);

  const toggleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  const averageRating = product.reviews.length > 0
    ? product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length
    : 0;

  return (
    <div className="group bg-cream rounded-lg overflow-hidden elegant-shadow hover:shadow-2xl soft-transition">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-beige">
        <img
          src={imageMap[product.image]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 soft-transition cursor-pointer"
          onClick={() => onViewProduct(product.id)}
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.bestseller && (
            <span className="bg-rose text-cream text-xs px-3 py-1 rounded-full">
              Bestseller
            </span>
          )}
          {product.trending && (
            <span className="bg-gold text-cream text-xs px-3 py-1 rounded-full">
              Trending
            </span>
          )}
          {product.limited && (
            <span className="bg-charcoal text-cream text-xs px-3 py-1 rounded-full">
              Limited Edition
            </span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          onClick={toggleWishlist}
          className="absolute top-4 right-4 w-10 h-10 bg-cream/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-cream soft-transition"
        >
          <Heart
            className={`w-5 h-5 ${inWishlist ? 'fill-rose text-rose' : 'text-charcoal'}`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-2">
          <h3 
            className="text-xl mb-1 cursor-pointer hover:text-rose soft-transition"
            onClick={() => onViewProduct(product.id)}
          >
            {product.name}
          </h3>
          <p className="text-sm text-charcoal/60">{product.tagline}</p>
        </div>

        {/* Rating */}
        {product.reviews.length > 0 && (
          <div className="flex items-center gap-2 mb-3">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.round(averageRating)
                      ? 'fill-gold text-gold'
                      : 'text-charcoal/20'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-charcoal/60">({product.reviews.length})</span>
          </div>
        )}

        {/* Notes preview */}
        <div className="mb-4">
          <p className="text-xs text-charcoal/50 mb-1">Top Notes</p>
          <p className="text-sm">
            {product.notes.top.map(n => n.name).join(', ')}
          </p>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-2xl">${product.price['50ml']}</span>
          <span className="text-sm text-charcoal/60">50ml</span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={() => onViewProduct(product.id)}
            className="flex-1 px-4 py-3 border border-charcoal hover:bg-charcoal hover:text-cream soft-transition"
          >
            View Details
          </button>
          <button
            onClick={() => onAddToCart(product.id, '50ml')}
            className="px-4 py-3 bg-charcoal text-cream hover:bg-charcoal/90 soft-transition"
          >
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
