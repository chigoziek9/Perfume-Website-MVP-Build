import { Instagram, Star } from 'lucide-react';

const testimonials = [
  {
    id: '1',
    name: 'Isabella M.',
    rating: 5,
    comment: 'Velvet Rose is my new signature scent! I get compliments everywhere I go.',
    verified: true
  },
  {
    id: '2',
    name: 'Sophie L.',
    rating: 5,
    comment: 'The quality is incredible. These perfumes rival luxury brands at half the price.',
    verified: true
  },
  {
    id: '3',
    name: 'Emma T.',
    rating: 5,
    comment: 'Love the scent quiz! It helped me find the perfect fragrance for my personality.',
    verified: true
  }
];

export function SocialProof() {
  return (
    <section className="py-20 px-4 bg-beige/30">
      <div className="max-w-7xl mx-auto">
        {/* Customer Reviews */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl mb-4">Loved by Women Worldwide</h2>
          <p className="text-charcoal/70">See what our community is saying</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.map(testimonial => (
            <div key={testimonial.id} className="bg-cream p-8 rounded-lg elegant-shadow">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < testimonial.rating ? 'fill-gold text-gold' : 'text-charcoal/20'
                    }`}
                  />
                ))}
              </div>
              <p className="text-charcoal/70 mb-4 leading-relaxed">"{testimonial.comment}"</p>
              <div className="flex items-center justify-between">
                <p>{testimonial.name}</p>
                {testimonial.verified && (
                  <span className="text-xs bg-sage text-cream px-2 py-1 rounded">
                    Verified
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Instagram Section */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-rose mb-6">
            <Instagram className="w-5 h-5" />
            <p className="tracking-widest uppercase text-sm">Follow @elixir_fragrances</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="aspect-square bg-gradient-to-br from-blush to-beige rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
