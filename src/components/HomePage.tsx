import { Hero } from './Hero';
import { TrendingScents } from './TrendingScents';
import { MoodExplorer } from './MoodExplorer';
import { SampleKitSection } from './SampleKitSection';
import { Newsletter } from './Newsletter';
import { SocialProof } from './SocialProof';

interface HomePageProps {
  onNavigate: (page: string, productId?: string) => void;
  onAddToCart: (productId: string, size: '30ml' | '50ml' | '100ml') => void;
}

export function HomePage({ onNavigate, onAddToCart }: HomePageProps) {
  return (
    <div>
      <Hero 
        onShopClick={() => onNavigate('shop')}
        onQuizClick={() => onNavigate('quiz')}
      />
      <TrendingScents 
        onViewProduct={(id) => onNavigate('product', id)}
        onAddToCart={onAddToCart}
      />
      <MoodExplorer onNavigate={onNavigate} />
      <SampleKitSection onNavigate={onNavigate} />
      <SocialProof />
      <Newsletter />
    </div>
  );
}
