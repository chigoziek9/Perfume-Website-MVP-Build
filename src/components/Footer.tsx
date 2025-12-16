import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl mb-4">ÉLIXIR</h3>
            <p className="text-cream/70 mb-4">
              Where elegance meets aroma. Handcrafted fragrances for the modern woman.
            </p>
            <div className="flex gap-4">
              <button className="hover:text-rose soft-transition">
                <Instagram className="w-5 h-5" />
              </button>
              <button className="hover:text-rose soft-transition">
                <Facebook className="w-5 h-5" />
              </button>
              <button className="hover:text-rose soft-transition">
                <Twitter className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="mb-4">Shop</h4>
            <ul className="space-y-3 text-cream/70">
              <li>
                <button onClick={() => onNavigate('shop')} className="hover:text-rose soft-transition">
                  All Fragrances
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('shop')} className="hover:text-rose soft-transition">
                  Bestsellers
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('samples')} className="hover:text-rose soft-transition">
                  Sample Kits
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('gift-finder')} className="hover:text-rose soft-transition">
                  Gift Sets
                </button>
              </li>
            </ul>
          </div>

          {/* Discover */}
          <div>
            <h4 className="mb-4">Discover</h4>
            <ul className="space-y-3 text-cream/70">
              <li>
                <button onClick={() => onNavigate('quiz')} className="hover:text-rose soft-transition">
                  Scent Quiz
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('story')} className="hover:text-rose soft-transition">
                  Our Story
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('blog')} className="hover:text-rose soft-transition">
                  Fragrance Journal
                </button>
              </li>
              <li>
                <button className="hover:text-rose soft-transition">
                  FAQs
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4">Contact</h4>
            <ul className="space-y-3 text-cream/70">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>hello@elixir.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>1-800-ÉLIXIR</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1" />
                <span>123 Fragrance Ave<br />New York, NY 10001</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-cream/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-cream/60">
            <p>© 2025 ÉLIXIR. All rights reserved.</p>
            <div className="flex gap-6">
              <button className="hover:text-cream soft-transition">Privacy Policy</button>
              <button className="hover:text-cream soft-transition">Terms of Service</button>
              <button className="hover:text-cream soft-transition">Shipping & Returns</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
