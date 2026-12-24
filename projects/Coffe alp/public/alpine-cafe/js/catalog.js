/* ==========================================================================
   catalog.js — menu grid: category filter, search, sort, detail dialog
   ========================================================================== */
(function () {
  'use strict';

  window.Firn = window.Firn || {};

  const state = { category: 'all', query: '', sort: 'featured' };
  const els = {};
  let cardObserver = null;
  let dialogProduct = null;
  let dialogQty = 1;

  const t = (key, vars) => Firn.i18n.t(key, vars);
  const prefersReduced = () => Firn.anim && Firn.anim.prefersReduced();

  /* ---------- Filtering & sorting ---------- */
  function getVisibleProducts() {
    const q = state.query.trim().toLowerCase();
    let list = Firn.data.PRODUCTS.filter((p) => {
      if (state.category !== 'all' && p.category !== state.category) return false;
      if (!q) return true;
      const loc = Firn.localized(p);
      const haystack = [p.name, loc.name, p.description, loc.description, p.tag || ''].join(' ').toLowerCase();
      return haystack.includes(q);
    });

    const collator = new Intl.Collator(Firn.i18n.lang);
    const sorters = {
      featured: (a, b) => a.featured - b.featured,
      'price-asc': (a, b) => a.price - b.price || a.featured - b.featured,
      'price-desc': (a, b) => b.price - a.price || a.featured - b.featured,
      'name-asc': (a, b) => collator.compare(Firn.localized(a).name, Firn.localized(b).name)
    };
    list = list.slice().sort(sorters[state.sort] || sorters.featured);
    return list;
  }

  /* ---------- Rendering ---------- */
  function renderTabs() {
    const categories = [{ id: 'all', key: 'cat.all' }].concat(Firn.data.CATEGORIES);
    els.tabs.innerHTML = categories.map((c) => {
      const n = c.id === 'all'
        ? Firn.data.PRODUCTS.length
        : Firn.data.PRODUCTS.filter((p) => p.category === c.id).length;
      const active = state.category === c.id;
      return '<button type="button" class="category-tab' + (active ? ' is-active' : '') +
        '" data-category="' + c.id + '" aria-pressed="' + active + '">' +
        '<span>' + t(c.key) + '</span><sup>' + n + '</sup></button>';
    }).join('');
  }

  function cardHTML(p, i) {
    const loc = Firn.localized(p);
    const catKey = Firn.data.CATEGORIES.find((c) => c.id === p.category).key;
    return (
      '<article class="product-card" style="--i:' + i + '" data-id="' + p.id + '">' +
        '<button type="button" class="product-card__media" data-open="' + p.id + '" aria-label="' + t('ui.details') + ': ' + loc.name + '">' +
          '<img src="' + p.image + '" alt="' + loc.name + '" loading="lazy" decoding="async" width="900" height="1125">' +
          (p.tag ? '<span class="product-card__tag">' + p.tag + '</span>' : '') +
          '<span class="product-card__view">' + t('ui.details') + ' <svg aria-hidden="true"><use href="#i-arrow-ur"/></svg></span>' +
        '</button>' +
        '<div class="product-card__body">' +
          '<p class="product-card__meta"><span>' + t(catKey) + '</span><span>' + p.size + '</span></p>' +
          '<h3 class="product-card__title"><button type="button" class="product-card__name" data-open="' + p.id + '">' + loc.name + '</button></h3>' +
          '<p class="product-card__desc">' + loc.description + '</p>' +
          '<div class="product-card__foot">' +
            '<span class="price">' + Firn.money(p.price) + '</span>' +
            '<button type="button" class="add-btn" data-add="' + p.id + '" aria-label="' + t('ui.addToCart') + ': ' + loc.name + '">' +
              '<span class="add-btn__label">' + t('ui.add') + '</span>' +
              '<span class="add-btn__icon"><svg class="add-btn__plus" aria-hidden="true"><use href="#i-plus"/></svg><svg class="add-btn__check" aria-hidden="true"><use href="#i-check"/></svg></span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function observeCards() {
    if (cardObserver) cardObserver.disconnect();
    const cards = els.grid.querySelectorAll('.product-card');

    if (!('IntersectionObserver' in window) || prefersReduced()) {
      cards.forEach((c) => c.classList.add('is-in'));
      return;
    }

    cardObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting)
        .sort((a, b) => Number(a.target.style.getPropertyValue('--i')) - Number(b.target.style.getPropertyValue('--i')));
      visible.forEach((entry, i) => {
        entry.target.style.animationDelay = (i * 70) + 'ms';
        entry.target.classList.add('is-in');
        cardObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });

    cards.forEach((c) => cardObserver.observe(c));
  }

  function renderGrid() {
    const list = getVisibleProducts();
    els.grid.innerHTML = list.map(cardHTML).join('');
    els.empty.hidden = list.length > 0;
    els.grid.hidden = list.length === 0;
    els.status.textContent = t('ui.showing', { n: list.length, total: Firn.data.PRODUCTS.length });
    observeCards();
  }

  /** Fade the grid out, swap content, fade back in with staggered cards. */
  function update(options) {
    renderTabs();
    if ((options && options.instant) || prefersReduced()) {
      renderGrid();
      return;
    }
    els.grid.classList.add('is-switching');
    clearTimeout(update.timer);
    update.timer = setTimeout(() => {
      renderGrid();
      els.grid.classList.remove('is-switching');
    }, 240);
  }

  /* ---------- Add to cart feedback ---------- */
  function handleAdd(button) {
    const id = button.dataset.add;
    const card = button.closest('.product-card');
    const source = card ? card.querySelector('.product-card__media img') : button;
    Firn.cart.add(id, 1, source);

    button.classList.add('is-added');
    button.querySelector('.add-btn__label').textContent = t('ui.added');
    clearTimeout(button._timer);
    button._timer = setTimeout(() => {
      button.classList.remove('is-added');
      button.querySelector('.add-btn__label').textContent = t('ui.add');
    }, 1500);
  }

  /* ---------- Product dialog ---------- */
  function renderDialog() {
    const p = dialogProduct;
    if (!p) return;
    const loc = Firn.localized(p);
    const catKey = Firn.data.CATEGORIES.find((c) => c.id === p.category).key;
    els.dialogContent.innerHTML =
      '<div class="product-dialog__media"><img src="' + p.image + '" alt="' + loc.name + '" width="900" height="1125"></div>' +
      '<div class="product-dialog__info">' +
        '<p class="eyebrow"><span>' + t(catKey) + '</span>' + (p.tag ? '<span class="pill">' + p.tag + '</span>' : '') + '</p>' +
        '<h3 class="product-dialog__title display display--sm" id="pd-title">' + loc.name + '</h3>' +
        '<p class="product-dialog__price">' + Firn.money(p.price) + ' <span>· ' + p.size + '</span></p>' +
        '<p class="product-dialog__text">' + p.details + '</p>' +
        '<dl class="product-dialog__facts">' +
          '<div><dt>Ingredients</dt><dd>' + p.ingredients.map((i) => '<span class="chip">' + i + '</span>').join('') + '</dd></div>' +
          '<div><dt>Allergens</dt><dd>' + (p.allergens.length ? p.allergens.join(', ') : 'No major allergens') + '</dd></div>' +
        '</dl>' +
        '<div class="product-dialog__buy">' +
          '<div class="qty qty--lg" role="group" aria-label="Quantity">' +
            '<button type="button" class="qty__btn" data-dq="-1" aria-label="Decrease quantity"><svg aria-hidden="true"><use href="#i-minus"/></svg></button>' +
            '<span class="qty__value" id="pd-qty" aria-live="polite">' + dialogQty + '</span>' +
            '<button type="button" class="qty__btn" data-dq="1" aria-label="Increase quantity"><svg aria-hidden="true"><use href="#i-plus"/></svg></button>' +
          '</div>' +
          '<button type="button" class="btn btn--solid" id="pd-add"><span>' + t('ui.addToCart') + ' · <b id="pd-sum">' + Firn.money(p.price * dialogQty) + '</b></span></button>' +
        '</div>' +
      '</div>';
  }

  function openDialog(id) {
    dialogProduct = Firn.getProduct(id);
    if (!dialogProduct) return;
    dialogQty = 1;
    renderDialog();
    els.dialog.classList.remove('is-closing');
    if (typeof els.dialog.showModal === 'function') els.dialog.showModal();
    else els.dialog.setAttribute('open', '');
    document.body.classList.add('no-scroll');
  }

  function closeDialog() {
    if (!els.dialog.open) return;
    const finish = () => {
      els.dialog.classList.remove('is-closing');
      els.dialog.close();
      document.body.classList.remove('no-scroll');
      dialogProduct = null;
    };
    if (prefersReduced()) { finish(); return; }
    els.dialog.classList.add('is-closing');
    setTimeout(finish, 280);
  }

  /* ---------- Init ---------- */
  function init() {
    els.tabs = document.getElementById('category-tabs');
    els.grid = document.getElementById('product-grid');
    els.search = document.getElementById('catalog-search');
    els.sort = document.getElementById('catalog-sort');
    els.status = document.getElementById('catalog-status');
    els.empty = document.getElementById('catalog-empty');
    els.dialog = document.getElementById('product-dialog');
    els.dialogContent = document.getElementById('pd-content');

    renderTabs();
    renderGrid();

    els.tabs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-category]');
      if (!btn || btn.dataset.category === state.category) return;
      state.category = btn.dataset.category;
      update();
    });

    let searchTimer;
    els.search.addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => { state.query = els.search.value; update(); }, 180);
    });

    els.sort.addEventListener('change', () => { state.sort = els.sort.value; update(); });

    document.getElementById('catalog-reset').addEventListener('click', () => {
      state.category = 'all'; state.query = ''; state.sort = 'featured';
      els.search.value = ''; els.sort.value = 'featured';
      update();
    });

    els.grid.addEventListener('click', (e) => {
      const add = e.target.closest('[data-add]');
      if (add) { handleAdd(add); return; }
      const open = e.target.closest('[data-open]');
      if (open) openDialog(open.dataset.open);
    });

    // Dialog interactions
    document.getElementById('pd-close').addEventListener('click', closeDialog);
    els.dialog.addEventListener('click', (e) => { if (e.target === els.dialog) closeDialog(); });
    els.dialog.addEventListener('cancel', (e) => { e.preventDefault(); closeDialog(); });
    els.dialogContent.addEventListener('click', (e) => {
      const step = e.target.closest('[data-dq]');
      if (step) {
        dialogQty = Math.max(1, Math.min(20, dialogQty + Number(step.dataset.dq)));
        document.getElementById('pd-qty').textContent = dialogQty;
        document.getElementById('pd-sum').textContent = Firn.money(dialogProduct.price * dialogQty);
        return;
      }
      if (e.target.closest('#pd-add')) {
        const img = els.dialogContent.querySelector('.product-dialog__media img');
        Firn.cart.add(dialogProduct.id, dialogQty, img);
        closeDialog();
      }
    });

    document.addEventListener('langchange', () => {
      renderTabs();
      renderGrid();
      renderDialog();
    });
  }

  Firn.catalog = { init, state };
})();
