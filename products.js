const CATEGORIES = {
  electronics: { name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=400&fit=crop', count: '412k' },
  fashion: { name: 'Fashion', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=400&fit=crop', count: '289k' },
  home: { name: 'Home & Garden', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop', count: '156k' },
  sports: { name: 'Sports', image: 'https://images.unsplash.com/photo-1461896836934-ffe679ba2761?w=400&h=400&fit=crop', count: '98k' },
  collectibles: { name: 'Collectibles', image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&h=400&fit=crop', count: '67k' }
};

const DEFAULT_PRODUCTS = [
  {
    id: 'p1',
    title: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
    price: 279.99,
    originalPrice: 349.99,
    category: 'electronics',
    condition: 'new',
    type: 'buy-now',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&h=800&fit=crop'
    ],
    rating: 4.8,
    reviews: 2847,
    seller: { name: 'TechVault Pro', feedback: 99.2, sales: 12400, member: '2019' },
    shipping: 0,
    shipTime: 1,
    description: 'Industry-leading noise cancellation with Auto NC Optimizer. Crystal clear hands-free calling with 4 beamforming microphones. Up to 30-hour battery life with quick charging — 3 min charge for 3 hours of playback. Multipoint connection lets you connect two devices simultaneously.',
    specs: { Brand: 'Sony', Model: 'WH-1000XM5', Color: 'Black', Connectivity: 'Bluetooth 5.2', 'Battery Life': '30 hours', Weight: '250g' },
    badges: ['deal'],
    qty: 15,
    createdAt: Date.now() - 86400000 * 2
  },
  {
    id: 'p2',
    title: 'Apple Watch Ultra 2 — Titanium 49mm GPS + Cellular',
    price: 749.00,
    category: 'electronics',
    condition: 'new',
    type: 'buy-now',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop'],
    rating: 4.9,
    reviews: 1523,
    seller: { name: 'Apple Authorized', feedback: 99.8, sales: 8900, member: '2018' },
    shipping: 0,
    shipTime: 1,
    description: 'The most rugged and capable Apple Watch. Precision dual-frequency GPS. Up to 36 hours of battery life. Action button for quick access to workouts and features. 100m water resistant.',
    specs: { Brand: 'Apple', Model: 'Watch Ultra 2', Size: '49mm', Material: 'Titanium', GPS: 'Dual-frequency', Cellular: 'Yes' },
    badges: ['hot'],
    qty: 8,
    createdAt: Date.now() - 86400000
  },
  {
    id: 'p3',
    title: 'Vintage Leica M6 35mm Film Camera — Excellent Condition',
    price: 2850.00,
    category: 'collectibles',
    condition: 'used',
    type: 'auction',
    image: 'https://images.unsplash.com/photo-1546868871-7041f02a2f36?w=500&h=500&fit=crop',
    images: ['https://images.unsplash.com/photo-1546868871-7041f02a2f36?w=800&h=800&fit=crop'],
    rating: 4.7,
    reviews: 89,
    seller: { name: 'Camera Classics', feedback: 100, sales: 340, member: '2015' },
    shipping: 25,
    shipTime: 2,
    description: 'Authentic Leica M6 rangefinder camera in excellent working condition. Light meter functions perfectly. Minimal brassing on top plate. Comes with original leather case and strap. A true collector piece.',
    specs: { Brand: 'Leica', Model: 'M6', Type: '35mm Film', Year: '1998', Condition: 'Excellent', Includes: 'Case, Strap' },
    badges: ['auction'],
    bids: 14,
    auctionEnds: Date.now() + 86400000 * 3,
    qty: 1,
    createdAt: Date.now() - 86400000 * 5
  },
  {
    id: 'p4',
    title: 'Nike Air Jordan 1 Retro High OG "Chicago" — Size 10',
    price: 385.00,
    originalPrice: 420.00,
    category: 'fashion',
    condition: 'new',
    type: 'buy-now',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop',
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop'],
    rating: 4.6,
    reviews: 567,
    seller: { name: 'SneakerHead Official', feedback: 98.5, sales: 5600, member: '2020' },
    shipping: 12.99,
    shipTime: 2,
    description: 'Brand new in box, never worn. 100% authentic with receipt. Iconic Chicago colorway. Size US 10. Ships double-boxed for protection.',
    specs: { Brand: 'Nike', Model: 'Air Jordan 1 Retro High OG', Colorway: 'Chicago', Size: 'US 10', Condition: 'Deadstock' },
    badges: ['deal'],
    qty: 3,
    createdAt: Date.now() - 86400000 * 3
  },
  {
    id: 'p5',
    title: 'Dyson V15 Detect Absolute Cordless Vacuum',
    price: 599.99,
    originalPrice: 749.99,
    category: 'home',
    condition: 'refurbished',
    type: 'buy-now',
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500&h=500&fit=crop',
    images: ['https://images.unsplash.com/photo-1558317374-067fb5f30001?w=800&h=800&fit=crop'],
    rating: 4.5,
    reviews: 892,
    seller: { name: 'Home Essentials Co', feedback: 97.8, sales: 3200, member: '2019' },
    shipping: 0,
    shipTime: 3,
    description: 'Factory refurbished with full warranty. Laser reveals microscopic dust. Intelligently adapts suction power. Up to 60 minutes run time. Includes all accessories.',
    specs: { Brand: 'Dyson', Model: 'V15 Detect', Type: 'Cordless Stick', Runtime: '60 min', Warranty: '1 Year Refurb' },
    badges: ['deal'],
    qty: 12,
    createdAt: Date.now() - 86400000 * 4
  },
  {
    id: 'p6',
    title: 'Specialized Tarmac SL7 Pro — Shimano Ultegra Di2',
    price: 4200.00,
    category: 'sports',
    condition: 'used',
    type: 'auction',
    image: 'https://images.unsplash.com/photo-1485965120188-e220f721d03e?w=500&h=500&fit=crop',
    images: ['https://images.unsplash.com/photo-1485965120188-e220f721d03e?w=800&h=800&fit=crop'],
    rating: 4.9,
    reviews: 34,
    seller: { name: 'CycleWorks Pro', feedback: 99.5, sales: 890, member: '2017' },
    shipping: 150,
    shipTime: 5,
    description: '2023 Specialized Tarmac SL7 Pro in pristine condition. Less than 500 miles. Full Shimano Ultegra Di2 electronic groupset. Size 56cm. Recently serviced with new chain and bar tape.',
    specs: { Brand: 'Specialized', Model: 'Tarmac SL7 Pro', Size: '56cm', Groupset: 'Shimano Ultegra Di2', Weight: '7.2kg', Year: '2023' },
    badges: ['auction'],
    bids: 8,
    auctionEnds: Date.now() + 86400000 * 5,
    qty: 1,
    createdAt: Date.now() - 86400000 * 6
  },
  {
    id: 'p7',
    title: 'Samsung 65" OLED S95D 4K Smart TV — 2024 Model',
    price: 1799.99,
    originalPrice: 2199.99,
    category: 'electronics',
    condition: 'new',
    type: 'buy-now',
    image: 'https://images.unsplash.com/photo-1593359673509-e6efc2b96f01?w=500&h=500&fit=crop',
    images: ['https://images.unsplash.com/photo-1593359673509-e6efc2b96f01?w=800&h=800&fit=crop'],
    rating: 4.7,
    reviews: 445,
    seller: { name: 'ElectroMax', feedback: 98.9, sales: 6700, member: '2018' },
    shipping: 49.99,
    shipTime: 3,
    description: 'Glare-free OLED with Neural Quantum Processor 4K. Dolby Atmos and Object Tracking Sound. Gaming Hub with 144Hz refresh rate. SmartThings integrated.',
    specs: { Brand: 'Samsung', Model: 'S95D', Size: '65"', Resolution: '4K OLED', 'Refresh Rate': '144Hz', HDR: 'Dolby Vision' },
    badges: ['deal', 'hot'],
    qty: 6,
    createdAt: Date.now() - 86400000
  },
  {
    id: 'p8',
    title: 'Rolex Submariner Date 126610LN — Box & Papers',
    price: 14200.00,
    category: 'collectibles',
    condition: 'used',
    type: 'buy-now',
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844e49?w=500&h=500&fit=crop',
    images: ['https://images.unsplash.com/photo-1523170335258-f5ed11844e49?w=800&h=800&fit=crop'],
    rating: 5.0,
    reviews: 12,
    seller: { name: 'Luxury Timepieces', feedback: 100, sales: 156, member: '2014' },
    shipping: 0,
    shipTime: 1,
    description: '2023 Rolex Submariner Date with black dial and bezel. Complete set with box, papers, and warranty card. Unworn condition — purchased but never worn. Verified authentic.',
    specs: { Brand: 'Rolex', Model: 'Submariner Date 126610LN', Movement: 'Automatic', 'Case Size': '41mm', Material: 'Oystersteel', Year: '2023' },
    badges: ['hot'],
    qty: 1,
    createdAt: Date.now() - 86400000 * 7
  },
  {
    id: 'p9',
    title: 'Patagonia Nano Puff Jacket — Men\'s Large, Forge Grey',
    price: 149.00,
    originalPrice: 249.00,
    category: 'fashion',
    condition: 'new',
    type: 'buy-now',
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784f?w=500&h=500&fit=crop',
    images: ['https://images.unsplash.com/photo-1544022613-e87ca75a784f?w=800&h=800&fit=crop'],
    rating: 4.8,
    reviews: 723,
    seller: { name: 'Outdoor Gear Direct', feedback: 99.1, sales: 4500, member: '2019' },
    shipping: 8.99,
    shipTime: 2,
    description: 'Warm, windproof, and water-resistant. 60-g PrimaLoft Gold Insulation Eco. Fair Trade Certified sewn. Packable into chest pocket. New with tags.',
    specs: { Brand: 'Patagonia', Model: 'Nano Puff', Size: 'Large', Color: 'Forge Grey', Insulation: 'PrimaLoft Gold' },
    badges: ['deal'],
    qty: 20,
    createdAt: Date.now() - 86400000 * 2
  },
  {
    id: 'p10',
    title: 'PlayStation 5 Pro Console — 2TB, Disc Edition',
    price: 649.99,
    category: 'electronics',
    condition: 'new',
    type: 'buy-now',
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=500&h=500&fit=crop',
    images: ['https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800&h=800&fit=crop'],
    rating: 4.9,
    reviews: 1890,
    seller: { name: 'GameZone Official', feedback: 99.4, sales: 9800, member: '2017' },
    shipping: 0,
    shipTime: 1,
    description: 'PlayStation 5 Pro with enhanced GPU for 4K gaming at 60fps+. 2TB SSD storage. Ray tracing support. Includes DualSense wireless controller.',
    specs: { Brand: 'Sony', Model: 'PS5 Pro', Storage: '2TB SSD', Edition: 'Disc', Resolution: 'Up to 8K' },
    badges: ['hot', 'new'],
    qty: 25,
    createdAt: Date.now()
  },
  {
    id: 'p11',
    title: 'Weber Genesis E-325 Gas Grill — 3 Burner',
    price: 899.00,
    originalPrice: 1099.00,
    category: 'home',
    condition: 'new',
    type: 'buy-now',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&h=500&fit=crop',
    images: ['https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=800&fit=crop'],
    rating: 4.6,
    reviews: 334,
    seller: { name: 'BBQ Masters', feedback: 98.2, sales: 1200, member: '2020' },
    shipping: 79.99,
    shipTime: 5,
    description: 'Premium 3-burner gas grill with 669 sq in cooking area. PureBlu burner system for even heat. Side burner included. Built-in thermometer.',
    specs: { Brand: 'Weber', Model: 'Genesis E-325', Burners: '3 + Side', 'Cooking Area': '669 sq in', Fuel: 'Propane' },
    badges: ['deal'],
    qty: 4,
    createdAt: Date.now() - 86400000 * 8
  },
  {
    id: 'p12',
    title: 'Wilson Pro Staff RF97 Autograph Tennis Racket',
    price: 249.99,
    category: 'sports',
    condition: 'new',
    type: 'buy-now',
    image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=500&h=500&fit=crop',
    images: ['https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800&h=800&fit=crop'],
    rating: 4.7,
    reviews: 189,
    seller: { name: 'Pro Tennis Shop', feedback: 99.0, sales: 2100, member: '2018' },
    shipping: 14.99,
    shipTime: 2,
    description: 'Roger Federer signature racket. 97 sq in head size, 340g unstrung. Braided graphite and Kevlar construction. Spin Effect technology.',
    specs: { Brand: 'Wilson', Model: 'Pro Staff RF97', 'Head Size': '97 sq in', Weight: '340g', Grip: '4 3/8' },
    badges: [],
    qty: 10,
    createdAt: Date.now() - 86400000 * 4
  }
];

const ProductStore = {
  STORAGE_KEY: 'tradevault_products',
  USER_KEY: 'tradevault_user_listings',

  getAll() {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    const userListings = this.getUserListings();
    const defaults = stored ? JSON.parse(stored) : DEFAULT_PRODUCTS;
    if (!stored) {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(DEFAULT_PRODUCTS));
    }
    const defaultIds = new Set(defaults.map(p => p.id));
    const uniqueUser = userListings.filter(p => !defaultIds.has(p.id));
    return [...defaults, ...uniqueUser];
  },

  getById(id) {
    return this.getAll().find(p => p.id === id);
  },

  getUserListings() {
    return JSON.parse(localStorage.getItem(this.USER_KEY) || '[]');
  },

  addUserListing(product) {
    const listings = this.getUserListings();
    listings.unshift(product);
    localStorage.setItem(this.USER_KEY, JSON.stringify(listings));
    return product;
  },

  removeUserListing(id) {
    const listings = this.getUserListings().filter(p => p.id !== id);
    localStorage.setItem(this.USER_KEY, JSON.stringify(listings));
  },

  getCatalog() {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) return JSON.parse(stored);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(DEFAULT_PRODUCTS));
    return [...DEFAULT_PRODUCTS];
  },

  saveCatalog(products) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(products));
  },

  updateProduct(id, updates) {
    const userListings = this.getUserListings();
    const userIdx = userListings.findIndex(p => p.id === id);
    if (userIdx >= 0) {
      userListings[userIdx] = { ...userListings[userIdx], ...updates };
      localStorage.setItem(this.USER_KEY, JSON.stringify(userListings));
      return userListings[userIdx];
    }
    const catalog = this.getCatalog();
    const catIdx = catalog.findIndex(p => p.id === id);
    if (catIdx >= 0) {
      catalog[catIdx] = { ...catalog[catIdx], ...updates };
      this.saveCatalog(catalog);
      return catalog[catIdx];
    }
    return null;
  },

  deleteProduct(id) {
    const userListings = this.getUserListings();
    if (userListings.some(p => p.id === id)) {
      this.removeUserListing(id);
      return true;
    }
    const catalog = this.getCatalog().filter(p => p.id !== id);
    this.saveCatalog(catalog);
    return true;
  },

  getStats() {
    const all = this.getAll();
    const userListings = this.getUserListings();
    const orders = typeof OrderStore !== 'undefined' ? OrderStore.getStats() : { count: 0, revenue: 0 };
    const cartItems = typeof Cart !== 'undefined' ? Cart.getCount() : 0;

    const byCategory = {};
    Object.keys(CATEGORIES).forEach(k => { byCategory[k] = 0; });
    all.forEach(p => { if (byCategory[p.category] !== undefined) byCategory[p.category]++; });

    const totalInventory = all.reduce((s, p) => s + (p.qty || 1), 0);
    const catalogValue = all.reduce((s, p) => s + p.price * (p.qty || 1), 0);
    const avgPrice = all.length ? catalogValue / all.length : 0;

    return {
      totalProducts: all.length,
      userListings: userListings.length,
      catalogProducts: this.getCatalog().length,
      auctions: all.filter(p => p.type === 'auction').length,
      buyNow: all.filter(p => p.type === 'buy-now').length,
      deals: all.filter(p => p.originalPrice || p.badges?.includes('deal')).length,
      byCategory,
      totalInventory,
      catalogValue,
      avgPrice,
      orders: orders.count,
      revenue: orders.revenue,
      cartItems
    };
  },

  isUserListing(id) {
    return this.getUserListings().some(p => p.id === id);
  },

  search(query, filters = {}) {
    let results = this.getAll();

    if (query) {
      const q = query.toLowerCase();
      results = results.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
      );
    }

    if (filters.category && filters.category !== 'all') {
      results = results.filter(p => p.category === filters.category);
    }

    if (filters.types && filters.types.length) {
      results = results.filter(p => filters.types.includes(p.type));
    }

    if (filters.conditions && filters.conditions.length) {
      results = results.filter(p => filters.conditions.includes(p.condition));
    }

    if (filters.minPrice != null) {
      results = results.filter(p => p.price >= filters.minPrice);
    }

    if (filters.maxPrice != null) {
      results = results.filter(p => p.price <= filters.maxPrice);
    }

    if (filters.minRating) {
      results = results.filter(p => p.rating >= filters.minRating);
    }

    if (filters.type === 'auction') {
      results = results.filter(p => p.type === 'auction');
    } else if (filters.type === 'buy-now') {
      results = results.filter(p => p.type === 'buy-now');
    } else if (filters.type === 'new') {
      const weekAgo = Date.now() - 86400000 * 7;
      results = results.filter(p => p.createdAt >= weekAgo);
    }

    return results;
  },

  sort(products, sortBy) {
    const sorted = [...products];
    switch (sortBy) {
      case 'price-low': return sorted.sort((a, b) => a.price - b.price);
      case 'price-high': return sorted.sort((a, b) => b.price - a.price);
      case 'newest': return sorted.sort((a, b) => b.createdAt - a.createdAt);
      case 'rating': return sorted.sort((a, b) => b.rating - a.rating);
      default: return sorted;
    }
  },

  getDeals() {
    return this.getAll().filter(p => p.originalPrice || p.badges?.includes('deal')).slice(0, 4);
  },

  getRelated(product, limit = 4) {
    return this.getAll()
      .filter(p => p.id !== product.id && p.category === product.category)
      .slice(0, limit);
  },

  generateId() {
    return 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  },

  formatPrice(price) {
    return '$' + price.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
};

if (typeof module !== 'undefined') module.exports = { ProductStore, CATEGORIES, DEFAULT_PRODUCTS };
