/* ==========================================================================
   animations.js — motion system
   - split-text word reveals
   - scroll reveals (text blocks, image curtains, staggered groups)
   - number counters
   - light-weight parallax (rAF-throttled, only for elements in view)
   - hero parallax, scroll progress bar
   - fly-to-cart effect
   Everything respects prefers-reduced-motion.
   ========================================================================== */
(function () {
  'use strict';

  window.Firn = window.Firn || {};

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const prefersReduced = () => motionQuery.matches;

  /* ---------- Split a heading into masked words ---------- */
  function splitWords(el) {
    let index = 0;
    const walk = (node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(' '));
            } else {
              const word = document.createElement('span');
              const inner = document.createElement('span');
              word.className = 'word';
              inner.className = 'word__inner';
              inner.style.setProperty('--i', index++);
              inner.textContent = part;
              word.appendChild(inner);
              frag.appendChild(word);
            }
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === Node.ELEMENT_NODE && !child.classList.contains('word')) {
          walk(child);
        }
      });
    };
    walk(el);
    el.classList.add('split');
  }

  function splitAll() {
    document.querySelectorAll('[data-split]').forEach(splitWords);
  }

  /* ---------- Scroll reveals ---------- */
  function setupReveals() {
    // Stagger direct [data-reveal] children of [data-reveal-stagger] parents
    document.querySelectorAll('[data-reveal-stagger]').forEach((parent) => {
      parent.querySelectorAll(':scope > [data-reveal]').forEach((child, i) => {
        child.style.setProperty('--reveal-delay', i * 90 + 'ms');
      });
    });

    const targets = document.querySelectorAll(
      '[data-reveal], [data-reveal-img], .split:not(.hero__title), .px-frame'
    );

    if (prefersReduced() || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    targets.forEach((el) => io.observe(el));
  }

  /* ---------- Counters ---------- */
  function setupCounters() {
    const counters = document.querySelectorAll('[data-count]');
    const format = new Intl.NumberFormat('de-CH');
    if (prefersReduced() || !('IntersectionObserver' in window)) {
      counters.forEach((el) => { el.textContent = format.format(Number(el.dataset.count)); });
      return;
    }
    counters.forEach((el) => { el.textContent = '0'; });

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        const el = entry.target;
        const end = Number(el.dataset.count);
        const duration = 1600;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 4);
          el.textContent = format.format(Math.round(end * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => io.observe(el));
  }

  /* ---------- Parallax ---------- */
  const parallaxItems = [];
  const parallaxVisible = new Set();
  let ticking = false;

  function setupParallax() {
    if (prefersReduced()) return;

    document.querySelectorAll('[data-parallax]').forEach((el) => {
      const item = {
        el,
        parent: el.parentElement,
        speed: parseFloat(el.dataset.parallax) || 0.1,
        axis: el.dataset.parallaxAxis || 'y'
      };
      parallaxItems.push(item);
    });

    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const item = parallaxItems.find((i) => i.parent === entry.target);
        // several items may share a parent — update all of them
        parallaxItems.filter((i) => i.parent === entry.target).forEach((i) => {
          if (entry.isIntersecting) parallaxVisible.add(i); else parallaxVisible.delete(i);
        });
        if (item) requestTick();
      });
    }, { rootMargin: '15% 0px 15% 0px' });
    new Set(parallaxItems.map((i) => i.parent)).forEach((p) => io.observe(p));
  }

  function updateParallax() {
    const vh = window.innerHeight;
    parallaxVisible.forEach((item) => {
      const rect = item.parent.getBoundingClientRect();
      const delta = rect.top + rect.height / 2 - vh / 2;
      let value = -delta * item.speed;
      if (item.axis === 'y') {
        const limit = rect.height * 0.095; // images are 120% tall inside their frame
        if (item.el.tagName === 'IMG') value = Math.max(-limit, Math.min(limit, value));
        item.el.style.translate = '0 ' + value.toFixed(1) + 'px';
      } else {
        item.el.style.translate = value.toFixed(1) + 'px 0';
      }
    });
  }

  /* ---------- Hero + progress bar ---------- */
  let heroMedia, heroContent, progressBar;

  function updateScrollEffects() {
    const y = window.scrollY;
    const vh = window.innerHeight;

    if (progressBar) {
      const max = document.documentElement.scrollHeight - vh;
      progressBar.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0).toFixed(4) + ')';
    }

    if (!prefersReduced() && heroMedia && y < vh * 1.3) {
      heroMedia.style.translate = '0 ' + (y * 0.28).toFixed(1) + 'px';
      if (heroContent) {
        heroContent.style.translate = '0 ' + (y * -0.1).toFixed(1) + 'px';
        heroContent.style.opacity = Math.max(0, 1 - y / (vh * 0.75)).toFixed(3);
      }
    }
  }

  function onFrame() {
    ticking = false;
    updateScrollEffects();
    updateParallax();
  }

  function requestTick() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(onFrame);
  }

  /* ---------- Cart micro-interactions ---------- */
  function bump(el) {
    if (!el) return;
    el.classList.remove('is-bump');
    void el.offsetWidth; // restart animation
    el.classList.add('is-bump');
    setTimeout(() => el.classList.remove('is-bump'), 700);
  }

  function bumpCart() {
    bump(document.getElementById('cart-toggle'));
    bump(document.getElementById('cart-count'));
  }

  /** A small circular thumbnail flies from the product to the cart icon. */
  function flyToCart(sourceEl, imageSrc) {
    const target = document.getElementById('cart-toggle');
    if (!target || !sourceEl || prefersReduced() || !sourceEl.getBoundingClientRect) {
      bumpCart();
      return;
    }
    const size = 56;
    const s = sourceEl.getBoundingClientRect();
    const t = target.getBoundingClientRect();
    const sx = s.left + s.width / 2 - size / 2;
    const sy = s.top + s.height / 2 - size / 2;
    const ex = t.left + t.width / 2 - size / 2;
    const ey = t.top + t.height / 2 - size / 2;
    const mx = sx + (ex - sx) * 0.5;
    const my = Math.min(sy, ey) - 90;

    const dot = document.createElement('div');
    dot.className = 'fly-dot';
    dot.style.backgroundImage = 'url("' + imageSrc + '")';
    document.body.appendChild(dot);

    const animation = dot.animate([
      { transform: 'translate(' + sx + 'px,' + sy + 'px) scale(1)', opacity: 1 },
      { transform: 'translate(' + mx + 'px,' + my + 'px) scale(0.85)', opacity: 1, offset: 0.5 },
      { transform: 'translate(' + ex + 'px,' + ey + 'px) scale(0.25)', opacity: 0.4 }
    ], { duration: 850, easing: 'cubic-bezier(.45,.05,.25,1)', fill: 'forwards' });

    animation.onfinish = () => { dot.remove(); bumpCart(); };
    animation.oncancel = () => dot.remove();
  }

  /* ---------- Init ---------- */
  function init() {
    heroMedia = document.querySelector('[data-hero-media]');
    heroContent = document.querySelector('[data-hero-content]');
    progressBar = document.querySelector('.scroll-progress span');

    splitAll();
    setupReveals();
    setupCounters();
    setupParallax();

    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', requestTick, { passive: true });
    requestTick();

    // Re-split translated headings after a language switch
    document.addEventListener('langchange', () => {
      document.querySelectorAll('[data-split]').forEach((el) => {
        const wasVisible = el.classList.contains('is-visible');
        el.classList.remove('split');
        splitWords(el);
        if (wasVisible) el.classList.add('is-visible');
      });
    });
  }

  /** Reveal the hero copy once the preloader is gone. */
  function startHero() {
    document.querySelectorAll('.hero [data-split], .hero__eyebrow, .hero__lead, .hero__actions, .hero__card, .hero__badge, .hero__scroll')
      .forEach((el) => el.classList.add('is-visible'));
    document.querySelector('.hero')?.classList.add('is-ready');
  }

  Firn.anim = { init, startHero, splitWords, flyToCart, bumpCart, requestTick, prefersReduced };
})();
