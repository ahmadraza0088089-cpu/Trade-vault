const App = {
  init() {
    if (this.detectPage() === 'dashboard') return;

    this.injectSharedHeader();
    this.injectSharedFooter();
    this.initScrollEffects();
    this.initRevealAnimations();
    this.init3DTilt();
    this.initMobileNav();
    this.initSearch();
    Cart.updateBadge();

    const page = document.body.dataset.page || this.detectPage();
    switch (page) {
      case 'home': this.initHome(); break;
    }
  },

  detectPage() {
    const path = location.pathname.split('/').pop() || 'index.html';
    if (path.includes('shop')) return 'shop';
    if (path.includes('sell')) return 'sell';
    if (path.includes('product')) return 'product';
    if (path.includes('cart')) return 'cart';
    if (path.includes('dashboard')) return 'dashboard';
    return 'home';
  },

  injectSharedHeader() {
    const header = document.getElementById('siteHeader');
    if (!header || header.querySelector('.logo')) return;

    header.innerHTML = `
      <div class="header-top">
        <div class="container header-top-inner">
          <span class="header-promo">Free shipping on orders over $49 · Seller protection included</span>
          <div class="header-top-links">
            <a href="sell.html">Start Selling</a>
            <a href="dashboard.html">Admin Dashboard</a>
            <a href="#">Help</a>
            <a href="#">Track Order</a>
          </div>
        </div>
      </div>
      <div class="container header-main">
        <a href="index.html" class="logo">
          <span class="logo-mark">TV</span>
          <span class="logo-text">TradeVault</span>
        </a>
        <form class="search-bar" id="searchForm" role="search">
          <select class="search-category" aria-label="Search category">
            <option value="all">All Categories</option>
            <option value="electronics">Electronics</option>
            <option value="fashion">Fashion</option>
            <option value="home">Home & Garden</option>
            <option value="sports">Sports</option>
            <option value="collectibles">Collectibles</option>
          </select>
          <input type="search" id="searchInput" placeholder="Search 2 million+ listings..." autocomplete="off">
          <button type="submit" aria-label="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
          </button>
        </form>
        <nav class="header-actions">
          <a href="#" class="header-action">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <span>Account</span>
          </a>
          <a href="cart.html" class="header-action cart-link">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>
            <span>Cart</span>
            <em class="cart-badge" id="cartBadge">0</em>
          </a>
        </nav>
      </div>
      <nav class="header-nav">
        <div class="container header-nav-inner">
          <button class="nav-hamburger" id="navToggle" aria-label="Menu">
            <span></span><span></span><span></span>
          </button>
          <ul class="nav-links" id="navLinks">
            <li><a href="shop.html">Shop All</a></li>
            <li><a href="shop.html?cat=electronics">Electronics</a></li>
            <li><a href="shop.html?cat=fashion">Fashion</a></li>
            <li><a href="shop.html?cat=home">Home</a></li>
            <li><a href="shop.html?cat=sports">Sports</a></li>
            <li><a href="shop.html?cat=collectibles">Collectibles</a></li>
            <li><a href="sell.html" class="nav-sell">Sell on TradeVault</a></li>
          </ul>
        </div>
      </nav>
    `;

    this.initSearch();
    this.initMobileNav();
    Cart.updateBadge();
  },

  injectSharedFooter() {
    const footer = document.querySelector('.site-footer');
    if (!footer || footer.querySelector('.footer-brand')) return;

    footer.innerHTML = `
      <div class="container footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="logo">
            <span class="logo-mark">TV</span>
            <span class="logo-text">TradeVault</span>
          </a>
          <p>The marketplace where deals happen. Built for buyers who know value and sellers who mean business.</p>
        </div>
        <div class="footer-col">
          <h4>Buy</h4>
          <a href="shop.html">All Listings</a>
          <a href="shop.html?cat=electronics">Electronics</a>
          <a href="shop.html?cat=fashion">Fashion</a>
          <a href="#">Daily Deals</a>
        </div>
        <div class="footer-col">
          <h4>Sell</h4>
          <a href="sell.html">Start Selling</a>
          <a href="dashboard.html">Admin Dashboard</a>
          <a href="#">Seller Hub</a>
          <a href="#">Fees & Pricing</a>
          <a href="#">Shipping Tools</a>
        </div>
        <div class="footer-col">
          <h4>Support</h4>
          <a href="#">Help Center</a>
          <a href="#">Contact Us</a>
          <a href="#">Returns</a>
          <a href="#">Safety Center</a>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="container footer-bottom-inner">
          <span>© 2026 TradeVault Inc. All rights reserved.</span>
          <div class="footer-legal">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    `;
  },

  initScrollEffects() {
    const header = document.getElementById('siteHeader');
    const progress = document.createElement('div');
    progress.className = 'scroll-progress';
    document.body.prepend(progress);

    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (scrollTop / docHeight * 100) + '%';
      header?.classList.toggle('scrolled', scrollTop > 60);
    }, { passive: true });
  },

  initRevealAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal, .stagger-children').forEach(el => observer.observe(el));
  },

  init3DTilt() {
    document.querySelectorAll('[data-tilt]').forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateZ(20px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });

    document.addEventListener('mousemove', (e) => {
      const scene = document.getElementById('heroScene');
      if (!scene) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 10;
      const y = (e.clientY / window.innerHeight - 0.5) * 10;
      scene.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
    });
  },

  initMobileNav() {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    toggle?.addEventListener('click', () => links?.classList.toggle('open'));
  },

  initSearch() {
    const form = document.getElementById('searchForm');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = document.getElementById('searchInput')?.value.trim();
      const cat = form.querySelector('.search-category')?.value;
      let url = 'shop.html?';
      if (query) url += 'q=' + encodeURIComponent(query);
      if (cat && cat !== 'all') url += (query ? '&' : '') + 'cat=' + cat;
      location.href = url;
    });
  },

  initHome() {
    this.renderCategories();
    this.renderDeals();
    this.renderFeatured();
    this.initDealTimer();
    this.initHomeFilters();
  },

  renderCategories() {
    const grid = document.getElementById('categoryGrid');
    if (!grid) return;

    grid.className = 'category-grid stagger-children reveal';
    grid.innerHTML = Object.entries(CATEGORIES).map(([key, cat]) => `
      <a href="shop.html?cat=${key}" class="category-card">
        <img src="${cat.image}" alt="${cat.name}" loading="lazy">
        <span>${cat.name}</span>
        <em>${cat.count}</em>
      </a>
    `).join('');
  },

  renderDeals() {
    const grid = document.getElementById('dealsGrid');
    if (!grid) return;
    const deals = ProductStore.getDeals();
    grid.innerHTML = deals.map(p => this.productCardHTML(p, true)).join('');
    this.bindProductCards(grid);
  },

  renderFeatured(filter = 'all') {
    const grid = document.getElementById('featuredGrid');
    if (!grid) return;

    let products = ProductStore.getAll();
    if (filter === 'auction') products = products.filter(p => p.type === 'auction');
    else if (filter === 'buy-now') products = products.filter(p => p.type === 'buy-now');
    else if (filter === 'new') {
      const weekAgo = Date.now() - 86400000 * 7;
      products = products.filter(p => p.createdAt >= weekAgo);
    }

    grid.innerHTML = products.slice(0, 8).map(p => this.productCardHTML(p)).join('');
    this.bindProductCards(grid);
  },

  initHomeFilters() {
    document.querySelectorAll('#homeFilterTabs .tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('#homeFilterTabs .tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        this.renderFeatured(tab.dataset.filter);
      });
    });
  },

  initDealTimer() {
    const endTime = Date.now() + 86400000 * 0.24;
    const update = () => {
      const diff = Math.max(0, endTime - Date.now());
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      const elH = document.getElementById('timerH');
      const elM = document.getElementById('timerM');
      const elS = document.getElementById('timerS');
      if (elH) elH.textContent = String(h).padStart(2, '0');
      if (elM) elM.textContent = String(m).padStart(2, '0');
      if (elS) elS.textContent = String(s).padStart(2, '0');
    };
    update();
    setInterval(update, 1000);
  },

  productCardHTML(product, isDeal = false) {
    const badges = (product.badges || []).map(b => {
      const labels = { deal: 'Deal', hot: 'Hot', new: 'New', auction: 'Auction' };
      return `<span class="tag tag-${b}">${labels[b] || b}</span>`;
    }).join('');

    if (product.type === 'auction' && !product.badges?.includes('auction')) {
      badges += '<span class="tag tag-auction">Auction</span>';
    }

    const stars = '★'.repeat(Math.floor(product.rating)) + (product.rating % 1 >= 0.5 ? '½' : '');

    return `
      <article class="product-card ${isDeal ? 'deal-card' : ''}" data-id="${product.id}">
        <div class="product-card-image">
          <img src="${product.image}" alt="${product.title}" loading="lazy">
          <div class="product-card-badges">${badges}</div>
          <button class="product-card-wishlist" aria-label="Add to wishlist" onclick="event.stopPropagation()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
          </button>
        </div>
        <div class="product-card-body">
          <h3 class="product-card-title">${product.title}</h3>
          <div class="product-card-price">
            ${ProductStore.formatPrice(product.price)}
            ${product.originalPrice ? `<span class="was">${ProductStore.formatPrice(product.originalPrice)}</span>` : ''}
          </div>
          <div class="product-card-meta">
            <span class="product-card-rating"><span class="stars">${stars}</span> (${product.reviews})</span>
            <span>${product.shipping === 0 ? 'Free ship' : '+' + ProductStore.formatPrice(product.shipping)}</span>
          </div>
          <div class="product-card-actions">
            <button class="btn btn-primary add-cart-btn" data-id="${product.id}">Add to Cart</button>
            <button class="btn btn-ghost view-btn" data-id="${product.id}">View</button>
          </div>
        </div>
      </article>
    `;
  },

  bindProductCards(container) {
    container.querySelectorAll('.product-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.add-cart-btn') || e.target.closest('.product-card-wishlist')) return;
        location.href = 'product.html?id=' + card.dataset.id;
      });

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `translateY(-6px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    container.querySelectorAll('.add-cart-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (Cart.add(btn.dataset.id)) {
          this.showToast('Added to cart!', 'success');
          const badge = document.getElementById('cartBadge');
          badge?.classList.add('pop');
          setTimeout(() => badge?.classList.remove('pop'), 350);
        }
      });
    });

    container.querySelectorAll('.view-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        location.href = 'product.html?id=' + btn.dataset.id;
      });
    });

    container.querySelectorAll('.product-card-wishlist').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        btn.classList.toggle('wishlisted');
        App.showToast(btn.classList.contains('wishlisted') ? 'Added to watchlist' : 'Removed from watchlist', 'success');
      });
    });
  },

  showToast(message, type = 'success') {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast ' + type;
    toast.innerHTML = `<span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  },

  renderStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - (half ? 1 : 0));
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());

if (typeof module !== 'undefined') module.exports = { App };
