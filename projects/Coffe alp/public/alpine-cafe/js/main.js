/* ==========================================================================
   main.js — bootstraps the site and hosts smaller features:
   preloader, toast, language switch, reservation form (demo), "A day at Firn"
   panels, opening-hours status.
   ========================================================================== */
(function () {
  'use strict';

  window.Firn = window.Firn || {};

  /* ---------- Toast ---------- */
  let toastTimer;
  Firn.toast = function (message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 3200);
  };

  /* ---------- Preloader → hero intro ---------- */
  function runIntro() {
    const preloader = document.querySelector('.preloader');
    const heroImg = document.querySelector('.hero__media img');
    const reduced = Firn.anim.prefersReduced();

    const minDelay = new Promise((resolve) => setTimeout(resolve, reduced ? 0 : 1100));
    const imageReady = new Promise((resolve) => {
      if (!heroImg || heroImg.complete) { resolve(); return; }
      heroImg.addEventListener('load', resolve, { once: true });
      heroImg.addEventListener('error', resolve, { once: true });
    });
    const safety = new Promise((resolve) => setTimeout(resolve, 4000));

    Promise.race([Promise.all([minDelay, imageReady]), safety]).then(() => {
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-loaded');
      Firn.anim.startHero();
      if (preloader) setTimeout(() => preloader.remove(), reduced ? 0 : 1200);
    });
  }

  /* ---------- Language switch ---------- */
  function setupLanguage() {
    document.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.addEventListener('click', () => Firn.i18n.setLang(btn.dataset.lang));
    });
  }

  /* ---------- "A day at Firn" expanding panels ---------- */
  function setupDayPanels() {
    const panels = Array.from(document.querySelectorAll('.day-panel'));
    if (!panels.length) return;
    const canHover = window.matchMedia('(hover: hover)').matches;

    const activate = (panel) => {
      panels.forEach((p) => p.classList.toggle('is-active', p === panel));
    };
    panels.forEach((panel) => {
      panel.addEventListener('click', () => activate(panel));
      panel.addEventListener('focus', () => activate(panel));
      if (canHover) panel.addEventListener('mouseenter', () => activate(panel));
    });
  }

  /* ---------- Opening hours: highlight today + "Open now" ---------- */
  function setupOpeningHours() {
    const statusEl = document.getElementById('open-status');
    const rows = document.querySelectorAll('#hours-table tr');
    if (!statusEl || !rows.length) return;

    const dayIndex = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const schedule = (day) => (day >= 1 && day <= 5 ? [7.5, 18] : [7, 19]);
    const fmt = (h) => String(Math.floor(h)).padStart(2, '0') + ':' + (h % 1 ? '30' : '00');

    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Zurich', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(new Date());
    const get = (type) => parts.find((p) => p.type === type).value;
    const day = dayIndex[get('weekday')];
    const now = (Number(get('hour')) % 24) + Number(get('minute')) / 60;
    const [open, close] = schedule(day);

    rows.forEach((row) => {
      if (row.dataset.days.split(',').map(Number).includes(day)) row.classList.add('is-today');
    });

    if (now >= open && now < close) {
      statusEl.textContent = 'Open now · until ' + fmt(close);
      statusEl.classList.add('is-open');
    } else {
      const nextOpen = now < open ? open : schedule((day + 1) % 7)[0];
      statusEl.textContent = 'Closed · opens ' + (now < open ? 'today ' : 'tomorrow ') + fmt(nextOpen);
    }
  }

  /* ---------- Reservation form (demo — nothing is sent anywhere) ---------- */
  function setupReservation() {
    const form = document.getElementById('reservation-form');
    const confirmBox = document.getElementById('reservation-confirm');
    if (!form) return;

    const guests = document.getElementById('res-guests');
    const time = document.getElementById('res-time');
    const date = document.getElementById('res-date');

    // Guests 1–10
    guests.innerHTML = '<option value="" disabled>Select</option>';
    for (let g = 1; g <= 10; g++) {
      guests.insertAdjacentHTML('beforeend', '<option value="' + g + '"' + (g === 2 ? ' selected' : '') + '>' + g + (g === 1 ? ' guest' : ' guests') + '</option>');
    }

    // Time slots 08:00 – 17:30
    time.innerHTML = '<option value="" selected disabled>Select a time</option>';
    for (let m = 8 * 60; m <= 17 * 60 + 30; m += 30) {
      const label = String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
      time.insertAdjacentHTML('beforeend', '<option value="' + label + '">' + label + '</option>');
    }

    // Date limits (local time)
    const toISO = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const today = new Date();
    const max = new Date(); max.setDate(max.getDate() + 180);
    date.min = toISO(today);
    date.max = toISO(max);

    const validators = {
      name: (v) => (v.trim().length < 2 ? 'Please tell us your name.' : ''),
      email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Please enter a valid email address.'),
      phone: (v) => (/^[+()\d\s\-]{7,20}$/.test(v.trim()) ? '' : 'Please enter a valid phone number.'),
      guests: (v) => (v ? '' : 'Please choose the number of guests.'),
      date: (v) => {
        if (!v) return 'Please pick a date.';
        if (v < date.min) return 'Please choose today or a later date.';
        if (v > date.max) return 'Please choose a date within the next 6 months.';
        return '';
      },
      time: (v) => (v ? '' : 'Please choose a time.')
    };

    function check(field) {
      const input = form.elements[field];
      const message = validators[field](input.value);
      const error = document.getElementById('err-' + field);
      error.textContent = message;
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
      input.closest('.field').classList.toggle('has-error', Boolean(message));
      return !message;
    }

    Object.keys(validators).forEach((field) => {
      const input = form.elements[field];
      input.addEventListener('blur', () => check(field));
      input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true') check(field); });
      input.addEventListener('change', () => check(field));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault(); // nothing is sent anywhere — this is a demo
      const results = Object.keys(validators).map((f) => [f, check(f)]);
      const firstInvalid = results.find((r) => !r[1]);
      if (firstInvalid) { form.elements[firstInvalid[0]].focus(); return; }

      const [y, mo, d] = date.value.split('-').map(Number);
      const niceDate = new Intl.DateTimeFormat(Firn.i18n.lang === 'en' ? 'en-GB' : Firn.i18n.lang, {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
      }).format(new Date(y, mo - 1, d));
      const g = Number(guests.value);

      document.getElementById('confirm-name').textContent = form.elements.name.value.trim().split(/\s+/)[0];
      document.getElementById('confirm-guests').textContent = g + (g === 1 ? ' guest' : ' guests');
      document.getElementById('confirm-date').textContent = niceDate;
      document.getElementById('confirm-time').textContent = time.value;

      const list = document.getElementById('confirm-list');
      list.replaceChildren();
      [['Email', form.elements.email.value.trim()], ['Phone', form.elements.phone.value.trim()]]
        .concat(form.elements.note.value.trim() ? [['Note', form.elements.note.value.trim()]] : [])
        .forEach(([label, value]) => {
          const li = document.createElement('li');
          const strong = document.createElement('strong');
          const span = document.createElement('span');
          strong.textContent = label;
          span.textContent = value;
          li.append(strong, span);
          list.appendChild(li);
        });

      form.hidden = true;
      confirmBox.hidden = false;
      void confirmBox.offsetWidth;
      confirmBox.classList.add('is-shown');
      confirmBox.focus({ preventScroll: true });
      confirmBox.scrollIntoView({ behavior: Firn.anim.prefersReduced() ? 'auto' : 'smooth', block: 'center' });
    });

    document.getElementById('reservation-reset').addEventListener('click', () => {
      form.reset();
      guests.value = '2';
      Object.keys(validators).forEach((f) => {
        const input = form.elements[f];
        input.removeAttribute('aria-invalid');
        input.closest('.field').classList.remove('has-error');
        document.getElementById('err-' + f).textContent = '';
      });
      confirmBox.classList.remove('is-shown');
      confirmBox.hidden = true;
      form.hidden = false;
      form.elements.name.focus({ preventScroll: true });
    });
  }

  /* ---------- Misc ---------- */
  function setupMisc() {
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
    const toTop = document.getElementById('to-top');
    if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: Firn.anim.prefersReduced() ? 'auto' : 'smooth' }));
  }

  /* ---------- Boot ---------- */
  function boot() {
    if (Firn.i18n.lang !== 'en') Firn.i18n.apply();
    else document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === 'en')));

    Firn.anim.init();
    Firn.cart.init();
    Firn.catalog.init();
    Firn.menu.init();

    setupLanguage();
    setupDayPanels();
    setupOpeningHours();
    setupReservation();
    setupMisc();
    runIntro();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
