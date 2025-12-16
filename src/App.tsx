import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { Shop } from './components/Shop';
import { ScentQuiz } from './components/ScentQuiz';
import { ProductDetail } from './components/ProductDetail';
import { BrandStory } from './components/BrandStory';
import { Blog } from './components/Blog';
import { GiftFinder } from './components/GiftFinder';
import { SampleKitBuilder } from './components/SampleKitBuilder';
import { Cart } from './components/Cart';
import { Wishlist } from './components/Wishlist';
import { Footer } from './components/Footer';
import { addToCart } from './utils/storage';
import { toast, Toaster } from 'sonner@2.0.3';

type Page = 'home' | 'shop' | 'quiz' | 'story' | 'blog' | 'gift-finder' | 'samples' | 'product';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  const handleNavigate = (page: string, productId?: string) => {
    setCurrentPage(page as Page);
    if (productId) {
      setSelectedProductId(productId);
    }
    window.scrollTo(0, 0);
  };

  const handleAddToCart = (productId: string, size: '30ml' | '50ml' | '100ml') => {
    addToCart(productId, size, 1);
    toast.success('Added to cart!', {
      description: 'Item has been added to your cart.',
      duration: 2000,
    });
  };

  const handleViewProduct = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentPage('product');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} onAddToCart={handleAddToCart} />;
      case 'shop':
        return <Shop onViewProduct={handleViewProduct} onAddToCart={handleAddToCart} />;
      case 'quiz':
        return <ScentQuiz onViewProduct={handleViewProduct} onAddToCart={handleAddToCart} />;
      case 'product':
        return selectedProductId ? (
          <ProductDetail
            productId={selectedProductId}
            onBack={() => setCurrentPage('shop')}
            onAddToCart={handleAddToCart}
            onViewProduct={handleViewProduct}
          />
        ) : null;
      case 'story':
        return <BrandStory />;
      case 'blog':
        return <Blog />;
      case 'gift-finder':
        return <GiftFinder onViewProduct={handleViewProduct} onAddToCart={handleAddToCart} />;
      case 'samples':
        return <SampleKitBuilder onBack={() => setCurrentPage('shop')} />;
      default:
        return <HomePage onNavigate={handleNavigate} onAddToCart={handleAddToCart} />;
    }
  };

  return (
    <div className="min-h-screen bg-cream">
      <Toaster position="bottom-right" richColors />
      
      <Navigation
        onCartClick={() => setIsCartOpen(true)}
        onWishlistClick={() => setIsWishlistOpen(true)}
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      {renderPage()}

      <Footer onNavigate={handleNavigate} />

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onViewProduct={handleViewProduct}
      />

      <Wishlist
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        onViewProduct={handleViewProduct}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
