import { Calendar, User, ChevronRight } from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  category: string;
  readTime: string;
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'How to Choose Your Signature Scent',
    excerpt: 'Finding the perfect fragrance can be overwhelming. Learn the key factors to consider when selecting a scent that truly represents you.',
    author: 'Sophie Laurent',
    date: 'December 8, 2025',
    category: 'Fragrance Guide',
    readTime: '5 min read'
  },
  {
    id: '2',
    title: 'The Art of Layering Perfumes',
    excerpt: 'Discover how to mix and match fragrances to create your own unique scent combination. Expert tips for successful layering.',
    author: 'Emma Clarke',
    date: 'December 5, 2025',
    category: 'Tips & Tricks',
    readTime: '4 min read'
  },
  {
    id: '3',
    title: 'How to Store Your Perfume Collection',
    excerpt: 'Proper storage is key to maintaining your fragrance\'s integrity. Learn the do\'s and don\'ts of perfume preservation.',
    author: 'Sophie Laurent',
    date: 'December 1, 2025',
    category: 'Care Guide',
    readTime: '3 min read'
  },
  {
    id: '4',
    title: 'Best Perfumes for Professional Settings',
    excerpt: 'Not all fragrances are office-appropriate. Discover which scents work best in professional environments.',
    author: 'Emma Clarke',
    date: 'November 28, 2025',
    category: 'Fragrance Guide',
    readTime: '4 min read'
  },
  {
    id: '5',
    title: 'Understanding Fragrance Notes',
    excerpt: 'Top, middle, and base notes—what do they mean? A comprehensive guide to understanding how perfumes evolve.',
    author: 'Sophie Laurent',
    date: 'November 25, 2025',
    category: 'Education',
    readTime: '6 min read'
  },
  {
    id: '6',
    title: 'Seasonal Scent Guide: Winter Edition',
    excerpt: 'As temperatures drop, discover the warm, cozy fragrances perfect for the winter season.',
    author: 'Emma Clarke',
    date: 'November 20, 2025',
    category: 'Seasonal',
    readTime: '5 min read'
  }
];

export function Blog() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <section className="bg-gradient-to-br from-blush via-cream to-beige py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-rose tracking-widest uppercase text-sm mb-4">Fragrance Journal</p>
          <h1 className="text-5xl md:text-6xl mb-6">Scent Stories & Tips</h1>
          <p className="text-xl text-charcoal/70 max-w-2xl mx-auto">
            Explore our collection of fragrance guides, tips, and stories to enhance your perfume journey.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-beige to-blush/30 rounded-lg overflow-hidden elegant-shadow">
            <div className="grid md:grid-cols-2">
              <div className="h-full min-h-[400px] bg-rose/10"></div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <span className="inline-block bg-rose text-cream text-xs px-3 py-1 rounded-full mb-4 w-fit">
                  Featured
                </span>
                <h2 className="text-3xl md:text-4xl mb-4">{blogPosts[0].title}</h2>
                <p className="text-charcoal/70 mb-6 leading-relaxed">{blogPosts[0].excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-charcoal/60 mb-6">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>{blogPosts[0].author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{blogPosts[0].date}</span>
                  </div>
                </div>
                <button className="flex items-center gap-2 text-rose hover:gap-3 soft-transition w-fit">
                  Read Article
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map(post => (
              <article key={post.id} className="bg-cream rounded-lg overflow-hidden elegant-shadow hover:shadow-2xl soft-transition group">
                <div className="h-48 bg-gradient-to-br from-blush to-beige"></div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-rose uppercase tracking-wide">{post.category}</span>
                    <span className="text-xs text-charcoal/60">{post.readTime}</span>
                  </div>
                  <h3 className="text-xl mb-3 group-hover:text-rose soft-transition">{post.title}</h3>
                  <p className="text-charcoal/70 mb-4 text-sm leading-relaxed">{post.excerpt}</p>
                  <div className="flex items-center gap-4 text-xs text-charcoal/60 pb-4 border-b border-charcoal/10">
                    <div className="flex items-center gap-2">
                      <User className="w-3 h-3" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3 h-3" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                  <button className="flex items-center gap-2 text-rose hover:gap-3 soft-transition mt-4 text-sm">
                    Read More
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-gradient-to-br from-blush via-cream to-beige py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl mb-4">Stay Inspired</h2>
          <p className="text-charcoal/70 mb-8">
            Subscribe to our newsletter for fragrance tips, new releases, and exclusive offers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-6 py-4 rounded border border-charcoal/20 focus:outline-none focus:border-rose"
            />
            <button className="px-8 py-4 bg-charcoal text-cream hover:bg-charcoal/90 soft-transition whitespace-nowrap">
              Subscribe
            </button>
          </div>
          <p className="text-xs text-charcoal/60 mt-4">
            Get 10% off your first order when you subscribe.
          </p>
        </div>
      </section>
    </div>
  );
}
