import { TrendingUp } from 'lucide-react';
import { products } from '../data/products';
import { ProductCard } from './ProductCard';

interface TrendingScentsProps {
  onViewProduct: (productId: string) => void;
  onAddToCart: (productId: string, size: '30ml' | '50ml' | '100ml') => void;
}

export function TrendingScents({ onViewProduct, onAddToCart }: TrendingScentsProps) {
  const trendingProducts = products.filter(p => p.trending || p.bestseller).slice(0, 3);

  return (
    <section className="py-20 px-4 bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-rose mb-4">
            <TrendingUp className="w-5 h-5" />
            <p className="tracking-widest uppercase text-sm">This Week</p>
          </div>
          <h2 className="text-4xl md:text-5xl mb-4">Trending Scents</h2>
          <p className="text-charcoal/70 max-w-2xl mx-auto">
            Discover what's captivating our community this week.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {trendingProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onViewProduct={onViewProduct}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
