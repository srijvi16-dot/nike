/* Main informational guide interactions */
(() => {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const storage = {
    get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
    set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Storage unavailable. */ } }
  };

  let language = storage.get('nike-language', 'en');
  let activeCategory = 'all';
  let searchQuery = '';

  const productNameKeys = {
    p1:'productAirPulse', p2:'productAirForce', p3:'productPegasus', p4:'productJordan',
    p5:'productDunk', p6:'productMetcon', p7:'productZoom', p8:'productReact',
    p9:'productKobe', p10:'productFree', p11:'product270', p12:'productCourt',
    p13:'productKidsAir', p14:'productKidsRev', p15:'productFly', p16:'productDN',
    p17:'productVomero', p18:'productGT', p19:'productJordanHigh', p20:'productDunkCity',
    p21:'productMaxPremium', p22:'productTrail', p23:'productSuperRep', p24:'productFlex'
  };

  const t = (key) => TRANSLATIONS[language]?.[key] ?? TRANSLATIONS.en[key] ?? key;
  const productName = (product) => t(productNameKeys[product.id] || product.name);
  const categoryName = (category) => t(category);
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char]));
  const NEON_CARD_SELECTOR = '.category-card,.featured-card,.product-card,.sports-banner,.why-card,.review-card,.lifestyle-panel,.offer-panel,.newsletter-panel,.modal-card,.hero-tag';

  function activateNeonOutlines(scope = document) {
    $$(NEON_CARD_SELECTOR, scope).forEach((card) => {
      if (!card.querySelector(':scope > .neon-travel')) {
        const outline = document.createElement('span');
        outline.className = 'neon-travel';
        outline.setAttribute('aria-hidden', 'true');
        card.appendChild(outline);
      }
    });
  }

  function createClickFlash(event) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const flash = document.createElement('span');
    flash.className = 'click-flash';
    flash.setAttribute('aria-hidden', 'true');
    flash.style.left = `${event.clientX}px`;
    flash.style.top = `${event.clientY}px`;
    document.body.appendChild(flash);
    flash.addEventListener('animationend', () => flash.remove(), {once:true});
  }

  function applyTranslations() {
    document.documentElement.lang = language === 'bn' ? 'bn' : 'en';
    document.body.classList.toggle('bangla', language === 'bn');
    $$('[data-i18n]').forEach((element) => {
      const text = t(element.dataset.i18n);
      if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') element.placeholder = text;
      else element.textContent = text;
    });
    $('#langLabel').textContent = language === 'en' ? 'EN / বাংলা' : 'বাংলা / EN';
    $('#searchInput').placeholder = t('searchPlaceholder');
    $('#newsletterEmail').placeholder = language === 'bn' ? 'আপনার ইমেইল লিখুন' : 'Enter your email';
    renderAll();
  }

  function productCard(product) {
    return `<article class="product-card reveal" data-product="${product.id}">
      <div class="product-media">
        ${product.badge ? `<span class="product-badge">${escapeHTML(product.badge)}</span>` : ''}
        <img src="${product.image}" alt="${escapeHTML(productName(product))}" loading="lazy">
        <button class="quick-btn" data-quick="${product.id}">${t('quickView')}</button>
      </div>
      <div class="product-info">
        <span class="product-category">${escapeHTML(categoryName(product.category))}</span>
        <h3>${escapeHTML(productName(product))}</h3>
        <div class="rating">★★★★★ <span>${product.rating}</span></div>
        <div class="sizes">${t('size')}: ${product.sizes.slice(0,4).map((size) => `<span>${size}</span>`).join('')}</div>
      </div>
    </article>`;
  }

  function renderGrid(containerId, items) {
    const container = $(`#${containerId}`);
    if (!container) return;
    container.innerHTML = items.length ? items.map(productCard).join('') : `<p class="no-results">${t('searchNoResults')}</p>`;
    observeReveal(container);
    activateNeonOutlines(container);
  }

  function renderCategories() {
    $('#categoryGrid').innerHTML = CATEGORY_DATA.map((item) => `
      <a class="category-card reveal" href="#all-shoes" data-category="${item.key}">
        <img src="${item.image}" alt="${escapeHTML(t(item.titleKey))}" loading="lazy">
        <div><h3>${escapeHTML(t(item.titleKey))}</h3><span>→</span></div>
      </a>`).join('');
    observeReveal($('#categoryGrid'));
    activateNeonOutlines($('#categoryGrid'));
  }

  function renderFeatured() {
    const featured = PRODUCTS.filter((p) => p.featured).slice(0, 7);
    $('#featuredGrid').innerHTML = featured.map((product, index) => `
      <article class="featured-card reveal ${index === 0 ? 'featured-wide' : ''}">
        <img src="${product.image}" alt="${escapeHTML(productName(product))}" loading="lazy">
        <div><span>${escapeHTML(categoryName(product.category))}</span><h3>${escapeHTML(productName(product))}</h3><button data-quick="${product.id}">${t('viewDetails')} →</button></div>
      </article>`).join('');
    observeReveal($('#featuredGrid'));
    activateNeonOutlines($('#featuredGrid'));
  }

  function renderWhy() {
    const items = [
      ['whyQuality','whyQualityText','◆'], ['whyAuthentic','whyAuthenticText','✓'], ['whySecure','whySecureText','⌾'],
      ['whyReturns','whyReturnsText','↺'], ['whyDelivery','whyDeliveryText','⚡']
    ];
    $('#whyGrid').innerHTML = items.map(([title,text,icon]) => `<article class="why-card reveal"><span>${icon}</span><h3>${t(title)}</h3><p>${t(text)}</p></article>`).join('');
    observeReveal($('#whyGrid'));
    activateNeonOutlines($('#whyGrid'));
  }

  function renderReviews() {
    const reviews = [
      ['Ayesha Rahman','Dhaka',t('reviewOne'),'5'], ['Tanvir Hasan','Chattogram',t('reviewTwo'),'5'], ['Nusrat Jahan','Sylhet',t('reviewThree'),'5']
    ];
    $('#reviewsGrid').innerHTML = reviews.map(([name,city,text,stars]) => `<article class="review-card reveal"><div class="stars">${'★'.repeat(Number(stars))}</div><p>“${text}”</p><div><strong>${name}</strong><span>${city}</span></div></article>`).join('');
    observeReveal($('#reviewsGrid'));
    activateNeonOutlines($('#reviewsGrid'));
  }

  function filterProducts() {
    let base = PRODUCTS.filter((p) => p.new);
    if (activeCategory !== 'all') base = base.filter((p) => p.category === activeCategory);
    if (searchQuery) base = PRODUCTS.filter((p) => `${productName(p)} ${p.category} ${p.gender}`.toLowerCase().includes(searchQuery));
    return base;
  }

  function renderAll() {
    renderGrid('newProducts', filterProducts());
    renderGrid('bestProducts', PRODUCTS.filter((p) => p.best).slice(0, 8));
    renderGrid('menProducts', filterCollection('men', 'menSizeFilter'));
    renderGrid('womenProducts', filterCollection('women', 'womenSizeFilter'));
    renderGrid('kidsProducts', PRODUCTS.filter((p) => p.gender === 'kids').slice(0, 4));
    renderGrid('runningProducts', PRODUCTS.filter((p) => p.category === 'running').slice(0, 4));
    renderGrid('basketballProducts', PRODUCTS.filter((p) => p.category === 'basketball').slice(0, 3));
    renderGrid('trainingProducts', PRODUCTS.filter((p) => p.category === 'training').slice(0, 3));
    renderGrid('lifestyleProducts', PRODUCTS.filter((p) => p.category === 'lifestyle').slice(0, 4));
    renderGrid('limitedProducts', PRODUCTS.filter((p) => p.limited).slice(0, 4));
    renderGrid('spotlightProducts', PRODUCTS.filter((p) => p.limited || p.best).slice(0, 4));
  }

  function filterCollection(gender, sizeId) {
    let items = PRODUCTS.filter((p) => p.gender === gender);
    const size = $(`#${sizeId}`)?.value || 'all';
    if (size !== 'all') items = items.filter((p) => p.sizes.includes(size));
    return items;
  }

  function populateSizeFilters() {
    ['menSizeFilter','womenSizeFilter'].forEach((id) => {
      const select = $(`#${id}`);
      if (!select) return;
      const current = select.value;
      const sizes = [...new Set(PRODUCTS.filter((p) => p.gender === (id.includes('men') ? 'men' : 'women')).flatMap((p) => p.sizes))].sort();
      select.innerHTML = `<option value="all">${t('sizeAll')}</option>${sizes.map((size) => `<option value="${size}">${size}</option>`).join('')}`;
      select.value = current || 'all';
    });
  }

  function openQuickView(id) {
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return;
    $('#quickViewContent').innerHTML = `<div class="quick-layout"><img src="${product.image}" alt="${escapeHTML(productName(product))}"><div><span>${escapeHTML(categoryName(product.category))}</span><h2>${escapeHTML(productName(product))}</h2><div class="rating">★★★★★ ${product.rating}</div><p>${t('heroText')}</p><div class="quick-sizes">${product.sizes.map((size) => `<button>${size}</button>`).join('')}</div></div></div>`;
    openModal();
  }

  function openModal() {
    $('#quickView').classList.add('open');
    $('#quickView').setAttribute('aria-hidden','false');
  }

  function closeModal() {
    $('#quickView').classList.remove('open');
    $('#quickView').setAttribute('aria-hidden','true');
  }

  function observeReveal(scope = document) {
    const elements = $$('.reveal', scope);
    if (!('IntersectionObserver' in window)) { elements.forEach((el) => el.classList.add('visible')); return; }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), {threshold:.12});
    elements.forEach((el) => observer.observe(el));
  }

  function bindEvents() {
    document.addEventListener('click', (event) => {
      createClickFlash(event);
      const quick = event.target.closest('[data-quick]');
      if (quick) openQuickView(quick.dataset.quick);
    });

    $('#langToggle').addEventListener('click', () => {
      language = language === 'en' ? 'bn' : 'en';
      storage.set('nike-language', language);
      applyTranslations();
    });

    $('#menuToggle').addEventListener('click', () => {
      $('#mobileMenu').classList.add('open'); $('#mobileMenu').setAttribute('aria-hidden','false');
      $('#overlay').classList.add('show'); $('#menuToggle').setAttribute('aria-expanded','true');
    });
    $('#menuClose').addEventListener('click', closeMobile);
    $$('#mobileMenu a').forEach((link) => link.addEventListener('click', closeMobile));

    $('.modal-close').addEventListener('click', closeModal);
    $('#overlay').addEventListener('click', closeMobile);
    $('#quickView').addEventListener('click', (event) => { if (event.target === $('#quickView')) closeModal(); });

    $('#searchToggle').addEventListener('click', () => $('#searchPanel').classList.toggle('open'));
    $('#searchClose').addEventListener('click', () => $('#searchPanel').classList.remove('open'));
    $('#searchInput').addEventListener('input', (event) => {
      searchQuery = event.target.value.trim().toLowerCase();
      renderAll();
      if (searchQuery) $('#all-shoes').scrollIntoView({behavior:'smooth'});
    });

    $$('.filter-chip').forEach((chip) => chip.addEventListener('click', () => {
      activeCategory = chip.dataset.filter;
      $$('.filter-chip').forEach((item) => item.classList.toggle('active', item === chip));
      renderAll();
    }));

    $('#categoryGrid').addEventListener('click', (event) => {
      const card = event.target.closest('[data-category]');
      if (!card) return;
      activeCategory = card.dataset.category;
      $$('.filter-chip').forEach((chip) => chip.classList.toggle('active', chip.dataset.filter === activeCategory));
      renderAll();
    });

    ['menSizeFilter','womenSizeFilter'].forEach((id) => $(`#${id}`).addEventListener('change', renderAll));

    $('#newsletterForm').addEventListener('submit', (event) => {
      event.preventDefault();
      const email = $('#newsletterEmail');
      const message = $('#newsletterMessage');
      if (!email.validity.valid || !email.value) {
        message.textContent = t('emailError'); message.className = 'form-message error'; return;
      }
      message.textContent = t('subscribeSuccess'); message.className = 'form-message success'; email.value = '';
    });

    $('#backToTop').addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
    window.addEventListener('scroll', () => {
      $('#navbar').classList.toggle('scrolled', window.scrollY > 30);
      $('#backToTop').classList.toggle('show', window.scrollY > 500);
    }, {passive:true});
  }

  function closeMobile() {
    $('#mobileMenu').classList.remove('open'); $('#mobileMenu').setAttribute('aria-hidden','true');
    $('#overlay').classList.remove('show'); $('#menuToggle').setAttribute('aria-expanded','false');
  }

  function init() {
    $('#heroShoe').src = HERO_IMAGE;
    $('#offerShoe').src = PRODUCTS.find((p) => p.id === 'p19').image;
    renderCategories();
    renderFeatured();
    renderWhy();
    renderReviews();
    populateSizeFilters();
    applyTranslations();
    activateNeonOutlines();
    bindEvents();
    observeReveal();
  }

  init();
})();
