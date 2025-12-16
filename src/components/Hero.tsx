import { imageMap } from '../data/imageMap';

interface HeroProps {
  onShopClick: () => void;
  onQuizClick: () => void;
}

export function Hero({ onShopClick, onQuizClick }: HeroProps) {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-blush via-cream to-beige overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 text-center md:text-left">
            <div className="space-y-4">
              <p className="text-rose tracking-widest uppercase text-sm">Discover Your Signature</p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl">
                Where Elegance<br />Meets Aroma
              </h1>
              <p className="text-lg text-charcoal/70 max-w-lg mx-auto md:mx-0">
                Handcrafted fragrances that tell your story. Each scent, a journey. Each bottle, a masterpiece.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button
                onClick={onShopClick}
                className="px-8 py-4 bg-charcoal text-cream hover:bg-charcoal/90 soft-transition elegant-shadow"
              >
                Shop Scents
              </button>
              <button
                onClick={onQuizClick}
                className="px-8 py-4 border-2 border-charcoal hover:bg-charcoal hover:text-cream soft-transition"
              >
                Take Scent Quiz
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-8 justify-center md:justify-start pt-8 border-t border-charcoal/10">
              <div>
                <p className="text-2xl text-rose">100%</p>
                <p className="text-sm text-charcoal/60">Natural Oils</p>
              </div>
              <div>
                <p className="text-2xl text-rose">Cruelty</p>
                <p className="text-sm text-charcoal/60">Free</p>
              </div>
              <div>
                <p className="text-2xl text-rose">IFRA</p>
                <p className="text-sm text-charcoal/60">Certified</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative aspect-square max-w-lg mx-auto">
              <img
                src={imageMap.hero}
                alt="Elegant perfume bottle"
                className="w-full h-full object-cover rounded-lg elegant-shadow"
              />
              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-rose text-cream px-6 py-3 rounded-full elegant-shadow">
                <p className="text-sm">Limited Edition</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-rose/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-sage/10 rounded-full blur-3xl"></div>
    </section>
  );
}
