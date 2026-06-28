const Cart = {
  STORAGE_KEY: 'tradevault_cart',

  getItems() {
    return JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]');
  },

  saveItems(items) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
    this.updateBadge();
    window.dispatchEvent(new CustomEvent('cartUpdated'));
  },

  add(productId, qty = 1) {
    const product = ProductStore.getById(productId);
    if (!product) return false;

    const items = this.getItems();
    const existing = items.find(i => i.productId === productId);

    if (existing) {
      existing.qty = Math.min(existing.qty + qty, product.qty || 99);
    } else {
      items.push({
        productId,
        qty,
        addedAt: Date.now()
      });
    }

    this.saveItems(items);
    return true;
  },

  remove(productId) {
    const items = this.getItems().filter(i => i.productId !== productId);
    this.saveItems(items);
  },

  updateQty(productId, qty) {
    const items = this.getItems();
    const item = items.find(i => i.productId === productId);
    if (item) {
      item.qty = Math.max(1, qty);
      this.saveItems(items);
    }
  },

  clear() {
    localStorage.removeItem(this.STORAGE_KEY);
    this.updateBadge();
    window.dispatchEvent(new CustomEvent('cartUpdated'));
  },

  getCount() {
    return this.getItems().reduce((sum, i) => sum + i.qty, 0);
  },

  getDetailedItems() {
    return this.getItems().map(item => {
      const product = ProductStore.getById(item.productId);
      return product ? { ...item, product } : null;
    }).filter(Boolean);
  },

  getSubtotal() {
    return this.getDetailedItems().reduce((sum, item) => {
      return sum + item.product.price * item.qty;
    }, 0);
  },

  getShipping() {
    return this.getDetailedItems().reduce((sum, item) => {
      const ship = item.product.shipping || 0;
      return sum + ship * item.qty;
    }, 0);
  },

  getTotal(discount = 0) {
    return this.getSubtotal() + this.getShipping() - discount;
  },

  updateBadge() {
    const badge = document.getElementById('cartBadge');
    if (badge) {
      const count = this.getCount();
      badge.textContent = count;
      badge.style.display = count > 0 ? 'grid' : 'none';
    }
  },

  applyPromo(code) {
    const promos = {
      'SAVE10': 0.10,
      'WELCOME15': 0.15,
      'DEAL20': 0.20
    };
    return promos[code.toUpperCase()] || 0;
  }
};

if (typeof module !== 'undefined') module.exports = { Cart };
