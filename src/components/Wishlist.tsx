import { useState, useEffect } from 'react';
import { X, Heart } from 'lucide-react';
import { getWishlist, WishlistItem } from '../utils/storage';
import { products } from '../data/products';
import { ProductCard } from './ProductCard';

interface WishlistProps {
  isOpen: boolean;
  onClose: () => void;
  onViewProduct: (productId: string) => void;
  onAddToCart: (productId: string, size: '30ml' | '50ml' | '100ml') => void;
}

export function Wishlist({ isOpen, onClose, onViewProduct, onAddToCart }: WishlistProps) {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);

  useEffect(() => {
    if (isOpen) {
      setWishlist(getWishlist());
    }

    const handleWishlistUpdate = () => {
      setWishlist(getWishlist());
    };

    window.addEventListener('wishlist-updated', handleWishlistUpdate);
    return () => window.removeEventListener('wishlist-updated', handleWishlistUpdate);
  }, [isOpen]);

  const wishlistProducts = products.filter(p => wishlist.some(w => w.productId === p.id));

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-charcoal/50 backdrop-blur-sm" onClick={onClose} />

      {/* Slide-out panel */}
      <div className="absolute right-0 top-0 h-full w-full max-w-2xl bg-cream elegant-shadow flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-charcoal/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6" />
            <h2 className="text-2xl">Your Wishlist</h2>
          </div>
          <button onClick={onClose} className="hover:text-rose soft-transition">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Wishlist Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {wishlistProducts.length === 0 ? (
            <div className="text-center py-12">
              <Heart className="w-16 h-16 mx-auto mb-4 text-charcoal/20" />
              <p className="text-charcoal/60 mb-4">Your wishlist is empty</p>
              <button
                onClick={onClose}
                className="px-6 py-3 bg-charcoal text-cream hover:bg-charcoal/90 soft-transition"
              >
                Discover Scents
              </button>
            </div>
          ) : (
            <div className="grid gap-6">
              {wishlistProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewProduct={(id) => {
                    onViewProduct(id);
                    onClose();
                  }}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
