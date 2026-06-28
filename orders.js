const OrderStore = {
  STORAGE_KEY: 'tradevault_orders',

  getAll() {
    return JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]');
  },

  add(order) {
    const orders = this.getAll();
    orders.unshift(order);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(orders));
    return order;
  },

  getStats() {
    const orders = this.getAll();
    const revenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
    return { count: orders.length, revenue };
  }
};

if (typeof module !== 'undefined') module.exports = { OrderStore };
