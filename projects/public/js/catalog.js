/**
 * Каталог товарів: рендеринг карток, фільтрація за категоріями,
 * сортування за ціною/назвою, пошук та модальне вікно деталей товару.
 */

window.BakeryCatalog = (() => {
  let state = {
    category: "all",
    sort: "featured",
    query: "",
    expanded: false
  };

  let activeDialogProductId = null;
  let dialogQty = 1;

  let getLang = () => "uk";
  let t = (key) => key;
  let formatPrice = (val) => `${val} грн`;

  function getFilteredProducts() {
    const lang = getLang();
    const q = state.query.trim().toLowerCase();

    let list = window.BakeryData.PRODUCTS.filter((product) => {
      const matchesCat = state.category === "all" || product.category === state.category;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = [
        product.name[lang],
        product.shortDescription[lang],
        product.ingredients[lang]
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    list = [...list].sort((a, b) => {
      switch (state.sort) {
        case "price-ascending":
          return a.price - b.price;
        case "price-descending":
          return b.price - a.price;
        case "name":
          return a.name[lang].localeCompare(b.name[lang], lang);
        default:
          return a.featuredOrder - b.featuredOrder;
      }
    });

    return list;
  }

  function renderCategories() {
    const container = document.getElementById("category-tabs");
    if (!container) return;
    const lang = getLang();

    container.innerHTML = window.BakeryData.CATEGORIES.map((cat) => {
      const active = state.category === cat.id;
      return `
        <button
          class="category-tab ${active ? "is-active" : ""}"
          type="button"
          data-category="${cat.id}"
          aria-pressed="${active ? "true" : "false"}"
        >
          ${cat.label[lang]}
        </button>
      `;
    }).join("");
  }

  function getCategoryLabel(categoryId) {
    const lang = getLang();
    const found = window.BakeryData.CATEGORIES.find((c) => c.id === categoryId);
    return found ? found.label[lang] : categoryId;
  }

  function renderGrid() {
    const grid = document.getElementById("product-grid");
    const feedback = document.getElementById("catalog-feedback");
    const loadMoreBtn = document.getElementById("load-more-btn");
    if (!grid) return;

    const lang = getLang();
    const filtered = getFilteredProducts();
    const initialCount = window.BakeryData.CONFIG.initialVisibleCount;
    const isDefaultUnfiltered = state.category === "all" && !state.query.trim();
    const showSlice = isDefaultUnfiltered && !state.expanded && filtered.length > initialCount;
    const visibleProducts = showSlice ? filtered.slice(0, initialCount) : filtered;

    if (feedback) {
      if (filtered.length === 0) {
        feedback.textContent = t("emptyCatalog");
      } else {
        feedback.textContent = t("foundCount").replace("{count}", String(filtered.length));
      }
    }

    if (loadMoreBtn) {
      if (isDefaultUnfiltered && filtered.length > initialCount) {
        loadMoreBtn.hidden = false;
        loadMoreBtn.textContent = state.expanded ? t("showLess") : t("showMore");
      } else {
        loadMoreBtn.hidden = true;
      }
    }

    if (visibleProducts.length === 0) {
      grid.innerHTML = "";
      return;
    }

    grid.innerHTML = visibleProducts
      .map((product, index) => {
        const badgeClass = product.badgeTone === "muted" ? "product-badge product-badge-muted" : "product-badge";
        const delay = (index % 4) * 50;
        return `
          <article class="product-card card-enter" style="animation-delay: ${delay}ms" data-product-id="${product.id}">
            <div class="product-image-wrap">
              <button
                class="product-image-link"
                type="button"
                data-action="details"
                data-product-id="${product.id}"
                aria-label="${product.name[lang]} — ${t("detailsBtn")}"
              >
                <img src="${product.image}" alt="${product.name[lang]}" loading="lazy">
              </button>
              <span class="${badgeClass}">${product.badge[lang]}</span>
              <button
                class="product-zoom-btn"
                type="button"
                data-action="details"
                data-product-id="${product.id}"
                aria-label="${t("detailsBtn")}: ${product.name[lang]}"
                title="${t("detailsBtn")}"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
                </svg>
              </button>
            </div>
            <div class="product-card-body">
              <div class="product-card-topline">
                <span class="product-category">${getCategoryLabel(product.category)}</span>
                <span class="product-weight">${product.weight[lang]}</span>
              </div>
              <h3>
                <button class="product-title-btn" type="button" data-action="details" data-product-id="${product.id}">
                  ${product.name[lang]}
                </button>
              </h3>
              <p class="product-description">${product.shortDescription[lang]}</p>
              <div class="product-card-footer">
                <strong class="product-price">${formatPrice(product.price)}</strong>
                <button
                  class="add-to-cart"
                  type="button"
                  data-action="add"
                  data-product-id="${product.id}"
                  aria-label="${t("addToCart")}: ${product.name[lang]}"
                >
                  <span class="add-label">${t("addToCart")}</span>
                  <span class="add-symbol" aria-hidden="true">+</span>
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function openProductDialog(productId) {
    const product = window.BakeryData.PRODUCTS.find((p) => p.id === productId);
    const dialog = document.getElementById("product-dialog");
    if (!product || !dialog) return;

    const lang = getLang();
    activeDialogProductId = productId;
    dialogQty = 1;

    document.getElementById("dialog-product-image").src = product.image;
    document.getElementById("dialog-product-image").alt = product.name[lang];
    document.getElementById("dialog-product-category").textContent = `${getCategoryLabel(product.category)} · ${product.weight[lang]}`;
    document.getElementById("dialog-product-title").textContent = product.name[lang];
    document.getElementById("dialog-product-description").textContent = product.fullDescription[lang];
    document.getElementById("dialog-product-ingredients").textContent = product.ingredients[lang];
    document.getElementById("dialog-product-baking").textContent = product.bakingNote[lang];
    document.getElementById("dialog-product-price").textContent = formatPrice(product.price);
    document.getElementById("dialog-qty-value").textContent = "1";

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    }
  }

  function setSearchQuery(q) {
    state.query = q;
    const inlineSearch = document.getElementById("catalog-search-input");
    const headerSearch = document.getElementById("site-search");
    if (inlineSearch && inlineSearch.value !== q) inlineSearch.value = q;
    if (headerSearch && headerSearch.value !== q) headerSearch.value = q;
    renderGrid();
  }

  function renderAll() {
    renderCategories();
    renderGrid();
  }

  function init(helpers) {
    getLang = helpers.getLang;
    t = helpers.t;
    formatPrice = helpers.formatPrice;

    const categoryTabs = document.getElementById("category-tabs");
    const sortSelect = document.getElementById("product-sort");
    const inlineSearch = document.getElementById("catalog-search-input");
    const inlineClear = document.getElementById("catalog-search-clear");
    const loadMoreBtn = document.getElementById("load-more-btn");
    const grid = document.getElementById("product-grid");
    const dialog = document.getElementById("product-dialog");
    const dialogClose = document.getElementById("dialog-close");
    const dialogAddBtn = document.getElementById("dialog-add-button");
    const qtyDec = document.getElementById("dialog-qty-dec");
    const qtyInc = document.getElementById("dialog-qty-inc");
    const qtyVal = document.getElementById("dialog-qty-value");

    if (categoryTabs) {
      categoryTabs.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-category]");
        if (!btn) return;
        state.category = btn.getAttribute("data-category");
        renderCategories();
        renderGrid();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        state.sort = e.target.value;
        renderGrid();
      });
    }

    if (inlineSearch) {
      inlineSearch.addEventListener("input", (e) => {
        setSearchQuery(e.target.value);
        if (inlineClear) inlineClear.hidden = !e.target.value.trim();
      });
    }

    if (inlineClear) {
      inlineClear.addEventListener("click", () => {
        setSearchQuery("");
        inlineClear.hidden = true;
      });
    }

    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", () => {
        state.expanded = !state.expanded;
        renderGrid();
      });
    }

    if (grid) {
      grid.addEventListener("click", (e) => {
        const addBtn = e.target.closest('button[data-action="add"]');
        if (addBtn) {
          const id = addBtn.getAttribute("data-product-id");
          window.BakeryCart.addItem(id, 1);

          // Коротка візуальна анімація підтвердження на кнопці
          const labelSpan = addBtn.querySelector(".add-label");
          const symbolSpan = addBtn.querySelector(".add-symbol");
          addBtn.classList.add("is-added");
          if (labelSpan) labelSpan.textContent = t("addedToCart");
          if (symbolSpan) symbolSpan.textContent = "✓";

          setTimeout(() => {
            addBtn.classList.remove("is-added");
            if (labelSpan) labelSpan.textContent = t("addToCart");
            if (symbolSpan) symbolSpan.textContent = "+";
          }, 950);
          return;
        }

        const detailsBtn = e.target.closest('button[data-action="details"]');
        if (detailsBtn) {
          const id = detailsBtn.getAttribute("data-product-id");
          openProductDialog(id);
        }
      });
    }

    if (qtyDec && qtyInc && qtyVal) {
      qtyDec.addEventListener("click", () => {
        if (dialogQty > 1) {
          dialogQty -= 1;
          qtyVal.textContent = String(dialogQty);
        }
      });
      qtyInc.addEventListener("click", () => {
        if (dialogQty < 20) {
          dialogQty += 1;
          qtyVal.textContent = String(dialogQty);
        }
      });
    }

    if (dialogAddBtn && dialog) {
      dialogAddBtn.addEventListener("click", () => {
        if (activeDialogProductId) {
          window.BakeryCart.addItem(activeDialogProductId, dialogQty);
          dialog.close();
        }
      });
    }

    if (dialogClose && dialog) {
      dialogClose.addEventListener("click", () => dialog.close());
      dialog.addEventListener("click", (e) => {
        if (e.target === dialog) dialog.close();
      });
    }

    renderAll();
  }

  return {
    init,
    renderAll,
    setSearchQuery
  };
})();
