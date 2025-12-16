import { useState, useEffect } from 'react';
import { X, Plus, Minus, ShoppingBag, Truck } from 'lucide-react';
import { getCart, updateCartQuantity, removeFromCart, CartItem } from '../utils/storage';
import { products } from '../data/products';
import { imageMap } from '../data/imageMap';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  onViewProduct: (productId: string) => void;
}

export function Cart({ isOpen, onClose, onViewProduct }: CartProps) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setCart(getCart());
    }

    const handleCartUpdate = () => {
      setCart(getCart());
    };

    window.addEventListener('cart-updated', handleCartUpdate);
    return () => window.removeEventListener('cart-updated', handleCartUpdate);
  }, [isOpen]);

  const updateQuantity = (productId: string, size: '30ml' | '50ml' | '100ml', newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(productId, size);
    } else {
      updateCartQuantity(productId, size, newQuantity);
    }
  };

  const applyPromo = () => {
    if (promoCode.toUpperCase() === 'SAMPLE15') {
      setDiscount(15);
    } else if (promoCode.toUpperCase() === 'WELCOME10') {
      setDiscount(10);
    }
  };

  const subtotal = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.productId);
    return sum + (product?.price[item.size] || 0) * item.quantity;
  }, 0);

  const shipping = subtotal > 100 ? 0 : 8;
  const total = subtotal + shipping - discount;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-charcoal/50 backdrop-blur-sm" onClick={onClose} />

      {/* Slide-out panel */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-cream elegant-shadow flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-charcoal/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-6 h-6" />
            <h2 className="text-2xl">Your Cart</h2>
          </div>
          <button onClick={onClose} className="hover:text-rose soft-transition">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-charcoal/20" />
              <p className="text-charcoal/60 mb-4">Your cart is empty</p>
              <button
                onClick={onClose}
                className="px-6 py-3 bg-charcoal text-cream hover:bg-charcoal/90 soft-transition"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {cart.map(item => {
                const product = products.find(p => p.id === item.productId);
                if (!product) return null;

                return (
                  <div key={`${item.productId}-${item.size}`} className="flex gap-4">
                    <img
                      src={imageMap[product.image]}
                      alt={product.name}
                      className="w-24 h-24 object-cover rounded-lg cursor-pointer"
                      onClick={() => {
                        onViewProduct(product.id);
                        onClose();
                      }}
                    />
                    <div className="flex-1">
                      <h3 
                        className="mb-1 cursor-pointer hover:text-rose soft-transition"
                        onClick={() => {
                          onViewProduct(product.id);
                          onClose();
                        }}
                      >
                        {product.name}
                      </h3>
                      <p className="text-sm text-charcoal/60 mb-2">{item.size}</p>
                      <p className="mb-3">${product.price[item.size]}</p>
                      
                      <div className="flex items-center gap-3">
                        <div className="flex items-center border border-charcoal/20 rounded">
                          <button
                            onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)}
                            className="px-3 py-1 hover:bg-beige soft-transition"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-4 py-1 border-x border-charcoal/20">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}
                            className="px-3 py-1 hover:bg-beige soft-transition"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.productId, item.size)}
                          className="text-sm text-rose hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-charcoal/10 p-6 space-y-4">
            {/* Promo Code */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Promo code"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="flex-1 px-4 py-2 border border-charcoal/20 rounded focus:outline-none focus:border-rose"
              />
              <button
                onClick={applyPromo}
                className="px-6 py-2 border border-charcoal hover:bg-charcoal hover:text-cream soft-transition"
              >
                Apply
              </button>
            </div>

            {/* Shipping info */}
            {shipping > 0 && (
              <div className="flex items-center gap-2 text-sm text-charcoal/60">
                <Truck className="w-4 h-4" />
                <span>Add ${(100 - subtotal).toFixed(2)} for free shipping</span>
              </div>
            )}

            {/* Totals */}
            <div className="space-y-2 pt-4 border-t border-charcoal/10">
              <div className="flex justify-between text-sm">
                <span className="text-charcoal/60">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-charcoal/60">Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm text-rose">
                  <span>Discount</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-xl pt-2 border-t border-charcoal/10">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <button className="w-full px-8 py-4 bg-charcoal text-cream hover:bg-charcoal/90 soft-transition">
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
