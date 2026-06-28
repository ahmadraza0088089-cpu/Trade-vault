const ShopPage = {
  currentPage: 1,
  perPage: 12,
  viewMode: 'grid',

  init() {
    this.parseURL();
    this.renderCategoryFilters();
    this.bindFilters();
    this.render();
  },

  parseURL() {
    const params = new URLSearchParams(location.search);
    this.query = params.get('q') || '';
    this.category = params.get('cat') || 'all';

    const searchInput = document.getElementById('searchInput');
    if (searchInput && this.query) searchInput.value = this.query;

    const breadcrumb = document.getElementById('breadcrumbCat');
    if (breadcrumb) {
      breadcrumb.textContent = this.category === 'all'
        ? (this.query ? `Results for "${this.query}"` : 'All Listings')
        : (CATEGORIES[this.category]?.name || this.category);
    }
  },

  renderCategoryFilters() {
    const list = document.getElementById('categoryFilters');
    if (!list) return;

    const items = [{ key: 'all', name: 'All Categories' }, ...Object.entries(CATEGORIES).map(([k, v]) => ({ key: k, name: v.name }))];

    list.innerHTML = items.map(item => `
      <li><a href="shop.html${item.key !== 'all' ? '?cat=' + item.key : ''}" class="${this.category === item.key ? 'active' : ''}">${item.name}</a></li>
    `).join('');
  },

  getFilters() {
    const types = [...document.querySelectorAll('.type-filter:checked')].map(c => c.value);
    const conditions = [...document.querySelectorAll('.cond-filter:checked')].map(c => c.value);
    const minPrice = parseFloat(document.getElementById('priceMin')?.value) || null;
    const maxPrice = parseFloat(document.getElementById('priceMax')?.value) || null;

    let minRating = null;
    document.querySelectorAll('.rating-filter:checked').forEach(c => {
      const val = parseInt(c.value);
      if (!minRating || val < minRating) minRating = val;
    });

    return {
      category: this.category,
      types,
      conditions,
      minPrice,
      maxPrice,
      minRating
    };
  },

  getProducts() {
    let products = ProductStore.search(this.query, this.getFilters());
    const sort = document.getElementById('sortSelect')?.value || 'featured';
    return ProductStore.sort(products, sort);
  },

  render() {
    const products = this.getProducts();
    const grid = document.getElementById('shopGrid');
    const empty = document.getElementById('emptyState');
    const count = document.getElementById('resultsCount');

    if (count) count.textContent = products.length + ' result' + (products.length !== 1 ? 's' : '');

    const totalPages = Math.ceil(products.length / this.perPage);
    const start = (this.currentPage - 1) * this.perPage;
    const pageProducts = products.slice(start, start + this.perPage);

    if (products.length === 0) {
      grid.innerHTML = '';
      empty?.classList.remove('hidden');
      document.getElementById('pagination').innerHTML = '';
      return;
    }

    empty?.classList.add('hidden');
    grid.className = 'product-grid' + (this.viewMode === 'list' ? ' list-view' : '');
    grid.innerHTML = pageProducts.map(p => App.productCardHTML(p)).join('');
    App.bindProductCards(grid);
    this.renderPagination(totalPages);
  },

  renderPagination(totalPages) {
    const container = document.getElementById('pagination');
    if (!container || totalPages <= 1) {
      if (container) container.innerHTML = '';
      return;
    }

    let html = '';
    if (this.currentPage > 1) {
      html += `<button class="page-btn" data-page="${this.currentPage - 1}">←</button>`;
    }
    for (let i = 1; i <= totalPages; i++) {
      html += `<button class="page-btn ${i === this.currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
    }
    if (this.currentPage < totalPages) {
      html += `<button class="page-btn" data-page="${this.currentPage + 1}">→</button>`;
    }

    container.innerHTML = html;
    container.querySelectorAll('.page-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.currentPage = parseInt(btn.dataset.page);
        this.render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  },

  bindFilters() {
    document.getElementById('sortSelect')?.addEventListener('change', () => {
      this.currentPage = 1;
      this.render();
    });

    ['priceMin', 'priceMax'].forEach(id => {
      document.getElementById(id)?.addEventListener('change', () => {
        this.currentPage = 1;
        this.render();
      });
    });

    document.querySelectorAll('.type-filter, .cond-filter, .rating-filter').forEach(el => {
      el.addEventListener('change', () => {
        this.currentPage = 1;
        this.render();
      });
    });

    document.getElementById('clearFilters')?.addEventListener('click', () => {
      document.querySelectorAll('.type-filter, .cond-filter').forEach(c => c.checked = true);
      document.querySelectorAll('.rating-filter').forEach(c => c.checked = false);
      document.getElementById('priceMin').value = '';
      document.getElementById('priceMax').value = '';
      this.currentPage = 1;
      this.render();
    });

    document.getElementById('resetSearch')?.addEventListener('click', () => {
      document.getElementById('clearFilters')?.click();
    });

    document.querySelectorAll('.view-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.viewMode = btn.dataset.view;
        this.render();
      });
    });
  }
};

document.addEventListener('DOMContentLoaded', () => ShopPage.init());
