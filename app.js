const SANITY_CONFIG = {
  projectId: 'svh48hc7', // <-- Replace with your Sanity projectId
  dataset: 'production',
  apiVersion: '2025-01-01',
  useCdn: true,
};

// Fallback demo catalog shown automatically if Sanity is not yet configured or empty
const FALLBACK_DATA = {
  settings: {
    storeName: 'AYAMIK',
    tagline: 'Contemporary & Festive Women’s Wear',
    announcementText: 'New Festive & Everyday Collection Now In-Store • Free Delivery in Godhra',
    heroHeadline: 'Effortless Elegance for Every Celebration & Everyday Moment',
    heroSubheadline:
      'Curated ethnic suits, handloom drapes, and modern Indo-Western silhouettes crafted for comfort and grace in Godhra.',
    heroImageUrl:
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80',
    heroCtaLabel: 'Explore Collection',
    whatsappNumber: '919429300003',
    address: 'Gaurav Path, Gandhi Nagar, Kalal Darwaja, Godhra, Gujarat',
    openingHours: 'Open Daily • 9:30 AM – 9:30 PM',
    googleMapsUrl: 'https://maps.app.goo.gl/cy1XVCk8KAxm2gvWA',
    showPricesByDefault: true,
  },
  categories: [
    {
      _id: 'cat-ethnic',
      title: 'Ethnic Wear',
      slug: 'ethnic-wear',
      description: 'Kurti sets, Anarkalis & straight suits',
      coverImageUrl:
        'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=700&q=80',
    },
    {
      _id: 'cat-sarees',
      title: 'Sarees & Drapes',
      slug: 'sarees-drapes',
      description: 'Handloom silks, organza & daily drapes',
      coverImageUrl:
        'https://images.unsplash.com/photo-1610030469668-8e9f641aaf27?auto=format&fit=crop&w=700&q=80',
    },
    {
      _id: 'cat-indowestern',
      title: 'Indo-Western',
      slug: 'indo-western',
      description: 'Co-ord sets, tunics & draped skirts',
      coverImageUrl:
        'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=80',
    },
    {
      _id: 'cat-festive',
      title: 'Festive & Bridal',
      slug: 'festive-bridal',
      description: 'Lehenga cholis & occasion ensembles',
      coverImageUrl:
        'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=700&q=80',
    },
  ],
  products: [
    {
      _id: 'prod-1',
      title: 'Jaipuri Mulmul Floral Anarkali Set',
      sku: 'AYM-101',
      categorySlug: 'ethnic-wear',
      categoryTitle: 'Ethnic Wear',
      imageUrls: [
        'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
      ],
      price: 2499,
      fabric: 'Pure Mulmul Cotton',
      occasion: 'everyday',
      availableSizes: ['S', 'M', 'L', 'XL'],
      badge: 'new',
      isNewArrival: true,
      inStock: true,
      notes: 'Includes breathable cotton dupatta and straight-fit pants. Gentle hand wash recommended.',
    },
    {
      _id: 'prod-2',
      title: 'Banarasi Tissue Silk Festive Saree',
      sku: 'AYM-204',
      categorySlug: 'sarees-drapes',
      categoryTitle: 'Sarees & Drapes',
      imageUrls: [
        'https://images.unsplash.com/photo-1610030469668-8e9f641aaf27?auto=format&fit=crop&w=800&q=80',
      ],
      price: 4850,
      fabric: 'Banarasi Tissue Silk',
      occasion: 'festive',
      availableSizes: ['Free Size'],
      badge: 'bestseller',
      isNewArrival: true,
      inStock: true,
      notes: 'Comes with an unstitched contrast zari border blouse piece.',
    },
    {
      _id: 'prod-3',
      title: 'Rust Embroidered Tunic & Palazzo Co-ord',
      sku: 'AYM-309',
      categorySlug: 'indo-western',
      categoryTitle: 'Indo-Western',
      imageUrls: [
        'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80',
      ],
      price: 2890,
      fabric: 'Chanderi Viscose Blend',
      occasion: 'casual',
      availableSizes: ['XS', 'S', 'M', 'L'],
      badge: 'new',
      isNewArrival: true,
      inStock: true,
      notes: 'Relaxed silhouette with delicate neckline threadwork and pocketed palazzo trousers.',
    },
    {
      _id: 'prod-4',
      title: 'Zari Mirror-Work Festive Lehenga Set',
      sku: 'AYM-412',
      categorySlug: 'festive-bridal',
      categoryTitle: 'Festive & Bridal',
      imageUrls: [
        'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80',
      ],
      price: 7990,
      fabric: 'Raw Silk & Net Dupatta',
      occasion: 'wedding',
      availableSizes: ['S', 'M', 'L', 'XL'],
      badge: 'limited',
      isNewArrival: false,
      inStock: true,
      notes: 'Semi-stitched flare with custom in-store fitting assistance available.',
    },
  ],
  banner: null,
};

let state = {
  settings: FALLBACK_DATA.settings,
  categories: FALLBACK_DATA.categories,
  products: FALLBACK_DATA.products,
  banner: null,
  activeCategory: 'all',
  activeSize: 'all',
  searchQuery: '',
  inStockOnly: true,
  selectedProduct: null,
  selectedSize: null,
};

const GROQ_QUERY = `{
  "settings": *[_type == "siteSettings"][0]{
    storeName,
    tagline,
    announcementText,
    heroHeadline,
    heroSubheadline,
    "heroImageUrl": heroImage.asset->url,
    "heroSlides": heroSlides[].asset->url,
    heroCtaLabel,
    whatsappNumber,
    address,
    openingHours,
    googleMapsUrl,
    showPricesByDefault
  },
  "categories": *[_type == "category"] | order(displayOrder asc){
    _id,
    title,
    "slug": slug.current,
    description,
    "coverImageUrl": coverImage.asset->url
  },
  "products": *[_type == "product"] | order(_createdAt desc){
    _id,
    title,
    sku,
    "slug": slug.current,
    "categorySlug": category->slug.current,
    "categoryTitle": category->title,
    "imageUrls": images[].asset->url,
    price,
    fabric,
    occasion,
    availableSizes,
    badge,
    isNewArrival,
    inStock,
    notes
  },
  "banner": *[_type == "lookbookBanner" && active == true][0]{
    title,
    subtitle,
    "imageUrl": image.asset->url,
    "targetCategorySlug": targetCategory->slug.current
  }
}`;

async function fetchSanityData() {
  if (!SANITY_CONFIG.projectId || SANITY_CONFIG.projectId === 'YOUR_SANITY_PROJECT_ID') {
    return;
  }

  const host = SANITY_CONFIG.useCdn ? 'apicdn.sanity.io' : 'api.sanity.io';
  const url = `https://${SANITY_CONFIG.projectId}.${host}/v${SANITY_CONFIG.apiVersion}/data/query/${SANITY_CONFIG.dataset}?query=${encodeURIComponent(GROQ_QUERY)}`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Sanity fetch failed: ${res.status}`);
    const { result } = await res.json();

    if (result?.settings) {
      state.settings = { ...FALLBACK_DATA.settings, ...result.settings };
    }
    if (Array.isArray(result?.categories) && result.categories.length > 0) {
      state.categories = result.categories;
    }
    if (Array.isArray(result?.products) && result.products.length > 0) {
      state.products = result.products;
    }
    if (result?.banner) {
      state.banner = result.banner;
    }
  } catch (err) {
    console.warn('Using fallback store data:', err.message);
  }
}

function formatPrice(price) {
  if (!state.settings.showPricesByDefault || typeof price !== 'number') {
    return 'Price on WhatsApp';
  }
  return `₹${price.toLocaleString('en-IN')}`;
}

function buildWhatsappUrl(message) {
  const cleanPhone = (state.settings.whatsappNumber || '919429300003').replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

function updateStoreOpenStatus() {
  const pill = document.getElementById('storeStatusPill');
  const label = document.getElementById('storeStatusText');
  if (!pill || !label) return;

  // Convert current time to IST (UTC+5:30)
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const ist = new Date(utcMs + 5.5 * 3600000);
  const minutes = ist.getHours() * 60 + ist.getMinutes();

  const openMinutes = 9 * 60 + 30;  // 9:30 AM
  const closeMinutes = 21 * 60 + 30; // 9:30 PM
  const isOpen = minutes >= openMinutes && minutes < closeMinutes;

  pill.classList.toggle('closed', !isOpen);
  label.textContent = isOpen ? 'Open Now • Until 9:30 PM' : 'Closed • Opens 9:30 AM';
}

function renderSettings() {
  const s = state.settings;
  document.getElementById('brandName').textContent = s.storeName || 'AYAMIK';
  document.getElementById('storeTagline').textContent = s.tagline || '';
  document.getElementById('announcementBar').textContent = s.announcementText || '';
  document.getElementById('heroHeadline').textContent = s.heroHeadline || '';
  document.getElementById('heroSubheadline').textContent = s.heroSubheadline || '';
  const heroCta = document.getElementById('heroCtaBtn');
  if (heroCta) heroCta.textContent = s.heroCtaLabel || 'Explore Collection';

  const slideshow = document.getElementById('heroSlideshow');
  const extraSlides = Array.isArray(s.heroSlides) ? s.heroSlides.filter(Boolean) : [];
  if (slideshow && extraSlides.length > 0) {
    const allSlides = [s.heroImageUrl, ...extraSlides].filter(Boolean);
    const storeTitle = s.storeName || 'AYAMIK';
    slideshow.innerHTML = allSlides
      .map(
        (url, idx) => `
          <img
            ${idx === 0 ? 'id="heroImage"' : ''}
            class="hero-slide ${idx === 0 ? 'active' : ''}"
            src="${url}?w=1400&auto=format&q=85"
            alt="${storeTitle} Collection Slide ${idx + 1}"
            loading="${idx === 0 ? 'eager' : 'lazy'}"
          />
        `
      )
      .join('');
    heroSlideIndex = 0;
  } else if (s.heroImageUrl) {
    const heroImg = document.getElementById('heroImage');
    if (heroImg) heroImg.src = `${s.heroImageUrl}?w=1400&auto=format&q=85`;
  }

  document.getElementById('storeAddress').textContent = s.address || '';
  document.getElementById('storeHoursText').textContent = s.openingHours || '';

  const generalWa = buildWhatsappUrl(`Hi ${s.storeName || 'AYAMIK'}! I'd like to explore your latest outfits.`);
  const heroWa = document.getElementById('heroWhatsappBtn');
  if (heroWa) heroWa.href = generalWa;
  const visitWa = document.getElementById('visitWhatsappBtn');
  if (visitWa) visitWa.href = generalWa;
  const floatingWa = document.getElementById('floatingWhatsappBtn');
  if (floatingWa) floatingWa.href = generalWa;

  const mapsBtn = document.getElementById('mapsLinkBtn');
  if (mapsBtn && s.googleMapsUrl) {
    mapsBtn.href = s.googleMapsUrl;
  }

  const mapFrame = document.getElementById('storeMapFrame');
  if (mapFrame && (s.storeName || s.address)) {
    const query = encodeURIComponent(`${s.storeName || 'AYAMIK'} ${s.address || 'Godhra, Gujarat'}`);
    const nextSrc = `https://www.google.com/maps?q=${query}&output=embed`;
    if (mapFrame.getAttribute('src') !== nextSrc) {
      mapFrame.src = nextSrc;
    }
  }
}

function renderCategories() {
  const cardsGrid = document.getElementById('categoryCardsGrid');
  const filterPills = document.getElementById('categoryFilterPills');

  cardsGrid.innerHTML = state.categories
    .map(
      (cat) => `
      <article class="category-card" data-slug="${cat.slug}">
        <img src="${cat.coverImageUrl || FALLBACK_DATA.categories[0].coverImageUrl}" alt="${cat.title}" loading="lazy" />
        <div class="category-card-overlay">
          <h3>${cat.title}</h3>
          <span>${cat.description || 'Explore Edit'}</span>
        </div>
      </article>
    `
    )
    .join('');

  cardsGrid.querySelectorAll('.category-card').forEach((card) => {
    card.addEventListener('click', () => {
      setCategoryFilter(card.dataset.slug);
      document.getElementById('collections').scrollIntoView({ behavior: 'smooth' });
    });
  });

  const pillButtons = [
    `<button class="filter-pill ${state.activeCategory === 'all' ? 'active' : ''}" data-category="all">All Outfits</button>`,
    ...state.categories.map(
      (cat) =>
        `<button class="filter-pill ${state.activeCategory === cat.slug ? 'active' : ''}" data-category="${cat.slug}">${cat.title}</button>`
    ),
  ];
  filterPills.innerHTML = pillButtons.join('');

  filterPills.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => setCategoryFilter(btn.dataset.category));
  });
}

function setCategoryFilter(slug) {
  state.activeCategory = slug;
  document.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.category === slug);
  });
  renderCatalog();
}

function createProductCardHTML(product) {
  const primaryImg =
    (product.imageUrls && product.imageUrls[0]) ||
    'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=700&q=80';

  let badgeHTML = '';
  if (product.inStock === false) {
    badgeHTML = `<span class="product-badge badge-soldout">Sold Out</span>`;
  } else if (product.badge && product.badge !== 'none') {
    const labels = {
      new: 'New Arrival',
      bestseller: 'Bestseller',
      limited: 'Limited Stock',
    };
    badgeHTML = `<span class="product-badge badge-${product.badge}">${labels[product.badge] || product.badge}</span>`;
  }

  return `
    <article class="product-card" data-product-id="${product._id}">
      <div class="product-media">
        ${badgeHTML}
        <img src="${primaryImg}" alt="${product.title}" loading="lazy" />
      </div>
      <div class="product-info">
        <div class="product-meta">
          <span>${product.categoryTitle || 'Collection'}</span>
          <span>${product.sku || ''}</span>
        </div>
        <h3 class="product-title">${product.title}</h3>
        <p class="product-fabric">${product.fabric || 'Boutique Selection'}</p>
        <div class="product-footer">
          <span class="product-price">${formatPrice(product.price)}</span>
          <span class="product-quick-cta">View Details →</span>
        </div>
      </div>
    </article>
  `;
}

function renderCatalog() {
  const grid = document.getElementById('productGrid');
  const emptyState = document.getElementById('emptyState');

  const query = state.searchQuery.trim().toLowerCase();

  const filtered = state.products.filter((item) => {
    if (state.activeCategory !== 'all' && item.categorySlug !== state.activeCategory) {
      return false;
    }
    if (state.inStockOnly && item.inStock === false) {
      return false;
    }
    if (state.activeSize !== 'all') {
      const sizes = item.availableSizes || [];
      if (!sizes.includes(state.activeSize)) return false;
    }
    if (query) {
      const searchable = [
        item.title,
        item.sku,
        item.fabric,
        item.categoryTitle,
        item.occasion,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(query)) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  grid.innerHTML = filtered.map(createProductCardHTML).join('');
  attachProductCardListeners(grid);
}

function renderNewArrivals() {
  const grid = document.getElementById('newArrivalsGrid');
  const inStockProducts = state.products.filter((p) => p.inStock !== false);
  const arrivals = inStockProducts.filter((p) => p.isNewArrival).slice(0, 4);
  const itemsToShow = arrivals.length > 0 ? arrivals : inStockProducts.slice(0, 4);

  grid.innerHTML = itemsToShow.map(createProductCardHTML).join('');
  attachProductCardListeners(grid);
}

function renderLookbookBanner() {
  const section = document.getElementById('lookbookBannerSection');
  if (!state.banner) {
    section.classList.add('hidden');
    return;
  }

  section.classList.remove('hidden');
  document.getElementById('bannerTitle').textContent = state.banner.title;
  document.getElementById('bannerSubtitle').textContent = state.banner.subtitle || '';
  if (state.banner.imageUrl) {
    document.getElementById('bannerImage').src = state.banner.imageUrl;
  }

  const cta = document.getElementById('bannerCtaBtn');
  cta.onclick = () => {
    if (state.banner.targetCategorySlug) {
      setCategoryFilter(state.banner.targetCategorySlug);
    }
    document.getElementById('collections').scrollIntoView({ behavior: 'smooth' });
  };
}

function attachProductCardListeners(container) {
  container.querySelectorAll('.product-card').forEach((card) => {
    card.addEventListener('click', () => {
      const product = state.products.find((p) => p._id === card.dataset.productId);
      if (product) openProductModal(product);
    });
  });
}

function updateModalWhatsappLink() {
  const p = state.selectedProduct;
  if (!p) return;
  const sizePart = state.selectedSize ? ` in size ${state.selectedSize}` : '';
  const msg = `Hi ${state.settings.storeName || 'AYAMIK'}! I'm interested in "${p.title}" (Code: ${p.sku})${sizePart}. Is it available?`;
  document.getElementById('modalWhatsappBtn').href = buildWhatsappUrl(msg);
}

function openProductModal(product) {
  state.selectedProduct = product;
  const sizes = product.availableSizes || [];
  state.selectedSize = sizes[0] || null;

  document.getElementById('modalCategory').textContent = product.categoryTitle || 'Collection';
  document.getElementById('modalSku').textContent = `Code: ${product.sku || 'N/A'}`;
  document.getElementById('modalTitle').textContent = product.title;
  document.getElementById('modalPrice').textContent = formatPrice(product.price);
  document.getElementById('modalFabric').textContent = product.fabric || 'Boutique Selection';
  document.getElementById('modalOccasion').textContent = product.occasion || 'All Occasions';
  document.getElementById('modalNotes').textContent = product.notes || '';

  const images =
    product.imageUrls && product.imageUrls.length > 0
      ? product.imageUrls
      : ['https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80'];

  const mainImg = document.getElementById('modalMainImg');
  mainImg.src = images[0];
  mainImg.alt = product.title;

  const thumbsContainer = document.getElementById('modalThumbnails');
  thumbsContainer.innerHTML =
    images.length > 1
      ? images
          .map(
            (url, idx) => `
          <div class="modal-thumb ${idx === 0 ? 'active' : ''}" data-img="${url}">
            <img src="${url}" alt="${product.title} view ${idx + 1}" />
          </div>
        `
          )
          .join('')
      : '';

  thumbsContainer.querySelectorAll('.modal-thumb').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      mainImg.src = thumb.dataset.img;
      thumbsContainer.querySelectorAll('.modal-thumb').forEach((t) => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });

  const sizeSection = document.getElementById('modalSizeSection');
  const sizeChips = document.getElementById('modalSizeChips');
  if (sizes.length > 0) {
    sizeSection.classList.remove('hidden');
    sizeChips.innerHTML = sizes
      .map(
        (sz) =>
          `<button type="button" class="size-chip ${sz === state.selectedSize ? 'selected' : ''}" data-size="${sz}">${sz}</button>`
      )
      .join('');

    sizeChips.querySelectorAll('.size-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.selectedSize = chip.dataset.size;
        sizeChips.querySelectorAll('.size-chip').forEach((c) => c.classList.remove('selected'));
        chip.classList.add('selected');
        updateModalWhatsappLink();
      });
    });
  } else {
    sizeSection.classList.add('hidden');
  }

  updateModalWhatsappLink();
  if (product.sku) {
    history.replaceState(null, '', `#product=${encodeURIComponent(product.sku)}`);
  }

  const modal = document.getElementById('productModal');
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
}

function closeProductModal() {
  const modal = document.getElementById('productModal');
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
  state.selectedProduct = null;
  history.replaceState(null, '', window.location.pathname + window.location.search);
}

function openInquiryModal() {
  const modal = document.getElementById('inquiryModal');
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
}

function closeInquiryModal() {
  const modal = document.getElementById('inquiryModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
}

function checkDeepLinkHash() {
  const hash = window.location.hash;
  if (hash.startsWith('#product=')) {
    const sku = decodeURIComponent(hash.replace('#product=', ''));
    const match = state.products.find((p) => p.sku && p.sku.toLowerCase() === sku.toLowerCase());
    if (match) openProductModal(match);
  }
}

function initEventListeners() {
  // Mobile Navigation
  const menuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  menuBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mobileNav.classList.remove('open'));
  });

  // Catalog Filters
  document.getElementById('searchInput').addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderCatalog();
  });

  document.getElementById('sizeFilter').addEventListener('change', (e) => {
    state.activeSize = e.target.value;
    renderCatalog();
  });

  document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    state.activeCategory = 'all';
    state.activeSize = 'all';
    state.searchQuery = '';
    state.inStockOnly = true;
    document.getElementById('searchInput').value = '';
    document.getElementById('sizeFilter').value = 'all';
    renderCategories();
    renderCatalog();
  });

  // Modal Close & Copy Link
  document.getElementById('modalCloseBtn').addEventListener('click', closeProductModal);
  document.getElementById('productModal').addEventListener('click', (e) => {
    if (e.target.id === 'productModal') closeProductModal();
  });

  const openInquiryBtn = document.getElementById('openInquiryModalBtn');
  if (openInquiryBtn) openInquiryBtn.addEventListener('click', openInquiryModal);
  const closeInquiryBtn = document.getElementById('inquiryModalCloseBtn');
  if (closeInquiryBtn) closeInquiryBtn.addEventListener('click', closeInquiryModal);
  const inquiryModalEl = document.getElementById('inquiryModal');
  if (inquiryModalEl) {
    inquiryModalEl.addEventListener('click', (e) => {
      if (e.target.id === 'inquiryModal') closeInquiryModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      closeInquiryModal();
    }
  });

  document.getElementById('copyOutfitLinkBtn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      const btn = document.getElementById('copyOutfitLinkBtn');
      btn.textContent = 'Link Copied!';
      setTimeout(() => {
        btn.textContent = 'Copy Outfit Link';
      }, 2000);
    } catch {
      // Fallback ignored
    }
  });

  // Web3Forms Inquiry Submission
  const form = document.getElementById('inquiryForm');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const feedback = document.getElementById('formFeedback');
    const submitBtn = document.getElementById('formSubmitBtn');
    const formData = new FormData(form);

    if (formData.get('access_key') === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      feedback.textContent = 'Configure your Web3Forms access key in index.html to enable email submissions.';
      feedback.style.color = '#9E473B';
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        feedback.textContent = 'Thank you! Our team at AYAMIK will contact you shortly.';
        feedback.style.color = '#1F7A4C';
        form.reset();
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch (err) {
      feedback.textContent = 'Could not send right now. Please message us directly on WhatsApp.';
      feedback.style.color = '#9E473B';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Inquiry';
    }
  });
}

let heroSlideIndex = 0;
let heroSlideshowTimer = null;

function initHeroSlideshow() {
  if (heroSlideshowTimer) return;
  heroSlideshowTimer = setInterval(() => {
    if (document.hidden) return;
    const slides = document.querySelectorAll('#heroSlideshow .hero-slide');
    if (slides.length <= 1) return;
    slides[heroSlideIndex % slides.length].classList.remove('active');
    heroSlideIndex = (heroSlideIndex + 1) % slides.length;
    slides[heroSlideIndex].classList.add('active');
  }, 3500);
}

async function init() {
  updateStoreOpenStatus();
  initEventListeners();
  initHeroSlideshow();
  await fetchSanityData();
  renderSettings();
  renderCategories();
  renderCatalog();
  renderNewArrivals();
  renderLookbookBanner();
  checkDeepLinkHash();
}

init();