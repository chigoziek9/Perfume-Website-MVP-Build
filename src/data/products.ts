export interface FragranceNote {
  name: string;
  icon: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  story: string;
  price: {
    '30ml': number;
    '50ml': number;
    '100ml': number;
  };
  image: string;
  images: string[];
  fragranceFamily: 'floral' | 'oriental' | 'woody' | 'fresh' | 'citrus';
  mood: 'soft' | 'bold' | 'fresh' | 'warm' | 'evening';
  personality: 'elegant' | 'minimalist' | 'romantic' | 'confident';
  notes: {
    top: FragranceNote[];
    middle: FragranceNote[];
    base: FragranceNote[];
  };
  longevity: number; // 1-5
  projection: number; // 1-5
  reviews: Review[];
  bestseller?: boolean;
  trending?: boolean;
  limited?: boolean;
  inStock: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Velvet Rose',
    tagline: 'Timeless elegance in every drop',
    description: 'A sophisticated blend of damascus rose and soft vanilla, creating an aura of refined femininity.',
    story: 'Inspired by evening walks through rose gardens, Velvet Rose captures the essence of romance and grace. Each note tells a story of elegance.',
    price: { '30ml': 65, '50ml': 95, '100ml': 135 },
    image: 'rose-perfume',
    images: ['rose-perfume', 'rose-perfume', 'rose-perfume'],
    fragranceFamily: 'floral',
    mood: 'soft',
    personality: 'romantic',
    notes: {
      top: [
        { name: 'Bergamot', icon: 'citrus' },
        { name: 'Pink Pepper', icon: 'sparkles' }
      ],
      middle: [
        { name: 'Damascus Rose', icon: 'flower' },
        { name: 'Peony', icon: 'flower-2' }
      ],
      base: [
        { name: 'Vanilla', icon: 'leaf' },
        { name: 'White Musk', icon: 'wind' }
      ]
    },
    longevity: 4,
    projection: 3,
    bestseller: true,
    trending: true,
    inStock: true,
    reviews: [
      {
        id: 'r1',
        author: 'Sophie M.',
        rating: 5,
        date: '2025-12-01',
        comment: 'Absolutely divine! Perfect for special occasions. The rose is so sophisticated, not overwhelming at all.',
        verified: true
      },
      {
        id: 'r2',
        author: 'Emma L.',
        rating: 5,
        date: '2025-11-28',
        comment: 'My signature scent now. I get compliments every time I wear it!',
        verified: true
      }
    ]
  },
  {
    id: '2',
    name: 'Midnight Oud',
    tagline: 'Bold confidence, dark allure',
    description: 'A mysterious oriental fragrance with rich oud and amber, perfect for the woman who commands attention.',
    story: 'Created for the night goddess, Midnight Oud is a statement of power and sensuality. Wear it and own the room.',
    price: { '30ml': 85, '50ml': 125, '100ml': 165 },
    image: 'dark-perfume',
    images: ['dark-perfume', 'dark-perfume', 'dark-perfume'],
    fragranceFamily: 'oriental',
    mood: 'bold',
    personality: 'confident',
    notes: {
      top: [
        { name: 'Saffron', icon: 'sparkles' },
        { name: 'Black Currant', icon: 'grape' }
      ],
      middle: [
        { name: 'Oud', icon: 'tree-deciduous' },
        { name: 'Jasmine', icon: 'flower' }
      ],
      base: [
        { name: 'Amber', icon: 'gem' },
        { name: 'Patchouli', icon: 'leaf' }
      ]
    },
    longevity: 5,
    projection: 5,
    bestseller: true,
    trending: false,
    inStock: true,
    reviews: [
      {
        id: 'r3',
        author: 'Isabella R.',
        rating: 5,
        date: '2025-12-05',
        comment: 'Luxurious and long-lasting. Perfect for evening events!',
        verified: true
      }
    ]
  },
  {
    id: '3',
    name: 'Citrus Dawn',
    tagline: 'Fresh, clean, awakening',
    description: 'A vibrant citrus blend with hints of green tea, embodying freshness and energy for everyday elegance.',
    story: 'Like the first rays of morning sun, Citrus Dawn brings clarity and joy to your day. Light, uplifting, unforgettable.',
    price: { '30ml': 55, '50ml': 80, '100ml': 115 },
    image: 'citrus-perfume',
    images: ['citrus-perfume', 'citrus-perfume', 'citrus-perfume'],
    fragranceFamily: 'citrus',
    mood: 'fresh',
    personality: 'minimalist',
    notes: {
      top: [
        { name: 'Lemon', icon: 'citrus' },
        { name: 'Grapefruit', icon: 'citrus' }
      ],
      middle: [
        { name: 'Green Tea', icon: 'leaf' },
        { name: 'Neroli', icon: 'flower' }
      ],
      base: [
        { name: 'Cedar', icon: 'tree-pine' },
        { name: 'White Musk', icon: 'wind' }
      ]
    },
    longevity: 3,
    projection: 2,
    bestseller: false,
    trending: true,
    inStock: true,
    reviews: [
      {
        id: 'r4',
        author: 'Olivia K.',
        rating: 4,
        date: '2025-12-03',
        comment: 'Perfect for daily wear. Clean and refreshing!',
        verified: true
      }
    ]
  },
  {
    id: '4',
    name: 'Sandalwood Dreams',
    tagline: 'Warm, grounded, serene',
    description: 'A woody fragrance with creamy sandalwood and subtle incense, bringing calm sophistication to your presence.',
    story: 'For the woman who finds beauty in simplicity, Sandalwood Dreams is a meditation in a bottle.',
    price: { '30ml': 70, '50ml': 100, '100ml': 140 },
    image: 'wood-perfume',
    images: ['wood-perfume', 'wood-perfume', 'wood-perfume'],
    fragranceFamily: 'woody',
    mood: 'warm',
    personality: 'elegant',
    notes: {
      top: [
        { name: 'Cardamom', icon: 'sparkles' },
        { name: 'Lavender', icon: 'flower' }
      ],
      middle: [
        { name: 'Sandalwood', icon: 'tree-deciduous' },
        { name: 'Iris', icon: 'flower-2' }
      ],
      base: [
        { name: 'Tonka Bean', icon: 'leaf' },
        { name: 'Vetiver', icon: 'grass' }
      ]
    },
    longevity: 4,
    projection: 3,
    bestseller: false,
    trending: false,
    inStock: true,
    reviews: []
  },
  {
    id: '5',
    name: 'Peony Blush',
    tagline: 'Soft romance, gentle radiance',
    description: 'A delicate floral bouquet centered on peony and lily, perfect for the romantic soul.',
    story: 'Peony Blush whispers rather than shouts. It is femininity in its purest, most graceful form.',
    price: { '30ml': 60, '50ml': 88, '100ml': 125 },
    image: 'pink-perfume',
    images: ['pink-perfume', 'pink-perfume', 'pink-perfume'],
    fragranceFamily: 'floral',
    mood: 'soft',
    personality: 'romantic',
    notes: {
      top: [
        { name: 'Lychee', icon: 'grape' },
        { name: 'Red Berries', icon: 'cherry' }
      ],
      middle: [
        { name: 'Peony', icon: 'flower' },
        { name: 'Lily', icon: 'flower-2' }
      ],
      base: [
        { name: 'Cashmere Wood', icon: 'tree-deciduous' },
        { name: 'Soft Amber', icon: 'gem' }
      ]
    },
    longevity: 3,
    projection: 2,
    bestseller: false,
    trending: true,
    inStock: true,
    reviews: [
      {
        id: 'r5',
        author: 'Ava S.',
        rating: 5,
        date: '2025-12-08',
        comment: 'So feminine and beautiful. Perfect for spring!',
        verified: true
      }
    ]
  },
  {
    id: '6',
    name: 'Noir Elegance',
    tagline: 'Sophisticated mystery',
    description: 'A luxurious evening fragrance with black orchid and dark chocolate notes for unforgettable nights.',
    story: 'For the woman who owns the night with grace and confidence. Limited edition for winter 2025.',
    price: { '30ml': 95, '50ml': 140, '100ml': 185 },
    image: 'luxury-perfume',
    images: ['luxury-perfume', 'luxury-perfume', 'luxury-perfume'],
    fragranceFamily: 'oriental',
    mood: 'evening',
    personality: 'confident',
    notes: {
      top: [
        { name: 'Black Truffle', icon: 'gem' },
        { name: 'Plum', icon: 'grape' }
      ],
      middle: [
        { name: 'Black Orchid', icon: 'flower' },
        { name: 'Dark Chocolate', icon: 'cookie' }
      ],
      base: [
        { name: 'Patchouli', icon: 'leaf' },
        { name: 'Vanilla', icon: 'leaf' }
      ]
    },
    longevity: 5,
    projection: 4,
    bestseller: false,
    trending: true,
    limited: true,
    inStock: true,
    reviews: []
  }
];

export const sampleKit = {
  id: 'sample-kit',
  name: 'Discovery Sample Kit',
  description: 'Choose 5 mini samples to find your perfect scent',
  price: 25,
  discount: 15 // $15 off full size with sample purchase
};
