import { Heart, Leaf, Sparkles, Award } from 'lucide-react';
import { imageMap } from '../data/imageMap';

export function BrandStory() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blush via-cream to-beige py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-rose tracking-widest uppercase text-sm mb-4">Our Story</p>
          <h1 className="text-5xl md:text-6xl mb-6">Where Passion Meets Perfume</h1>
          <p className="text-xl text-charcoal/70 max-w-2xl mx-auto">
            Every woman deserves to feel extraordinary. That's why we create fragrances that celebrate your unique essence.
          </p>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src={imageMap.founder}
                alt="Founder"
                className="w-full h-[600px] object-cover rounded-lg elegant-shadow"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl">A Vision Born from Elegance</h2>
              <p className="text-lg text-charcoal/70 leading-relaxed">
                ÉLIXIR was founded in 2020 by Sophie Laurent, a fragrance enthusiast who believed that perfume should be more than just a scent—it should be an expression of who you are.
              </p>
              <p className="text-lg text-charcoal/70 leading-relaxed">
                After years of studying perfumery in Grasse, France, Sophie returned with a mission: to create accessible luxury fragrances that tell stories, evoke emotions, and make every woman feel confident and beautiful.
              </p>
              <p className="text-lg text-charcoal/70 leading-relaxed">
                Each bottle is handcrafted with the finest natural ingredients, ensuring that when you wear ÉLIXIR, you're wearing a piece of art.
              </p>
              <div className="pt-4">
                <p className="italic text-charcoal/60">
                  "I want every woman to discover her signature scent—the one that makes her feel unstoppable."
                </p>
                <p className="mt-2">— Sophie Laurent, Founder</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-beige/30 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">What Makes Us Different</h2>
            <p className="text-charcoal/70 max-w-2xl mx-auto">
              We're committed to creating fragrances that are as ethical as they are elegant.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mx-auto mb-4 elegant-shadow">
                <Leaf className="w-8 h-8 text-sage" />
              </div>
              <h3 className="text-xl mb-3">100% Natural Oils</h3>
              <p className="text-charcoal/70">
                We source only the finest natural essential oils from sustainable farms around the world.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mx-auto mb-4 elegant-shadow">
                <Heart className="w-8 h-8 text-rose" />
              </div>
              <h3 className="text-xl mb-3">Cruelty-Free</h3>
              <p className="text-charcoal/70">
                Never tested on animals. Our fragrances are created with compassion and care.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mx-auto mb-4 elegant-shadow">
                <Award className="w-8 h-8 text-gold" />
              </div>
              <h3 className="text-xl mb-3">IFRA Certified</h3>
              <p className="text-charcoal/70">
                All our fragrances meet international safety and quality standards.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mx-auto mb-4 elegant-shadow">
                <Sparkles className="w-8 h-8 text-rose" />
              </div>
              <h3 className="text-xl mb-3">Handcrafted</h3>
              <p className="text-charcoal/70">
                Each bottle is carefully crafted in small batches to ensure perfection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ingredient Transparency */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Ingredient Transparency</h2>
            <p className="text-charcoal/70">
              We believe you should know exactly what you're wearing on your skin.
            </p>
          </div>

          <div className="bg-blush/20 p-8 md:p-12 rounded-lg space-y-6">
            <div>
              <h3 className="text-2xl mb-3">Our Promise</h3>
              <ul className="space-y-3 text-charcoal/70">
                <li className="flex items-start gap-3">
                  <span className="text-rose mt-1">•</span>
                  <span>15-20% oil concentration (Eau de Parfum strength)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-rose mt-1">•</span>
                  <span>Organic alcohol base for purity</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-rose mt-1">•</span>
                  <span>No parabens, phthalates, or synthetic dyes</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-rose mt-1">•</span>
                  <span>Sustainably sourced ingredients with full traceability</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-rose mt-1">•</span>
                  <span>Recyclable glass bottles and eco-friendly packaging</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How We Want You to Feel */}
      <section className="bg-gradient-to-br from-blush via-cream to-beige py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl mb-8">How We Want You to Feel</h2>
          <div className="space-y-6 text-lg text-charcoal/70">
            <p className="leading-relaxed">
              When you wear ÉLIXIR, we want you to feel <strong className="text-rose">confident</strong>, 
              <strong className="text-rose"> beautiful</strong>, and <strong className="text-rose">unforgettable</strong>.
            </p>
            <p className="leading-relaxed">
              We want you to walk into a room and turn heads. We want you to leave a trail of elegance wherever you go.
            </p>
            <p className="leading-relaxed">
              Most importantly, we want you to feel like the best version of yourself—because that's exactly who you are.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
