const SellPage = {
  photos: [],

  init() {
    this.bindForm();
    this.bindPhotos();
    this.bindLivePreview();
    this.renderMyListings();
    this.bindListingTypeToggle();
  },

  bindListingTypeToggle() {
    document.querySelectorAll('input[name="listingType"]').forEach(radio => {
      radio.addEventListener('change', () => {
        const auctionFields = document.getElementById('auctionFields');
        auctionFields?.classList.toggle('hidden', radio.value !== 'auction' || !radio.checked);
        this.updatePreview();
      });
    });
  },

  bindForm() {
    const form = document.getElementById('sellForm');
    const titleInput = document.getElementById('itemTitle');
    const titleCount = document.getElementById('titleCount');

    titleInput?.addEventListener('input', () => {
      if (titleCount) titleCount.textContent = titleInput.value.length;
      this.updatePreview();
    });

    ['itemCategory', 'itemCondition', 'itemPrice', 'imageUrl'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => this.updatePreview());
      document.getElementById(id)?.addEventListener('change', () => this.updatePreview());
    });

    document.querySelectorAll('input[name="listingType"]').forEach(r => {
      r.addEventListener('change', () => this.updatePreview());
    });

    document.getElementById('freeShipping')?.addEventListener('change', (e) => {
      const shipCost = document.getElementById('shipCost');
      if (shipCost) {
        shipCost.value = e.target.checked ? '0' : shipCost.value;
        shipCost.disabled = e.target.checked;
      }
    });

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.publishListing();
    });

    document.getElementById('previewBtn')?.addEventListener('click', () => {
      this.updatePreview();
      App.showToast('Preview updated — check the sidebar', 'success');
    });
  },

  bindPhotos() {
    const input = document.getElementById('photoInput');
    const dropzone = document.getElementById('photoDropzone');

    input?.addEventListener('change', (e) => this.handleFiles(e.target.files));

    dropzone?.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });

    dropzone?.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));

    dropzone?.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      this.handleFiles(e.dataTransfer.files);
    });

    dropzone?.addEventListener('click', () => input?.click());
  },

  handleFiles(files) {
    [...files].slice(0, 8 - this.photos.length).forEach(file => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        this.photos.push(e.target.result);
        this.renderPhotoPreview();
        this.updatePreview();
      };
      reader.readAsDataURL(file);
    });
  },

  renderPhotoPreview() {
    const grid = document.getElementById('photoPreview');
    if (!grid) return;

    grid.innerHTML = this.photos.map((src, i) => `
      <div class="photo-preview-item">
        <img src="${src}" alt="Upload ${i + 1}">
        <button type="button" data-index="${i}" aria-label="Remove photo">×</button>
      </div>
    `).join('');

    grid.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        this.photos.splice(parseInt(btn.dataset.index), 1);
        this.renderPhotoPreview();
        this.updatePreview();
      });
    });
  },

  bindLivePreview() {
    this.updatePreview();
  },

  updatePreview() {
    const title = document.getElementById('itemTitle')?.value || 'Your listing title';
    const price = parseFloat(document.getElementById('itemPrice')?.value) || 0;
    const condition = document.getElementById('itemCondition')?.value || 'new';
    const type = document.querySelector('input[name="listingType"]:checked')?.value || 'buy-now';
    const imageUrl = document.getElementById('imageUrl')?.value;
    const coverImage = this.photos[0] || imageUrl;

    document.getElementById('previewTitle').textContent = title;
    document.getElementById('previewPrice').textContent = ProductStore.formatPrice(price);
    document.getElementById('previewMeta').textContent =
      (type === 'auction' ? 'Auction' : 'Buy It Now') + ' · ' +
      condition.charAt(0).toUpperCase() + condition.slice(1);

    const previewImage = document.getElementById('previewImage');
    if (previewImage) {
      if (coverImage) {
        previewImage.innerHTML = `<img src="${coverImage}" alt="Preview">`;
      } else {
        previewImage.innerHTML = '<span>No image yet</span>';
      }
    }
  },

  publishListing() {
    const title = document.getElementById('itemTitle').value.trim();
    const category = document.getElementById('itemCategory').value;
    const condition = document.getElementById('itemCondition').value;
    const description = document.getElementById('itemDesc').value.trim();
    const price = parseFloat(document.getElementById('itemPrice').value);
    const type = document.querySelector('input[name="listingType"]:checked').value;
    const qty = parseInt(document.getElementById('itemQty').value) || 1;
    const shipping = document.getElementById('freeShipping')?.checked ? 0 : parseFloat(document.getElementById('shipCost').value) || 0;
    const shipTime = parseInt(document.getElementById('shipTime').value) || 2;
    const imageUrl = document.getElementById('imageUrl').value.trim();
    const coverImage = this.photos[0] || imageUrl || 'https://images.unsplash.com/photo-1560393464-ac91443647f4a?w=500&h=500&fit=crop';

    if (!title || !category || !description || !price) {
      App.showToast('Please fill in all required fields', 'error');
      return;
    }

    const product = {
      id: ProductStore.generateId(),
      title,
      price,
      category,
      condition,
      type,
      image: coverImage,
      images: this.photos.length ? [...this.photos] : [coverImage],
      rating: 0,
      reviews: 0,
      seller: { name: 'You', feedback: 100, sales: ProductStore.getUserListings().length + 1, member: '2026' },
      shipping,
      shipTime,
      description,
      specs: { Category: CATEGORIES[category]?.name || category, Condition: condition.charAt(0).toUpperCase() + condition.slice(1), 'Listed By': 'You' },
      badges: ['new'],
      qty,
      createdAt: Date.now(),
      isUserListing: true
    };

    if (type === 'auction') {
      const days = parseInt(document.getElementById('auctionDuration').value) || 7;
      product.auctionEnds = Date.now() + 86400000 * days;
      product.bids = 0;
      product.badges = ['auction'];
    }

    ProductStore.addUserListing(product);

    App.showToast('Listing published successfully!', 'success');

    document.getElementById('sellForm').reset();
    this.photos = [];
    this.renderPhotoPreview();
    this.updatePreview();
    document.getElementById('titleCount').textContent = '0';
    this.renderMyListings();

    setTimeout(() => {
      if (confirm('Listing live! View it now?')) {
        location.href = 'product.html?id=' + product.id;
      }
    }, 500);
  },

  renderMyListings() {
    const listings = ProductStore.getUserListings();
    const count = document.getElementById('listingCount');
    const list = document.getElementById('myListingsList');

    if (count) count.textContent = listings.length;

    if (!list) return;

    if (listings.length === 0) {
      list.innerHTML = '<p style="font-size:0.85rem;color:var(--text-muted)">No listings yet. Create your first one!</p>';
      return;
    }

    list.innerHTML = listings.map(p => `
      <div class="my-listing-item">
        <img src="${p.image}" alt="">
        <div>
          <h5>${p.title}</h5>
          <span>${ProductStore.formatPrice(p.price)}</span>
        </div>
        <button data-id="${p.id}" title="Remove listing">✕</button>
      </div>
    `).join('');

    list.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        if (confirm('Remove this listing?')) {
          ProductStore.removeUserListing(btn.dataset.id);
          this.renderMyListings();
          App.showToast('Listing removed', 'success');
        }
      });
    });
  }
};

document.addEventListener('DOMContentLoaded', () => SellPage.init());
