import { useState, useEffect } from 'react';
import { ShoppingBag, Heart, Menu, X, User } from 'lucide-react';
import { getCart, getWishlist } from '../utils/storage';

interface NavigationProps {
  onCartClick: () => void;
  onWishlistClick: () => void;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navigation({ onCartClick, onWishlistClick, currentPage, onNavigate }: NavigationProps) {
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateCounts = () => {
      const cart = getCart();
      const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(totalItems);
      setWishlistCount(getWishlist().length);
    };

    updateCounts();
    window.addEventListener('cart-updated', updateCounts);
    window.addEventListener('wishlist-updated', updateCounts);

    return () => {
      window.removeEventListener('cart-updated', updateCounts);
      window.removeEventListener('wishlist-updated', updateCounts);
    };
  }, []);

  const navLinks = [
    { name: 'Home', page: 'home' },
    { name: 'Shop', page: 'shop' },
    { name: 'Scent Quiz', page: 'quiz' },
    { name: 'Our Story', page: 'story' },
    { name: 'Blog', page: 'blog' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-charcoal/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <button 
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-2"
          >
            <h1 className="text-2xl tracking-wide">ÉLIXIR</h1>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map(link => (
              <button
                key={link.page}
                onClick={() => onNavigate(link.page)}
                className={`soft-transition hover:text-rose ${
                  currentPage === link.page ? 'text-rose' : ''
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <button className="soft-transition hover:text-rose hidden sm:block">
              <User className="w-5 h-5" />
            </button>
            
            <button 
              onClick={onWishlistClick}
              className="soft-transition hover:text-rose relative"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-rose text-cream text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>
            
            <button 
              onClick={onCartClick}
              className="soft-transition hover:text-rose relative"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-rose text-cream text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile menu button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden soft-transition hover:text-rose"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-charcoal/10">
            {navLinks.map(link => (
              <button
                key={link.page}
                onClick={() => {
                  onNavigate(link.page);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-3 soft-transition hover:text-rose ${
                  currentPage === link.page ? 'text-rose' : ''
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
