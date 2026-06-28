const ProductPage = {
  product: null,

  init() {
    const params = new URLSearchParams(location.search);
    const id = params.get('id');
    if (!id) {
      location.href = 'shop.html';
      return;
    }

    this.product = ProductStore.getById(id);
    if (!this.product) {
      document.getElementById('productContent').innerHTML = `
        <div class="empty-state">
          <h3>Product not found</h3>
          <p>This listing may have been removed.</p>
          <a href="shop.html" class="btn btn-primary">Browse Listings</a>
        </div>
      `;
      return;
    }

    document.title = this.product.title + ' — TradeVault';
    this.render();
    this.bindActions();
    this.renderRelated();
  },

  render() {
    const p = this.product;

    document.getElementById('bcCategory').textContent = CATEGORIES[p.category]?.name || p.category;
    document.getElementById('bcCategory').href = 'shop.html?cat=' + p.category;
    document.getElementById('bcTitle').textContent = p.title.length > 50 ? p.title.slice(0, 50) + '...' : p.title;

    const mainImg = document.getElementById('mainImage');
    mainImg.src = p.images?.[0] || p.image;
    mainImg.alt = p.title;

    const thumbs = document.getElementById('galleryThumbs');
    const images = p.images || [p.image];
    thumbs.innerHTML = images.map((img, i) =>
      `<img src="${img}" alt="View ${i + 1}" class="${i === 0 ? 'active' : ''}" data-src="${img}">`
    ).join('');

    thumbs.querySelectorAll('img').forEach(thumb => {
      thumb.addEventListener('click', () => {
        mainImg.src = thumb.dataset.src;
        thumbs.querySelectorAll('img').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
      });
    });

    const badges = document.getElementById('productBadges');
    badges.innerHTML = (p.badges || []).map(b => {
      const labels = { deal: 'Deal', hot: 'Hot', new: 'New', auction: 'Auction' };
      return `<span class="tag tag-${b}">${labels[b] || b}</span>`;
    }).join('');

    document.getElementById('productTitle').textContent = p.title;

    document.getElementById('productRating').innerHTML = `
      <span class="stars">${App.renderStars(p.rating)}</span>
      <span>${p.rating} out of 5</span>
      <span style="color:var(--text-muted)">(${p.reviews} reviews)</span>
    `;

    document.getElementById('productPrice').textContent = ProductStore.formatPrice(p.price);
    document.getElementById('productShipping').textContent =
      p.shipping === 0 ? '+ Free shipping' : '+ ' + ProductStore.formatPrice(p.shipping) + ' shipping';

    const auctionBlock = document.getElementById('auctionBlock');
    if (p.type === 'auction' && p.auctionEnds) {
      auctionBlock.classList.remove('hidden');
      document.getElementById('bidCount').textContent = p.bids || 0;
      this.startAuctionTimer(p.auctionEnds);
    }

    document.getElementById('productCondition').textContent =
      'Condition: ' + p.condition.charAt(0).toUpperCase() + p.condition.slice(1) +
      ' · ' + (p.qty > 1 ? p.qty + ' available' : p.qty + ' available');

    const seller = p.seller;
    document.getElementById('sellerCard').innerHTML = `
      <div class="seller-card-header">
        <div class="seller-avatar">${seller.name.split(' ').map(w => w[0]).join('').slice(0, 2)}</div>
        <div>
          <h4>${seller.name}</h4>
          <div class="seller-feedback">${seller.feedback}% positive feedback</div>
        </div>
      </div>
      <div class="seller-stats">
        <span>${seller.sales?.toLocaleString() || 0} sales</span>
        <span>Member since ${seller.member}</span>
      </div>
    `;

    document.getElementById('tab-description').innerHTML = `<p>${p.description}</p>`;

    const specs = p.specs || {};
    document.getElementById('tab-specs').innerHTML = `
      <table class="specs-table">
        ${Object.entries(specs).map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}
      </table>
    `;

    document.getElementById('tab-shipping').innerHTML = `
      <p><strong>Shipping:</strong> ${p.shipping === 0 ? 'Free standard shipping' : ProductStore.formatPrice(p.shipping) + ' standard shipping'}</p>
      <p><strong>Handling time:</strong> Ships within ${p.shipTime || 2} business day(s)</p>
      <p><strong>Returns:</strong> 30-day hassle-free returns. Buyer pays return shipping unless item is defective.</p>
      <p><strong>Buyer Protection:</strong> Full refund if item doesn't arrive or isn't as described.</p>
    `;

    this.renderReviews();
    this.bindTabs();
  },

  renderReviews() {
    const p = this.product;
    const sampleReviews = [
      { author: 'Michael R.', rating: 5, date: '2 weeks ago', text: 'Exactly as described. Fast shipping and well packaged. Would buy from this seller again.' },
      { author: 'Sarah K.', rating: 5, date: '1 month ago', text: 'Great product, great price. Communication was excellent throughout.' },
      { author: 'James T.', rating: 4, date: '2 months ago', text: 'Good quality item. Minor cosmetic wear not mentioned but overall satisfied with purchase.' }
    ];

    if (p.reviews === 0) {
      document.getElementById('tab-reviews').innerHTML = '<p>No reviews yet. Be the first to review this item after purchase.</p>';
      return;
    }

    document.getElementById('tab-reviews').innerHTML = sampleReviews.slice(0, Math.min(3, Math.ceil(p.reviews / 100))).map(r => `
      <div class="review-item">
        <div class="review-header">
          <span class="review-author">${r.author}</span>
          <span class="stars">${'★'.repeat(r.rating)}</span>
        </div>
        <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:0.35rem">${r.date}</p>
        <p>${r.text}</p>
      </div>
    `).join('');
  },

  bindTabs() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('tab-' + btn.dataset.tab)?.classList.add('active');
      });
    });
  },

  bindActions() {
    const qtyInput = document.getElementById('qtyInput');
    document.getElementById('qtyMinus')?.addEventListener('click', () => {
      qtyInput.value = Math.max(1, parseInt(qtyInput.value) - 1);
    });
    document.getElementById('qtyPlus')?.addEventListener('click', () => {
      qtyInput.value = Math.min(this.product.qty || 99, parseInt(qtyInput.value) + 1);
    });

    document.getElementById('addToCartBtn')?.addEventListener('click', () => {
      const qty = parseInt(qtyInput.value) || 1;
      if (Cart.add(this.product.id, qty)) {
        App.showToast(`Added ${qty} item(s) to cart`, 'success');
      }
    });

    document.getElementById('buyNowBtn')?.addEventListener('click', () => {
      Cart.add(this.product.id, parseInt(qtyInput.value) || 1);
      location.href = 'cart.html';
    });

    document.getElementById('watchBtn')?.addEventListener('click', function() {
      this.classList.toggle('active');
      App.showToast(this.classList.contains('active') ? 'Added to watchlist' : 'Removed from watchlist', 'success');
    });
  },

  startAuctionTimer(endTime) {
    const el = document.getElementById('auctionTimeLeft');
    const update = () => {
      const diff = Math.max(0, endTime - Date.now());
      if (diff === 0) {
        el.textContent = 'Ended';
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      el.textContent = d > 0
        ? `${d}d ${h}h ${m}m`
        : `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    };
    update();
    setInterval(update, 1000);
  },

  renderRelated() {
    const grid = document.getElementById('relatedGrid');
    if (!grid) return;
    const related = ProductStore.getRelated(this.product);
    grid.innerHTML = related.map(p => App.productCardHTML(p)).join('');
    App.bindProductCards(grid);
  }
};

document.addEventListener('DOMContentLoaded', () => ProductPage.init());
