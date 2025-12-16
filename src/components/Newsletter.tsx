import { Mail } from 'lucide-react';
import { useState } from 'react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-blush via-cream to-beige">
      <div className="max-w-4xl mx-auto text-center">
        <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mx-auto mb-6 elegant-shadow">
          <Mail className="w-8 h-8 text-rose" />
        </div>
        <h2 className="text-4xl md:text-5xl mb-4">Join Our Community</h2>
        <p className="text-charcoal/70 mb-8 max-w-2xl mx-auto">
          Subscribe to receive exclusive offers, fragrance tips, and be the first to know about new releases.
        </p>

        {subscribed ? (
          <div className="bg-sage/20 p-6 rounded-lg max-w-md mx-auto">
            <p className="text-sage">✓ Thank you for subscribing! Check your inbox for a special welcome offer.</p>
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="flex-1 px-6 py-4 rounded border border-charcoal/20 focus:outline-none focus:border-rose"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-charcoal text-cream hover:bg-charcoal/90 soft-transition whitespace-nowrap"
              >
                Subscribe
              </button>
            </div>
            <p className="text-sm text-charcoal/60 mt-4">
              Get 10% off your first order when you subscribe. Unsubscribe anytime.
            </p>
          </form>
        )}

        <div className="grid md:grid-cols-3 gap-8 mt-12 pt-12 border-t border-charcoal/10">
          <div>
            <p className="text-2xl mb-2">5,000+</p>
            <p className="text-charcoal/60 text-sm">Happy Customers</p>
          </div>
          <div>
            <p className="text-2xl mb-2">4.9★</p>
            <p className="text-charcoal/60 text-sm">Average Rating</p>
          </div>
          <div>
            <p className="text-2xl mb-2">100%</p>
            <p className="text-charcoal/60 text-sm">Satisfaction Guarantee</p>
          </div>
        </div>
      </div>
    </section>
  );
}
