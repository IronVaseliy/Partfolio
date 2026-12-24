/* ==========================================================================
   cart.js — shopping cart (state, localStorage persistence, drawer UI)
   Only ids + quantities are stored; prices always come from products.js.
   ========================================================================== */
(function () {
  'use strict';

  window.Firn = window.Firn || {};

  const STORAGE_KEY = 'firn.cart.v1';
  const MAX_QTY = 20;

  let items = [];          // [{ id, qty }]
  let renderedIds = new Set();
  let lastFocus = null;

  const els = {};

  /* ---------- State ---------- */
  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (!Array.isArray(raw)) return [];
      // keep only valid products with sane quantities
      return raw
        .filter((i) => i && Firn.getProduct(i.id) && Number.isInteger(i.qty) && i.qty > 0)
        .map((i) => ({ id: i.id, qty: Math.min(i.qty, MAX_QTY) }));
    } catch (e) {
      return [];
    }
  }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch (e) { /* ignore */ }
  }

  const count = () => items.reduce((sum, i) => sum + i.qty, 0);
  const total = () => items.reduce((sum, i) => sum + i.qty * Firn.getProduct(i.id).price, 0);

  function commit() {
    save();
    render();
    document.dispatchEvent(new CustomEvent('cart:change', { detail: { count: count(), total: total() } }));
  }

  function add(id, qty, source) {
    const product = Firn.getProduct(id);
    if (!product) return;
    qty = Math.max(1, Math.min(MAX_QTY, qty || 1));
    const existing = items.find((i) => i.id === id);
    if (existing) existing.qty = Math.min(MAX_QTY, existing.qty + qty);
    else items.push({ id, qty });
    commit();
    if (source && Firn.anim) Firn.anim.flyToCart(source, product.image);
    else if (Firn.anim) Firn.anim.bumpCart();
  }

  function setQty(id, qty) {
    const item = items.find((i) => i.id === id);
    if (!item) return;
    if (qty <= 0) return remove(id);
    item.qty = Math.min(MAX_QTY, qty);
    commit();
  }

  function remove(id) {
    items = items.filter((i) => i.id !== id);
    commit();
  }

  function clear() {
    items = [];
    commit();
  }

  /* ---------- Rendering ---------- */
  function render() {
    const t = Firn.i18n.t;
    const n = count();

    els.count.textContent = n;
    els.count.classList.toggle('is-empty', n === 0);
    els.badge.textContent = n;
    els.toggle.setAttribute('aria-label', 'Open cart (' + n + ')');
    els.total.textContent = Firn.money(total());
    els.foot.hidden = n === 0;

    // remember focus to restore after re-render
    const active = document.activeElement;
    const focusKey = active && els.body.contains(active) && active.dataset.action
      ? active.dataset.action + ':' + active.dataset.id : null;

    if (n === 0) {
      els.body.innerHTML =
        '<div class="cart-empty">' +
          '<svg aria-hidden="true"><use href="#i-bag"/></svg>' +
          '<p class="cart-empty__title">' + t('cart.emptyTitle') + '</p>' +
          '<p>' + t('cart.emptyText') + '</p>' +
          '<a class="btn btn--outline" href="#menu" data-close-cart><span>' + t('cart.browse') + '</span></a>' +
        '</div>';
      renderedIds = new Set();
      return;
    }

    const list = document.createElement('ul');
    list.className = 'cart-list';

    items.forEach((item) => {
      const p = Firn.getProduct(item.id);
      const name = Firn.localized(p).name;
      const li = document.createElement('li');
      li.className = 'cart-item' + (renderedIds.has(item.id) ? '' : ' is-new');
      li.dataset.id = item.id;
      li.innerHTML =
        '<img class="cart-item__img" src="' + p.image + '" alt="" width="80" height="80">' +
        '<div class="cart-item__info">' +
          '<h3 class="cart-item__name"></h3>' +
          '<p class="cart-item__meta">' + p.size + ' · ' + Firn.money(p.price) + '</p>' +
          '<div class="qty" role="group" aria-label="Quantity">' +
            '<button type="button" class="qty__btn" data-action="dec" data-id="' + item.id + '" aria-label="Decrease quantity"><svg aria-hidden="true"><use href="#i-minus"/></svg></button>' +
            '<span class="qty__value" aria-live="polite">' + item.qty + '</span>' +
            '<button type="button" class="qty__btn" data-action="inc" data-id="' + item.id + '" aria-label="Increase quantity"><svg aria-hidden="true"><use href="#i-plus"/></svg></button>' +
          '</div>' +
        '</div>' +
        '<div class="cart-item__side">' +
          '<span class="cart-item__price">' + Firn.money(p.price * item.qty) + '</span>' +
          '<button type="button" class="cart-item__remove" data-action="remove" data-id="' + item.id + '" aria-label="Remove"><svg aria-hidden="true"><use href="#i-trash"/></svg></button>' +
        '</div>';
      li.querySelector('.cart-item__name').textContent = name;
      li.querySelector('.cart-item__remove').setAttribute('aria-label', 'Remove ' + name);
      list.appendChild(li);
    });

    els.body.replaceChildren(list);
    renderedIds = new Set(items.map((i) => i.id));

    if (focusKey) {
      const [action, id] = focusKey.split(':');
      const target = els.body.querySelector('[data-action="' + action + '"][data-id="' + id + '"]')
        || els.body.querySelector('[data-action="inc"]');
      if (target) target.focus({ preventScroll: true });
    }
  }

  /* ---------- Drawer open / close ---------- */
  function open() {
    if (els.cart.classList.contains('is-open')) return;
    lastFocus = document.activeElement;
    els.overlay.hidden = false;
    els.cart.removeAttribute('inert');
    els.cart.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    els.toggle.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      els.overlay.classList.add('is-open');
      els.cart.classList.add('is-open');
    }));
    setTimeout(() => els.closeBtn.focus({ preventScroll: true }), 120);
  }

  function close() {
    if (!els.cart.classList.contains('is-open')) return;
    els.overlay.classList.remove('is-open');
    els.cart.classList.remove('is-open');
    els.cart.setAttribute('aria-hidden', 'true');
    els.cart.setAttribute('inert', '');
    els.toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
    setTimeout(() => { if (!els.cart.classList.contains('is-open')) els.overlay.hidden = true; }, 520);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  function trapFocus(e) {
    if (e.key !== 'Tab' || !els.cart.classList.contains('is-open')) return;
    const focusable = els.cart.querySelectorAll('a[href], button:not([disabled]):not([hidden])');
    const visible = Array.from(focusable).filter((el) => el.offsetParent !== null);
    if (!visible.length) return;
    const first = visible[0];
    const last = visible[visible.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------- Init ---------- */
  function init() {
    els.cart = document.getElementById('cart');
    els.overlay = document.getElementById('cart-overlay');
    els.toggle = document.getElementById('cart-toggle');
    els.closeBtn = document.getElementById('cart-close');
    els.body = document.getElementById('cart-body');
    els.foot = document.getElementById('cart-foot');
    els.total = document.getElementById('cart-total');
    els.count = document.getElementById('cart-count');
    els.badge = document.getElementById('cart-badge');

    items = load();
    render();

    els.toggle.addEventListener('click', open);
    els.closeBtn.addEventListener('click', close);
    els.overlay.addEventListener('click', close);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
      trapFocus(e);
    });

    els.body.addEventListener('click', (e) => {
      if (e.target.closest('[data-close-cart]')) { close(); return; }
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const id = btn.dataset.id;
      const item = items.find((i) => i.id === id);
      if (!item) return;
      if (btn.dataset.action === 'inc') setQty(id, item.qty + 1);
      if (btn.dataset.action === 'dec') setQty(id, item.qty - 1);
      if (btn.dataset.action === 'remove') {
        const li = btn.closest('.cart-item');
        if (li && !Firn.anim.prefersReduced()) {
          li.classList.add('is-removing');
          setTimeout(() => remove(id), 320);
        } else {
          remove(id);
        }
      }
    });

    document.getElementById('cart-clear').addEventListener('click', clear);
    document.getElementById('cart-checkout').addEventListener('click', () => {
      Firn.toast(Firn.i18n.t('cart.demoToast'));
    });

    // Keep the cart in sync between tabs and after language switches
    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_KEY) { items = load(); render(); }
    });
    document.addEventListener('langchange', render);
  }

  Firn.cart = { init, add, remove, setQty, clear, open, close, count, total, get items() { return items.slice(); } };
})();
