/* ==========================================================================
   menu.js — site navigation: header scroll state, mobile menu, active links
   ========================================================================== */
(function () {
  'use strict';

  window.Firn = window.Firn || {};

  const DESKTOP_BREAKPOINT = 1100;
  let header, burger, mobileNav;

  /* ---------- Header: transparent over the hero, solid after scrolling ---------- */
  function updateHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  }

  /* ---------- Mobile menu ---------- */
  function openMenu() {
    mobileNav.classList.add('is-open');
    mobileNav.removeAttribute('inert');
    mobileNav.setAttribute('aria-hidden', 'false');
    burger.classList.add('is-open');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('no-scroll', 'menu-open');
  }

  function closeMenu() {
    if (!mobileNav.classList.contains('is-open')) return;
    mobileNav.classList.remove('is-open');
    mobileNav.setAttribute('inert', '');
    mobileNav.setAttribute('aria-hidden', 'true');
    burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('no-scroll', 'menu-open');
  }

  /* ---------- Highlight the link of the section in view ---------- */
  function setupActiveLinks() {
    const links = Array.from(document.querySelectorAll('.main-nav .nav-link'));
    const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    if (!('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => { a.classList.remove('is-active'); a.removeAttribute('aria-current'); });
        const link = map.get(entry.target.id);
        if (link) { link.classList.add('is-active'); link.setAttribute('aria-current', 'true'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    map.forEach((_, id) => {
      const section = document.getElementById(id);
      if (section) io.observe(section);
    });
  }

  function init() {
    header = document.getElementById('site-header');
    burger = document.getElementById('burger');
    mobileNav = document.getElementById('mobile-nav');

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });

    burger.addEventListener('click', () => {
      if (mobileNav.classList.contains('is-open')) closeMenu(); else openMenu();
    });
    mobileNav.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
    window.addEventListener('resize', () => { if (window.innerWidth >= DESKTOP_BREAKPOINT) closeMenu(); });

    // Close the mobile menu before the cart opens
    document.getElementById('cart-toggle').addEventListener('click', closeMenu);

    setupActiveLinks();
  }

  Firn.menu = { init, closeMenu };
})();
