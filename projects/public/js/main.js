/**
 * Головний сценарій: інтернаціоналізація (UA/EN), шапка, пошук,
 * плавна поява блоків при прокрутці, паралакс і підписка на новини.
 */

(() => {
  const LANG_STORAGE_KEY = "tisto_teplo_lang_v1";
  let currentLang = loadInitialLang();

  function loadInitialLang() {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved && window.BakeryData.I18N[saved]) return saved;
    } catch {
      // Ігноруємо помилку сховища
    }
    return window.BakeryData.CONFIG.defaultLang;
  }

  function getLang() {
    return currentLang;
  }

  function t(key) {
    const dict = window.BakeryData.I18N[currentLang] || window.BakeryData.I18N.uk;
    return dict[key] ?? key;
  }

  function formatPrice(amount) {
    const currency = window.BakeryData.CONFIG.currency[currentLang] || "грн";
    return `${amount} ${currency}`;
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang === "uk" ? "uk" : "en";
    document.title = t("pageTitle");

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t("metaDescription"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key) el.innerHTML = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key) el.setAttribute("placeholder", t(key));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key) el.setAttribute("aria-label", t(key));
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang") === currentLang;
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });

    const yearEl = document.getElementById("current-year");
    const year = yearEl ? yearEl.textContent : String(new Date().getFullYear());
    const copyrightEl = document.getElementById("footer-copyright");
    if (copyrightEl) {
      copyrightEl.textContent = t("footerCopyright").replace("{year}", year);
    }
  }

  function setupLanguageSwitcher() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-lang");
        if (!nextLang || nextLang === currentLang || !window.BakeryData.I18N[nextLang]) return;
        currentLang = nextLang;
        try {
          localStorage.setItem(LANG_STORAGE_KEY, currentLang);
        } catch {
          // Ігноруємо
        }
        applyTranslations();
        window.BakeryCatalog.renderAll();
        window.BakeryCart.renderAll();
      });
    });
  }

  function setupHeaderAndMenu() {
    const header = document.getElementById("site-header");
    const menuToggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("main-navigation");

    const onScroll = () => {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 18);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (menuToggle && nav) {
      const closeMenu = () => {
        menuToggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      };

      menuToggle.addEventListener("click", () => {
        const expanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!expanded));
        nav.classList.toggle("is-open", !expanded);
      });

      nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeMenu();
      });
    }
  }

  function setupSearchPanel() {
    const searchToggle = document.getElementById("search-toggle");
    const searchPanel = document.getElementById("search-panel");
    const searchForm = document.getElementById("search-form");
    const searchInput = document.getElementById("site-search");
    const searchClear = document.getElementById("header-search-clear");

    if (!searchToggle || !searchPanel || !searchForm || !searchInput) return;

    const closeSearch = () => {
      searchPanel.hidden = true;
      searchToggle.setAttribute("aria-expanded", "false");
    };

    searchToggle.addEventListener("click", () => {
      const isHidden = searchPanel.hidden;
      searchPanel.hidden = !isHidden;
      searchToggle.setAttribute("aria-expanded", String(isHidden));
      if (isHidden) {
        setTimeout(() => searchInput.focus(), 40);
      }
    });

    searchInput.addEventListener("input", (e) => {
      const val = e.target.value;
      window.BakeryCatalog.setSearchQuery(val);
      const inlineClear = document.getElementById("catalog-search-clear");
      if (inlineClear) inlineClear.hidden = !val.trim();
      if (searchClear) searchClear.hidden = !val.trim();
    });

    if (searchClear) {
      searchClear.addEventListener("click", () => {
        window.BakeryCatalog.setSearchQuery("");
        searchClear.hidden = true;
        const inlineClear = document.getElementById("catalog-search-clear");
        if (inlineClear) inlineClear.hidden = true;
        searchInput.focus();
      });
    }

    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      window.BakeryCatalog.setSearchQuery(searchInput.value);
      closeSearch();
      const catalog = document.getElementById("catalog");
      if (catalog) catalog.scrollIntoView({ behavior: "smooth" });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !searchPanel.hidden) closeSearch();
    });
  }

  function setupScrollReveal() {
    const elements = document.querySelectorAll(".reveal-on-scroll");
    if (!elements.length) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -50px 0px", threshold: 0.08 }
    );

    elements.forEach((el) => observer.observe(el));
  }

  function setupParallax() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const targets = Array.from(document.querySelectorAll("[data-parallax]"));
    if (!targets.length) return;

    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight || 800;
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > vh + 100) return;
        const factor = parseFloat(el.getAttribute("data-parallax")) || 0.08;
        const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
        const shift = Math.max(-28, Math.min(28, centerOffset * factor * 180));
        el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.06)`;
      });
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }

  function setupNewsletter() {
    const form = document.getElementById("newsletter-form");
    const input = document.getElementById("newsletter-email");
    const feedback = document.getElementById("newsletter-feedback");
    if (!form || !input || !feedback) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedback.textContent = t("errorEmail");
        return;
      }
      feedback.textContent = t("newsletterSuccess").replace("{email}", email);
      input.value = "";
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const helpers = { getLang, t, formatPrice };
    applyTranslations();
    setupLanguageSwitcher();
    setupHeaderAndMenu();
    setupSearchPanel();
    window.BakeryCatalog.init(helpers);
    window.BakeryCart.init(helpers);
    setupScrollReveal();
    setupParallax();
    setupNewsletter();
  });
})();
