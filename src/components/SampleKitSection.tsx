import { Package, Gift } from 'lucide-react';

interface SampleKitSectionProps {
  onNavigate: (page: string) => void;
}

export function SampleKitSection({ onNavigate }: SampleKitSectionProps) {
  return (
    <section className="py-20 px-4 bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Discovery Kit */}
          <div className="bg-gradient-to-br from-blush to-rose/20 p-8 md:p-12 rounded-lg elegant-shadow">
            <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mb-6">
              <Package className="w-8 h-8 text-rose" />
            </div>
            <h2 className="text-3xl md:text-4xl mb-4">Sample Discovery Kit</h2>
            <p className="text-charcoal/70 mb-6 leading-relaxed">
              Can't decide? Try our curated sample set featuring 5 mini fragrances. Perfect for finding your signature scent.
            </p>
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl">$25</span>
              <span className="text-charcoal/60">for 5 samples</span>
            </div>
            <div className="bg-cream/60 backdrop-blur-sm p-4 rounded mb-6">
              <p className="text-sm">
                ✨ <strong>Special Offer:</strong> Get $15 off any full-size bottle with sample purchase!
              </p>
            </div>
            <button 
              onClick={() => onNavigate('samples')}
              className="px-8 py-4 bg-charcoal text-cream hover:bg-charcoal/90 soft-transition"
            >
              Build Your Kit
            </button>
          </div>

          {/* Gift Finder */}
          <div className="bg-gradient-to-br from-beige to-gold/20 p-8 md:p-12 rounded-lg elegant-shadow">
            <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mb-6">
              <Gift className="w-8 h-8 text-gold" />
            </div>
            <h2 className="text-3xl md:text-4xl mb-4">Gift Finder Tool</h2>
            <p className="text-charcoal/70 mb-6 leading-relaxed">
              Looking for the perfect gift? Our smart quiz helps you find the ideal fragrance for anyone.
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span className="text-gold">•</span>
                <span className="text-charcoal/70">Personalized recommendations</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gold">•</span>
                <span className="text-charcoal/70">Gift packaging available</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gold">•</span>
                <span className="text-charcoal/70">Add a custom message</span>
              </li>
            </ul>
            <button 
              onClick={() => onNavigate('gift-finder')}
              className="px-8 py-4 border-2 border-charcoal hover:bg-charcoal hover:text-cream soft-transition"
            >
              Find a Gift
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
