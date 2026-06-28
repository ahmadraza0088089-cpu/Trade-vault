const CartPage = {
  discount: 0,
  discountRate: 0,

  init() {
    this.render();
    this.bindEvents();
    window.addEventListener('cartUpdated', () => this.render());
  },

  render() {
    const items = Cart.getDetailedItems();
    const layout = document.getElementById('cartLayout');
    const empty = document.getElementById('emptyCart');

    if (items.length === 0) {
      layout?.classList.add('hidden');
      empty?.classList.remove('hidden');
      return;
    }

    layout?.classList.remove('hidden');
    empty?.classList.add('hidden');

    document.getElementById('cartItems').innerHTML = items.map(item => `
      <div class="cart-item" data-id="${item.productId}">
        <div class="cart-item-image">
          <a href="product.html?id=${item.productId}">
            <img src="${item.product.image}" alt="${item.product.title}">
          </a>
        </div>
        <div class="cart-item-details">
          <h3><a href="product.html?id=${item.productId}">${item.product.title}</a></h3>
          <div class="cart-item-meta">
            ${item.product.condition.charAt(0).toUpperCase() + item.product.condition.slice(1)} ·
            Sold by ${item.product.seller.name}
          </div>
          <div class="qty-selector">
            <button type="button" class="qty-minus">−</button>
            <input type="number" class="qty-input" value="${item.qty}" min="1" max="${item.product.qty || 99}">
            <button type="button" class="qty-plus">+</button>
          </div>
        </div>
        <div class="cart-item-actions">
          <div class="cart-item-price">${ProductStore.formatPrice(item.product.price * item.qty)}</div>
          <button class="cart-item-remove" data-id="${item.productId}">Remove</button>
        </div>
      </div>
    `).join('');

    this.updateSummary();
    this.bindItemEvents();
  },

  updateSummary() {
    const subtotal = Cart.getSubtotal();
    const shipping = Cart.getShipping();
    this.discount = subtotal * this.discountRate;
    const total = Cart.getTotal(this.discount);

    document.getElementById('subtotal').textContent = ProductStore.formatPrice(subtotal);
    document.getElementById('shippingTotal').textContent =
      shipping === 0 ? 'Free' : ProductStore.formatPrice(shipping);
    document.getElementById('grandTotal').textContent = ProductStore.formatPrice(total);

    const discountRow = document.getElementById('discountRow');
    if (this.discount > 0) {
      discountRow?.classList.remove('hidden');
      document.getElementById('discount').textContent = '-' + ProductStore.formatPrice(this.discount);
    } else {
      discountRow?.classList.add('hidden');
    }
  },

  bindItemEvents() {
    document.querySelectorAll('.cart-item').forEach(row => {
      const id = row.dataset.id;
      const input = row.querySelector('.qty-input');

      row.querySelector('.qty-minus')?.addEventListener('click', () => {
        const val = Math.max(1, parseInt(input.value) - 1);
        Cart.updateQty(id, val);
        this.render();
      });

      row.querySelector('.qty-plus')?.addEventListener('click', () => {
        const product = ProductStore.getById(id);
        const val = Math.min(product?.qty || 99, parseInt(input.value) + 1);
        Cart.updateQty(id, val);
        this.render();
      });

      input?.addEventListener('change', () => {
        Cart.updateQty(id, Math.max(1, parseInt(input.value) || 1));
        this.render();
      });

      row.querySelector('.cart-item-remove')?.addEventListener('click', () => {
        Cart.remove(id);
        this.render();
        App.showToast('Item removed from cart', 'success');
      });
    });
  },

  bindEvents() {
    document.getElementById('applyPromo')?.addEventListener('click', () => {
      const code = document.getElementById('promoInput').value.trim();
      if (!code) return;

      const rate = Cart.applyPromo(code);
      if (rate > 0) {
        this.discountRate = rate;
        this.updateSummary();
        App.showToast(`Promo applied! ${rate * 100}% off`, 'success');
      } else {
        App.showToast('Invalid promo code', 'error');
      }
    });

    document.getElementById('checkoutBtn')?.addEventListener('click', () => {
      if (Cart.getItems().length === 0) return;
      document.getElementById('checkoutModal')?.classList.remove('hidden');
    });

    document.getElementById('closeCheckout')?.addEventListener('click', () => {
      document.getElementById('checkoutModal')?.classList.add('hidden');
    });

    document.getElementById('checkoutForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.target;
      const orderId = 'TV-' + Date.now().toString(36).toUpperCase();
      const items = Cart.getDetailedItems();
      const order = {
        id: orderId,
        items: items.map(i => ({
          productId: i.productId,
          title: i.product.title,
          price: i.product.price,
          qty: i.qty,
          image: i.product.image
        })),
        subtotal: Cart.getSubtotal(),
        shipping: Cart.getShipping(),
        total: CartPage.discount ? Cart.getTotal(CartPage.discount) : Cart.getTotal(),
        customer: {
          firstName: form.querySelector('[type="text"]')?.value || '',
          email: form.querySelector('[type="email"]')?.value || ''
        },
        createdAt: Date.now()
      };
      if (typeof OrderStore !== 'undefined') OrderStore.add(order);
      document.getElementById('checkoutForm').classList.add('hidden');
      document.getElementById('orderSuccess').classList.remove('hidden');
      document.getElementById('orderId').textContent = orderId;
      Cart.clear();
    });

    document.getElementById('checkoutModal')?.addEventListener('click', (e) => {
      if (e.target.id === 'checkoutModal') {
        e.target.classList.add('hidden');
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => CartPage.init());
