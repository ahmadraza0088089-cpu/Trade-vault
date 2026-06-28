const Dashboard = {
  AUTH_KEY: 'tradevault_admin_auth',
  PASS_KEY: 'tradevault_admin_pass',
  SETTINGS_KEY: 'tradevault_settings',
  DEFAULT_PASS: 'admin123',
  editingId: null,

  init() {
    this.bindLogin();
    if (this.isAuthenticated()) {
      this.showDashboard();
    }
  },

  getPassword() {
    return localStorage.getItem(this.PASS_KEY) || this.DEFAULT_PASS;
  },

  isAuthenticated() {
    return sessionStorage.getItem(this.AUTH_KEY) === 'true';
  },

  bindLogin() {
    document.getElementById('loginForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const pass = document.getElementById('loginPassword').value;
      if (pass === this.getPassword()) {
        sessionStorage.setItem(this.AUTH_KEY, 'true');
        this.showDashboard();
      } else {
        this.toast('Incorrect password', 'error');
      }
    });

    document.getElementById('logoutBtn')?.addEventListener('click', () => {
      sessionStorage.removeItem(this.AUTH_KEY);
      document.getElementById('dashboardApp').classList.add('hidden');
      document.getElementById('loginScreen').classList.remove('hidden');
      document.getElementById('loginPassword').value = '';
    });
  },

  showDashboard() {
    document.getElementById('loginScreen').classList.add('hidden');
    document.getElementById('dashboardApp').classList.remove('hidden');
    this.bindNavigation();
    this.bindProductForm();
    this.bindSettings();
    this.bindToolbar();
    this.showPanel('overview');
  },

  bindNavigation() {
    document.querySelectorAll('.dash-nav-item').forEach(btn => {
      btn.addEventListener('click', () => this.showPanel(btn.dataset.panel));
    });

    document.getElementById('quickAddBtn')?.addEventListener('click', () => this.showPanel('add-product'));
    document.getElementById('cancelEditBtn')?.addEventListener('click', () => this.resetProductForm());

    document.querySelectorAll('[data-goto]').forEach(btn => {
      btn.addEventListener('click', () => this.showPanel(btn.dataset.goto));
    });

    document.getElementById('sidebarToggle')?.addEventListener('click', () => {
      document.getElementById('dashSidebar').classList.toggle('open');
    });
  },

  showPanel(panel) {
    document.querySelectorAll('.dash-nav-item').forEach(b => {
      b.classList.toggle('active', b.dataset.panel === panel);
    });
    document.querySelectorAll('.dash-panel').forEach(p => p.classList.remove('active'));
    document.getElementById('panel-' + panel)?.classList.add('active');

    const titles = {
      overview: ['Overview', 'Your store at a glance'],
      products: ['All Products', 'Manage your product catalog'],
      'add-product': ['Add Product', 'List a new item on your store'],
      orders: ['Orders', 'Track customer purchases'],
      analytics: ['Analytics', 'Store performance & insights'],
      settings: ['Settings', 'Configure your store']
    };

    const [title, sub] = titles[panel] || ['Dashboard', ''];
    document.getElementById('panelTitle').textContent = title;
    document.getElementById('panelSubtitle').textContent = sub;

    if (panel === 'overview') this.renderOverview();
    else if (panel === 'products') this.renderProducts();
    else if (panel === 'orders') this.renderOrders();
    else if (panel === 'analytics') this.renderAnalytics();
    else if (panel === 'settings') this.loadSettings();

    document.getElementById('dashSidebar')?.classList.remove('open');
  },

  renderOverview() {
    const stats = ProductStore.getStats();

    document.getElementById('statGrid').innerHTML = `
      ${this.statCard('Total Products', stats.totalProducts, 'amber', '📦')}
      ${this.statCard('Total Orders', stats.orders, 'green', '🛒')}
      ${this.statCard('Revenue', ProductStore.formatPrice(stats.revenue), 'cyan', '💰')}
      ${this.statCard('Inventory Value', ProductStore.formatPrice(stats.catalogValue), 'amber', '📊')}
      ${this.statCard('Your Listings', stats.userListings, 'cyan', '🏷️')}
      ${this.statCard('Items in Cart', stats.cartItems, 'red', '🛍️')}
      ${this.statCard('Auctions Live', stats.auctions, 'amber', '🔨')}
      ${this.statCard('Avg. Price', ProductStore.formatPrice(stats.avgPrice), 'green', '💵')}
    `;

    const orders = OrderStore.getAll().slice(0, 5);
    const recentOrdersEl = document.getElementById('recentOrders');
    if (orders.length === 0) {
      recentOrdersEl.innerHTML = '<div class="empty-dash"><p>No orders yet</p></div>';
    } else {
      recentOrdersEl.innerHTML = orders.map(o => `
        <div class="recent-order-item">
          <div>
            <div class="recent-order-id">${o.id}</div>
            <div class="recent-order-meta">${o.items.length} item(s) · ${this.formatDate(o.createdAt)}</div>
          </div>
          <strong>${ProductStore.formatPrice(o.total)}</strong>
        </div>
      `).join('');
    }

    const catEl = document.getElementById('categoryBreakdown');
    catEl.innerHTML = Object.entries(stats.byCategory).map(([key, count]) => `
      <div class="cat-breakdown-item">
        <span>${CATEGORIES[key]?.name || key}</span>
        <span>${count}</span>
      </div>
    `).join('');

    const recent = ProductStore.sort(ProductStore.getAll(), 'newest').slice(0, 5);
    const tbody = document.querySelector('#recentProductsTable tbody');
    tbody.innerHTML = recent.map(p => this.productRowHTML(p, false)).join('');
  },

  statCard(label, value, color, icon) {
    return `
      <div class="stat-card">
        <div class="stat-card-icon ${color}">${icon}</div>
        <div class="stat-card-value">${value}</div>
        <div class="stat-card-label">${label}</div>
      </div>
    `;
  },

  renderProducts() {
    const query = document.getElementById('productSearch')?.value.toLowerCase() || '';
    const cat = document.getElementById('productFilterCat')?.value || 'all';
    const type = document.getElementById('productFilterType')?.value || 'all';

    let products = ProductStore.getAll();
    if (query) products = products.filter(p => p.title.toLowerCase().includes(query));
    if (cat !== 'all') products = products.filter(p => p.category === cat);
    if (type !== 'all') products = products.filter(p => p.type === type);

    const tbody = document.getElementById('productsTableBody');
    if (products.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" class="empty-dash">No products found</td></tr>';
      return;
    }

    tbody.innerHTML = products.map(p => this.productRowHTML(p, true)).join('');
    this.bindProductActions();
  },

  productRowHTML(p, showActions) {
    const isUser = ProductStore.isUserListing(p.id);
    const actions = showActions ? `
      <td>
        <div class="table-actions">
          <button class="table-btn" title="View on store" onclick="window.open('product.html?id=${p.id}','_blank')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/></svg>
          </button>
          <button class="table-btn" title="Edit" data-edit="${p.id}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.12 2.12 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button class="table-btn danger" title="Delete" data-delete="${p.id}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
          </button>
        </div>
      </td>
    ` : '';

    return `
      <tr>
        <td>
          <div class="product-cell">
            <img src="${p.image}" alt="">
            <span>${p.title}</span>
          </div>
        </td>
        <td>${CATEGORIES[p.category]?.name || p.category}</td>
        <td><strong>${ProductStore.formatPrice(p.price)}</strong></td>
        <td>${p.type === 'auction' ? 'Auction' : 'Buy It Now'}</td>
        <td>${p.qty || 1}</td>
        ${showActions ? `<td><span class="table-badge ${isUser ? 'user' : 'catalog'}">${isUser ? 'Your listing' : 'Catalog'}</span></td>` : ''}
        ${actions}
      </tr>
    `;
  },

  bindProductActions() {
    document.querySelectorAll('[data-edit]').forEach(btn => {
      btn.addEventListener('click', () => this.editProduct(btn.dataset.edit));
    });
    document.querySelectorAll('[data-delete]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (confirm('Delete this product permanently?')) {
          ProductStore.deleteProduct(btn.dataset.delete);
          this.toast('Product deleted', 'success');
          this.renderProducts();
        }
      });
    });
  },

  bindToolbar() {
    ['productSearch', 'productFilterCat', 'productFilterType'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => {
        if (document.getElementById('panel-products').classList.contains('active')) {
          this.renderProducts();
        }
      });
      document.getElementById(id)?.addEventListener('change', () => {
        if (document.getElementById('panel-products').classList.contains('active')) {
          this.renderProducts();
        }
      });
    });
  },

  bindProductForm() {
    document.getElementById('dashProductForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.saveProduct();
    });
  },

  saveProduct() {
    const badges = [...document.querySelectorAll('.dash-badge-check:checked')].map(c => c.value);
    const type = document.getElementById('dashType').value;
    if (type === 'auction' && !badges.includes('auction')) badges.push('auction');

    const data = {
      title: document.getElementById('dashTitle').value.trim(),
      price: parseFloat(document.getElementById('dashPrice').value),
      category: document.getElementById('dashCategory').value,
      condition: document.getElementById('dashCondition').value,
      type,
      qty: parseInt(document.getElementById('dashQty').value) || 1,
      shipping: parseFloat(document.getElementById('dashShipping').value) || 0,
      rating: parseFloat(document.getElementById('dashRating').value) || 0,
      reviews: parseInt(document.getElementById('dashReviews').value) || 0,
      image: document.getElementById('dashImage').value.trim(),
      images: [document.getElementById('dashImage').value.trim()],
      description: document.getElementById('dashDesc').value.trim(),
      badges,
      shipTime: 2,
      seller: { name: 'Admin Store', feedback: 100, sales: 0, member: '2026' },
      specs: {
        Category: CATEGORIES[document.getElementById('dashCategory').value]?.name || '',
        Condition: document.getElementById('dashCondition').value
      }
    };

    const originalPrice = parseFloat(document.getElementById('dashOriginalPrice').value);
    if (originalPrice > data.price) data.originalPrice = originalPrice;

    if (this.editingId) {
      ProductStore.updateProduct(this.editingId, data);
      this.toast('Product updated successfully', 'success');
    } else {
      data.id = ProductStore.generateId();
      data.createdAt = Date.now();
      data.isUserListing = true;
      if (type === 'auction') {
        data.auctionEnds = Date.now() + 86400000 * 7;
        data.bids = 0;
      }
      ProductStore.addUserListing(data);
      this.toast('Product added successfully', 'success');
    }

    this.resetProductForm();
    this.showPanel('products');
  },

  editProduct(id) {
    const p = ProductStore.getById(id);
    if (!p) return;

    this.editingId = id;
    document.getElementById('productFormTitle').textContent = 'Edit Product';
    document.getElementById('saveProductBtn').textContent = 'Update Product';
    document.getElementById('cancelEditBtn').classList.remove('hidden');
    document.getElementById('editProductId').value = id;

    document.getElementById('dashTitle').value = p.title;
    document.getElementById('dashPrice').value = p.price;
    document.getElementById('dashCategory').value = p.category;
    document.getElementById('dashCondition').value = p.condition;
    document.getElementById('dashType').value = p.type;
    document.getElementById('dashQty').value = p.qty || 1;
    document.getElementById('dashShipping').value = p.shipping || 0;
    document.getElementById('dashRating').value = p.rating || 0;
    document.getElementById('dashReviews').value = p.reviews || 0;
    document.getElementById('dashImage').value = p.image;
    document.getElementById('dashDesc').value = p.description || '';
    document.getElementById('dashOriginalPrice').value = p.originalPrice || '';

    document.querySelectorAll('.dash-badge-check').forEach(c => {
      c.checked = (p.badges || []).includes(c.value);
    });

    this.showPanel('add-product');
  },

  resetProductForm() {
    this.editingId = null;
    document.getElementById('dashProductForm')?.reset();
    document.getElementById('editProductId').value = '';
    document.getElementById('productFormTitle').textContent = 'Add New Product';
    document.getElementById('saveProductBtn').textContent = 'Save Product';
    document.getElementById('cancelEditBtn')?.classList.add('hidden');
    document.getElementById('dashRating').value = '4.5';
    document.getElementById('dashQty').value = '1';
    document.getElementById('dashShipping').value = '0';
  },

  renderOrders() {
    const orders = OrderStore.getAll();
    const stats = OrderStore.getStats();

    document.getElementById('orderStats').innerHTML = `
      ${this.statCard('Total Orders', stats.count, 'green', '📋')}
      ${this.statCard('Total Revenue', ProductStore.formatPrice(stats.revenue), 'amber', '💰')}
      ${this.statCard('Avg. Order', stats.count ? ProductStore.formatPrice(stats.revenue / stats.count) : '$0.00', 'cyan', '📈')}
    `;

    const tbody = document.getElementById('ordersTableBody');
    const empty = document.getElementById('emptyOrders');

    if (orders.length === 0) {
      tbody.innerHTML = '';
      empty?.classList.remove('hidden');
      return;
    }

    empty?.classList.add('hidden');
    tbody.innerHTML = orders.map(o => `
      <tr>
        <td><span class="recent-order-id">${o.id}</span></td>
        <td>${o.customer?.email || o.customer?.firstName || 'Guest'}</td>
        <td>${o.items.length} item(s)</td>
        <td><strong>${ProductStore.formatPrice(o.total)}</strong></td>
        <td>${this.formatDate(o.createdAt)}</td>
        <td>
          <button class="table-btn" data-order="${o.id}" title="View details">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('[data-order]').forEach(btn => {
      btn.addEventListener('click', () => this.showOrderDetail(btn.dataset.order));
    });
  },

  showOrderDetail(orderId) {
    const order = OrderStore.getAll().find(o => o.id === orderId);
    if (!order) return;

    document.getElementById('orderDetailContent').innerHTML = `
      <p><strong>Order:</strong> ${order.id}</p>
      <p><strong>Date:</strong> ${this.formatDate(order.createdAt)}</p>
      <p><strong>Customer:</strong> ${order.customer?.email || 'N/A'}</p>
      <div class="order-detail-items">
        ${order.items.map(i => `
          <div class="order-detail-item">
            <img src="${i.image}" alt="">
            <div>
              <div>${i.title}</div>
              <div style="color:var(--text-muted);font-size:0.82rem">Qty: ${i.qty} × ${ProductStore.formatPrice(i.price)}</div>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="order-detail-total">
        <span>Total</span>
        <span>${ProductStore.formatPrice(order.total)}</span>
      </div>
    `;

    document.getElementById('orderDetailModal').classList.remove('hidden');
    document.getElementById('closeOrderModal').onclick = () => {
      document.getElementById('orderDetailModal').classList.add('hidden');
    };
  },

  renderAnalytics() {
    const stats = ProductStore.getStats();
    const all = ProductStore.getAll();

    document.getElementById('analyticsStats').innerHTML = `
      ${this.statCard('Total Listings', stats.totalProducts, 'amber', '📦')}
      ${this.statCard('Buy It Now', stats.buyNow, 'green', '🏷️')}
      ${this.statCard('Active Auctions', stats.auctions, 'cyan', '🔨')}
      ${this.statCard('Deal Items', stats.deals, 'red', '🔥')}
    `;

    const maxCat = Math.max(...Object.values(stats.byCategory), 1);
    document.getElementById('categoryChart').innerHTML = Object.entries(stats.byCategory).map(([key, count]) => `
      <div class="bar-row">
        <span class="bar-label">${CATEGORIES[key]?.name || key}</span>
        <div class="bar-track">
          <div class="bar-fill" style="width:${(count / maxCat) * 100}%">${count}</div>
        </div>
      </div>
    `).join('');

    const total = stats.buyNow + stats.auctions || 1;
    document.getElementById('typeChart').innerHTML = `
      <div class="donut-row">
        <span class="donut-label">Buy It Now</span>
        <div class="donut-bar"><div class="donut-fill buy" style="width:${(stats.buyNow / total) * 100}%"></div></div>
        <span class="donut-value">${stats.buyNow}</span>
      </div>
      <div class="donut-row">
        <span class="donut-label">Auctions</span>
        <div class="donut-bar"><div class="donut-fill auction" style="width:${(stats.auctions / total) * 100}%"></div></div>
        <span class="donut-value">${stats.auctions}</span>
      </div>
      <div class="donut-row">
        <span class="donut-label">Deals</span>
        <div class="donut-bar"><div class="donut-fill deal" style="width:${(stats.deals / total) * 100}%"></div></div>
        <span class="donut-value">${stats.deals}</span>
      </div>
    `;

    const valueByCat = {};
    Object.keys(CATEGORIES).forEach(k => { valueByCat[k] = 0; });
    all.forEach(p => {
      valueByCat[p.category] = (valueByCat[p.category] || 0) + p.price * (p.qty || 1);
    });
    const maxVal = Math.max(...Object.values(valueByCat), 1);

    document.getElementById('valueChart').innerHTML = Object.entries(valueByCat).map(([key, val]) => `
      <div class="bar-row">
        <span class="bar-label">${CATEGORIES[key]?.name || key}</span>
        <div class="bar-track">
          <div class="bar-fill" style="width:${(val / maxVal) * 100}%">${ProductStore.formatPrice(val)}</div>
        </div>
      </div>
    `).join('');
  },

  loadSettings() {
    const settings = JSON.parse(localStorage.getItem(this.SETTINGS_KEY) || '{}');
    document.getElementById('storePromo').value = settings.promo || 'Free shipping on orders over $49 · Seller protection included';
    document.getElementById('storeName').value = settings.storeName || 'TradeVault';
  },

  bindSettings() {
    document.getElementById('settingsForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const settings = {
        promo: document.getElementById('storePromo').value,
        storeName: document.getElementById('storeName').value
      };
      localStorage.setItem(this.SETTINGS_KEY, JSON.stringify(settings));
      this.toast('Settings saved', 'success');
    });

    document.getElementById('passwordForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const pass = document.getElementById('newPassword').value;
      const confirm = document.getElementById('confirmPassword').value;
      if (pass.length < 6) {
        this.toast('Password must be at least 6 characters', 'error');
        return;
      }
      if (pass !== confirm) {
        this.toast('Passwords do not match', 'error');
        return;
      }
      localStorage.setItem(this.PASS_KEY, pass);
      document.getElementById('passwordForm').reset();
      this.toast('Password updated', 'success');
    });

    document.getElementById('resetProductsBtn')?.addEventListener('click', () => {
      if (confirm('Reset all catalog products to defaults? Your listings will be kept.')) {
        localStorage.setItem(ProductStore.STORAGE_KEY, JSON.stringify(DEFAULT_PRODUCTS));
        this.toast('Catalog reset to defaults', 'success');
      }
    });

    document.getElementById('clearOrdersBtn')?.addEventListener('click', () => {
      if (confirm('Clear all order history?')) {
        localStorage.removeItem(OrderStore.STORAGE_KEY);
        this.toast('Orders cleared', 'success');
        this.renderOrders();
      }
    });

    document.getElementById('clearCartBtn')?.addEventListener('click', () => {
      Cart.clear();
      this.toast('Cart cleared', 'success');
    });
  },

  formatDate(ts) {
    return new Date(ts).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  },

  toast(message, type = 'success') {
    if (typeof App !== 'undefined' && App.showToast) {
      App.showToast(message, type);
      return;
    }
    let container = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = 'toast ' + type;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }
};

document.addEventListener('DOMContentLoaded', () => Dashboard.init());
