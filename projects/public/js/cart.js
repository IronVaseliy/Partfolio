/**
 * Кошик, збереження у localStorage, синхронізація підсумку та оформлення замовлення.
 * Архітектура передбачає точку підключення реального API через window.BakeryOrderAdapter.
 */

window.BakeryCart = (() => {
  const STORAGE_KEY = "tisto_teplo_cart_v1";
  let items = [];
  let getLang = () => "uk";
  let t = (key) => key;
  let formatPrice = (val) => `${val} грн`;

  // Точка розширення для майбутньої інтеграції з реальним бекендом / платіжним шлюзом
  window.BakeryOrderAdapter = window.BakeryOrderAdapter || {
    async submitOrder(payload) {
      // У майбутньому тут може бути fetch('/api/orders', { method: 'POST', body: JSON.stringify(payload) })
      return {
        demo: true,
        orderNumber: String(Math.floor(1000 + Math.random() * 9000)),
        payload
      };
    }
  };

  function loadFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ігноруємо, якщо localStorage недоступний у приватному режимі
    }
  }

  function getProductById(productId) {
    return window.BakeryData.PRODUCTS.find((p) => p.id === productId);
  }

  function getTotalQuantity() {
    return items.reduce((sum, entry) => sum + entry.qty, 0);
  }

  function getSubtotal() {
    return items.reduce((sum, entry) => {
      const product = getProductById(entry.id);
      return product ? sum + product.price * entry.qty : sum;
    }, 0);
  }

  function getFulfillmentMode() {
    const checked = document.querySelector('input[name="fulfillment"]:checked');
    return checked ? checked.value : "pickup";
  }

  function getDeliveryCost(subtotal) {
    if (subtotal === 0) return 0;
    const mode = getFulfillmentMode();
    if (mode !== "delivery") return 0;
    return subtotal >= window.BakeryData.CONFIG.freeDeliveryThreshold
      ? 0
      : window.BakeryData.CONFIG.deliveryFee;
  }

  function showToast(message) {
    const region = document.getElementById("toast-region");
    if (!region) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    region.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("is-leaving");
      toast.addEventListener("animationend", () => toast.remove(), { once: true });
    }, 2400);
  }

  function pulseCartBadge() {
    const badge = document.getElementById("cart-count");
    if (!badge) return;
    badge.classList.remove("is-pulsing");
    void badge.offsetWidth;
    badge.classList.add("is-pulsing");
  }

  function addItem(productId, qty = 1) {
    const product = getProductById(productId);
    if (!product) return;

    const existing = items.find((item) => item.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      items.push({ id: productId, qty });
    }

    saveToStorage();
    renderAll();
    pulseCartBadge();

    const lang = getLang();
    showToast(t("toastAdded").replace("{name}", product.name[lang]));
  }

  function updateQuantity(productId, delta) {
    const index = items.findIndex((item) => item.id === productId);
    if (index === -1) return;

    items[index].qty += delta;
    if (items[index].qty <= 0) {
      const product = getProductById(productId);
      items.splice(index, 1);
      if (product) {
        showToast(t("toastRemoved").replace("{name}", product.name[getLang()]));
      }
    }

    saveToStorage();
    renderAll();
  }

  function removeItem(productId) {
    const product = getProductById(productId);
    items = items.filter((item) => item.id !== productId);
    saveToStorage();
    renderAll();
    if (product) {
      showToast(t("toastRemoved").replace("{name}", product.name[getLang()]));
    }
  }

  function clearCart() {
    if (items.length === 0) return;
    items = [];
    saveToStorage();
    renderAll();
    showToast(t("toastCleared"));
  }

  function renderCartBadge() {
    const count = getTotalQuantity();
    const badge = document.getElementById("cart-count");
    if (badge) {
      badge.textContent = String(count);
      badge.setAttribute("data-count", String(count));
    }
  }

  function renderCartPanel() {
    const container = document.getElementById("cart-items");
    const totalEl = document.getElementById("cart-total");
    const clearBtn = document.getElementById("cart-clear-btn");
    const checkoutBtn = document.getElementById("cart-checkout-btn");
    if (!container || !totalEl) return;

    const lang = getLang();
    const subtotal = getSubtotal();

    if (items.length === 0) {
      container.innerHTML = `<p class="cart-empty">${t("cartEmpty")}</p>`;
      totalEl.textContent = formatPrice(0);
      if (clearBtn) clearBtn.hidden = true;
      if (checkoutBtn) checkoutBtn.classList.add("is-muted");
      return;
    }

    if (clearBtn) clearBtn.hidden = false;
    if (checkoutBtn) checkoutBtn.classList.remove("is-muted");

    container.innerHTML = items
      .map((entry) => {
        const product = getProductById(entry.id);
        if (!product) return "";
        const lineTotal = product.price * entry.qty;
        return `
          <div class="cart-item" data-id="${product.id}">
            <img class="cart-item-thumb" src="${product.image}" alt="${product.name[lang]}" loading="lazy">
            <div class="cart-item-info">
              <div class="cart-item-head">
                <h3>${product.name[lang]}</h3>
                <button class="cart-item-remove" type="button" data-action="remove" data-id="${product.id}" aria-label="${product.name[lang]}">×</button>
              </div>
              <p class="cart-item-meta">${product.weight[lang]} · ${formatPrice(product.price)}</p>
              <div class="cart-item-bottom">
                <div class="cart-item-controls">
                  <button type="button" data-action="dec" data-id="${product.id}" aria-label="-">−</button>
                  <span>${entry.qty}</span>
                  <button type="button" data-action="inc" data-id="${product.id}" aria-label="+">+</button>
                </div>
                <strong class="cart-item-line-price">${formatPrice(lineTotal)}</strong>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    totalEl.textContent = formatPrice(subtotal);
  }

  function renderCheckoutSummary() {
    const listEl = document.getElementById("checkout-summary-list");
    const subtotalEl = document.getElementById("summary-subtotal");
    const deliveryEl = document.getElementById("summary-delivery");
    const totalEl = document.getElementById("summary-total");
    if (!listEl || !subtotalEl || !deliveryEl || !totalEl) return;

    const lang = getLang();
    const subtotal = getSubtotal();
    const deliveryCost = getDeliveryCost(subtotal);
    const total = subtotal + deliveryCost;

    if (items.length === 0) {
      listEl.innerHTML = `
        <div class="summary-empty-state">
          <p>${t("summaryEmpty")}</p>
          <a class="button button-outline button-sm" href="#catalog">${t("summaryGoCatalog")}</a>
        </div>
      `;
    } else {
      listEl.innerHTML = items
        .map((entry) => {
          const product = getProductById(entry.id);
          if (!product) return "";
          return `
            <div class="summary-item">
              <img src="${product.image}" alt="${product.name[lang]}" loading="lazy">
              <div class="summary-item-copy">
                <strong>${product.name[lang]}</strong>
                <span>${entry.qty} × ${formatPrice(product.price)}</span>
              </div>
              <div class="summary-item-actions">
                <div class="mini-qty">
                  <button type="button" data-action="dec" data-id="${product.id}" aria-label="-">−</button>
                  <span>${entry.qty}</span>
                  <button type="button" data-action="inc" data-id="${product.id}" aria-label="+">+</button>
                </div>
                <strong>${formatPrice(product.price * entry.qty)}</strong>
              </div>
            </div>
          `;
        })
        .join("");
    }

    subtotalEl.textContent = formatPrice(subtotal);
    const mode = getFulfillmentMode();
    if (mode === "pickup") {
      deliveryEl.textContent = t("summaryDeliveryPickup");
    } else if (deliveryCost === 0 && subtotal > 0) {
      deliveryEl.textContent = t("summaryDeliveryFree");
    } else {
      deliveryEl.textContent = formatPrice(deliveryCost);
    }
    totalEl.textContent = formatPrice(total);
  }

  function renderAll() {
    renderCartBadge();
    renderCartPanel();
    renderCheckoutSummary();
  }

  function openCart() {
    const panel = document.getElementById("cart-panel");
    const backdrop = document.getElementById("cart-backdrop");
    if (!panel || !backdrop) return;
    backdrop.hidden = false;
    requestAnimationFrame(() => {
      panel.classList.add("is-open");
      backdrop.classList.add("is-visible");
    });
    panel.setAttribute("aria-hidden", "false");
    document.body.classList.add("has-open-cart");
    const closeBtn = panel.querySelector(".cart-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeCart() {
    const panel = document.getElementById("cart-panel");
    const backdrop = document.getElementById("cart-backdrop");
    if (!panel || !backdrop) return;
    panel.classList.remove("is-open");
    backdrop.classList.remove("is-visible");
    panel.setAttribute("aria-hidden", "true");
    document.body.classList.remove("has-open-cart");
    setTimeout(() => {
      if (!panel.classList.contains("is-open")) {
        backdrop.hidden = true;
      }
    }, 450);
  }

  function setupFulfillmentToggle() {
    const radios = document.querySelectorAll('input[name="fulfillment"]');
    const addressField = document.getElementById("delivery-address-field");
    const addressInput = document.getElementById("delivery-address");
    if (!addressField || !addressInput) return;

    const sync = () => {
      const isDelivery = getFulfillmentMode() === "delivery";
      addressField.hidden = !isDelivery;
      addressInput.required = isDelivery;
      if (!isDelivery) {
        addressInput.setCustomValidity("");
        clearFieldError("delivery-address");
      }
      renderCheckoutSummary();
    };

    radios.forEach((radio) => radio.addEventListener("change", sync));
    sync();
  }

  function setFieldError(inputId, message) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(`${inputId}-error`);
    if (input) input.classList.add("has-error");
    if (err) err.textContent = message;
  }

  function clearFieldError(inputId) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(`${inputId}-error`);
    if (input) input.classList.remove("has-error");
    if (err) err.textContent = "";
  }

  function setupOrderForm() {
    const form = document.getElementById("order-form");
    const dateInput = document.getElementById("order-date");
    const feedback = document.getElementById("form-feedback");
    if (!form) return;

    if (dateInput) {
      const today = new Date().toISOString().split("T")[0];
      dateInput.min = today;
      if (!dateInput.value) dateInput.value = today;
    }

    ["customer-name", "customer-phone", "customer-email", "delivery-address", "order-date", "order-time"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", () => clearFieldError(id));
        el.addEventListener("change", () => clearFieldError(id));
      }
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (feedback) {
        feedback.textContent = "";
        feedback.classList.remove("is-error");
      }

      if (items.length === 0) {
        if (feedback) {
          feedback.textContent = t("errorEmptyCart");
          feedback.classList.add("is-error");
        }
        return;
      }

      const name = document.getElementById("customer-name")?.value.trim() || "";
      const phone = document.getElementById("customer-phone")?.value.trim() || "";
      const email = document.getElementById("customer-email")?.value.trim() || "";
      const address = document.getElementById("delivery-address")?.value.trim() || "";
      const date = document.getElementById("order-date")?.value || "";
      const time = document.getElementById("order-time")?.value || "";
      const note = document.getElementById("order-note")?.value.trim() || "";
      const mode = getFulfillmentMode();

      let hasError = false;
      if (name.length < 2) {
        setFieldError("customer-name", t("errorName"));
        hasError = true;
      }
      const digitsOnly = phone.replace(/\D/g, "");
      if (digitsOnly.length < 9) {
        setFieldError("customer-phone", t("errorPhone"));
        hasError = true;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError("customer-email", t("errorEmail"));
        hasError = true;
      }
      if (mode === "delivery" && address.length < 5) {
        setFieldError("delivery-address", t("errorAddress"));
        hasError = true;
      }
      if (!date) {
        setFieldError("order-date", t("errorDate"));
        hasError = true;
      }
      if (!time) {
        setFieldError("order-time", t("errorTime"));
        hasError = true;
      }

      if (hasError) return;

      const lang = getLang();
      const subtotal = getSubtotal();
      const deliveryCost = getDeliveryCost(subtotal);
      const total = subtotal + deliveryCost;

      const payload = {
        customer: { name, phone, email },
        fulfillment: mode,
        address: mode === "delivery" ? address : null,
        date,
        time,
        note,
        lang,
        items: items.map((entry) => {
          const p = getProductById(entry.id);
          return {
            id: entry.id,
            name: p ? p.name[lang] : entry.id,
            qty: entry.qty,
            unitPrice: p ? p.price : 0
          };
        }),
        subtotal,
        deliveryCost,
        total
      };

      const result = await window.BakeryOrderAdapter.submitOrder(payload);
      showOrderConfirmation(result);
    });
  }

  function showOrderConfirmation(result) {
    const dialog = document.getElementById("order-success-dialog");
    if (!dialog) return;

    const { orderNumber, payload } = result;
    const titleEl = document.getElementById("success-dialog-title");
    const subEl = document.getElementById("success-dialog-subtitle");
    const detailEl = document.getElementById("success-dialog-fulfillment");
    const itemsEl = document.getElementById("success-dialog-items");
    const totalEl = document.getElementById("success-dialog-total");

    if (titleEl) {
      titleEl.textContent = t("orderSuccessTitle").replace("{num}", orderNumber);
    }
    if (subEl) {
      subEl.textContent = t("orderSuccessSubtitle").replace("{name}", payload.customer.name);
    }
    if (detailEl) {
      const tpl = payload.fulfillment === "delivery"
        ? t("orderSuccessFulfillmentDelivery").replace("{address}", payload.address)
        : t("orderSuccessFulfillmentPickup");
      detailEl.textContent = tpl.replace("{date}", payload.date).replace("{time}", payload.time);
    }
    if (itemsEl) {
      itemsEl.innerHTML = payload.items
        .map((item) => `<li><span>${item.name} × ${item.qty}</span><strong>${formatPrice(item.unitPrice * item.qty)}</strong></li>`)
        .join("");
    }
    if (totalEl) {
      totalEl.textContent = t("orderSuccessTotal").replace("{total}", formatPrice(payload.total));
    }

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    }
  }

  function init(helpers) {
    getLang = helpers.getLang;
    t = helpers.t;
    formatPrice = helpers.formatPrice;
    items = loadFromStorage();

    const cartToggle = document.getElementById("cart-toggle");
    const cartClose = document.getElementById("cart-close");
    const backdrop = document.getElementById("cart-backdrop");
    const cartItemsContainer = document.getElementById("cart-items");
    const summaryContainer = document.getElementById("checkout-summary-list");
    const checkoutBtn = document.getElementById("cart-checkout-btn");
    const clearBtn = document.getElementById("cart-clear-btn");
    const successDialog = document.getElementById("order-success-dialog");
    const successClose = document.getElementById("success-dialog-close");

    if (cartToggle) cartToggle.addEventListener("click", openCart);
    if (cartClose) cartClose.addEventListener("click", closeCart);
    if (backdrop) backdrop.addEventListener("click", closeCart);
    if (checkoutBtn) checkoutBtn.addEventListener("click", closeCart);
    if (clearBtn) clearBtn.addEventListener("click", clearCart);

    const handleQtyClick = (event) => {
      const btn = event.target.closest("button[data-action]");
      if (!btn) return;
      const action = btn.getAttribute("data-action");
      const id = btn.getAttribute("data-id");
      if (action === "inc") updateQuantity(id, 1);
      if (action === "dec") updateQuantity(id, -1);
      if (action === "remove") removeItem(id);
    };

    if (cartItemsContainer) cartItemsContainer.addEventListener("click", handleQtyClick);
    if (summaryContainer) summaryContainer.addEventListener("click", handleQtyClick);

    if (successClose && successDialog) {
      successClose.addEventListener("click", () => {
        successDialog.close();
      });
      successDialog.addEventListener("click", (e) => {
        if (e.target === successDialog) successDialog.close();
      });
    }

    setupFulfillmentToggle();
    setupOrderForm();
    renderAll();
  }

  return {
    init,
    addItem,
    renderAll
  };
})();
