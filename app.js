// TOYOSANT (@somostoyosant) — Lógica de Catálogo, Tu Garaje, Diagnóstico, Cashea y WhatsApp

const WHATSAPP_NUMBER = "584127456209";
const CASHEA_MIN_USD = 25;

const CASHEA_LEVELS = [
  { id: 1, label: "Nivel 1 (50% inicial)", downRate: 0.50 },
  { id: 2, label: "Nivel 2 (40% inicial)", downRate: 0.40 },
  { id: 3, label: "Nivel 3 (30% inicial)", downRate: 0.30 },
  { id: 4, label: "Nivel 4 (20% inicial)", downRate: 0.20 },
  { id: 5, label: "Nivel 5 (10% inicial)", downRate: 0.10 },
  { id: 6, label: "Nivel 6 (0% inicial)", downRate: 0.00 }
];

const PRODUCTS = [
  {
    id: "bujias-denso-pack4",
    name: "Pack 4 Bujías Denso Originales (Caja Roja Toyota)",
    brand: "Denso",
    oem: "90919-01164",
    category: "Encendido",
    makes: ["Toyota"],
    models: ["Corolla", "Hilux", "Land Cruiser"],
    price: 19.00,
    image: "assets/bujias-denso.jpg",
    imageFit: "cover"
  },
  {
    id: "mobil1-10w30-galon",
    name: "Aceite Sintético Mobil 1 Super 10W-30 (Galón)",
    brand: "Mobil 1",
    oem: "M1-10W30-GAL",
    category: "Lubricantes",
    makes: ["Toyota", "Chevrolet"],
    models: ["Corolla", "Land Cruiser", "Hilux", "Aveo Speed", "Silverado", "Optra"],
    price: 34.00,
    image: "assets/mobil1-10w30.jpg",
    imageFit: "contain"
  },
  {
    id: "pastillas-acdelco-aveo",
    name: "Pastillas de Freno Delanteras ACDelco",
    brand: "ACDelco",
    oem: "19347582",
    category: "Frenos",
    makes: ["Chevrolet"],
    models: ["Aveo Speed", "Optra"],
    price: 26.00,
    image: "assets/pastillas-acdelco.jpg",
    imageFit: "contain"
  },
  {
    id: "pastillas-toyota-corolla",
    name: "Pastillas de Freno Cerámicas Toyota Genuine Parts",
    brand: "Toyota",
    oem: "04465-02220",
    category: "Frenos",
    makes: ["Toyota"],
    models: ["Corolla"],
    price: 38.00,
    image: "assets/pastillas-toyota.jpg",
    imageFit: "contain"
  },
  {
    id: "filtro-aceite-toyota",
    name: "Filtro de Aceite Original Toyota",
    brand: "Toyota",
    oem: "90915-YZZF2",
    category: "Filtros",
    makes: ["Toyota"],
    models: ["Corolla", "Hilux", "Land Cruiser"],
    price: 8.00,
    image: "assets/filtro-aceite-toyota.jpg",
    imageFit: "contain"
  },
  {
    id: "filtro-gasolina-acdelco",
    name: "Filtro de Gasolina ACDelco",
    brand: "ACDelco",
    oem: "GF-652-AC",
    category: "Filtros",
    makes: ["Chevrolet"],
    models: ["Aveo Speed", "Optra", "Silverado"],
    price: 9.00,
    image: "assets/filtro-gasolina-acdelco.jpg",
    imageFit: "contain"
  },
  {
    id: "amortiguadores-corolla",
    name: "Kit de Amortiguadores Delanteros Toyota Corolla",
    brand: "Toyota",
    oem: "48510-09K70",
    category: "Suspensión",
    makes: ["Toyota"],
    models: ["Corolla"],
    price: 115.00,
    image: "assets/amortiguadores-corolla.webp",
    imageFit: "contain"
  },
  {
    id: "liga-frenos-dot4",
    name: "Liga de Frenos DOT 4 ACDelco (Complemento ideal)",
    brand: "ACDelco",
    oem: "88901244",
    category: "Frenos",
    makes: ["Toyota", "Chevrolet"],
    models: ["Corolla", "Land Cruiser", "Hilux", "Aveo Speed", "Silverado", "Optra"],
    price: 6.50,
    image: "assets/liga-dot4-acdelco.jpg",
    imageFit: "contain"
  }
];

const SYMPTOMS = {
  consumo: {
    title: "Kit Afinación de Combustión y Flujo",
    desc: "Recupera respuesta del acelerador y estabiliza el consumo de combustible con chispa original y filtración limpia.",
    productIds: ["bujias-denso-pack4", "filtro-aceite-toyota"]
  },
  frenos: {
    title: "Kit Frenado Seguro (Cero Chillidos)",
    desc: "Elimina vibraciones y recupera el tacto firme del pedal con fricción cerámica/ACDelco y líquido DOT 4 nuevo.",
    productIds: ["pastillas-acdelco-aveo", "liga-frenos-dot4"]
  },
  aceite: {
    title: "Kit Cambio de Aceite para Viaje Largo",
    desc: "Protección térmica sintética para altas exigencias en carretera con filtración de grado OEM.",
    productIds: ["mobil1-10w30-galon", "filtro-aceite-toyota"]
  }
};

// Íconos SVG técnicos por categoría para nitidez total sin dependencias externas
const CATEGORY_SVGS = {
  Encendido: `<svg width="58" height="58" viewBox="0 0 64 64" fill="none" stroke="#D91A1A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M26 8h12v10H26z" stroke="#E5E5E5"/><path d="M24 18h16v14H24z"/><path d="M27 32h10v14l-5 8-5-8V32z" stroke="#FFD700"/><path d="M24 23h16M24 27h16" stroke="#A3A3A3"/><path d="M32 54v5" stroke="#FFD700"/></svg>`,
  Lubricantes: `<svg width="58" height="58" viewBox="0 0 64 64" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M24 10h12l4 8h8v34a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V22l8-12z" stroke="#E5E5E5"/><path d="M28 10V6h8v4" stroke="#D91A1A"/><rect x="23" y="28" width="18" height="14" rx="2" stroke="#FFD700"/><path d="M32 31v8" stroke="#D91A1A"/></svg>`,
  Frenos: `<svg width="58" height="58" viewBox="0 0 64 64" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="20" stroke="#E5E5E5"/><circle cx="32" cy="32" r="8" stroke="#D91A1A"/><path d="M44 14a22 22 0 0 1 6 18h-8a14 14 0 0 0-4-10l6-8z" fill="rgba(255,215,0,0.16)" stroke="#FFD700"/></svg>`,
  Filtros: `<svg width="58" height="58" viewBox="0 0 64 64" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="18" y="14" width="28" height="38" rx="4" stroke="#E5E5E5"/><path d="M22 14v-4h20v4" stroke="#FFD700"/><path d="M18 24h28M18 42h28" stroke="#D91A1A"/><path d="M26 28v10M32 28v10M38 28v10" stroke="#A3A3A3"/></svg>`,
  "Suspensión": `<svg width="58" height="58" viewBox="0 0 64 64" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="10" r="4" stroke="#FFD700"/><circle cx="32" cy="54" r="4" stroke="#FFD700"/><path d="M24 18h16l-16 7 16 7-16 7 16 7H24" stroke="#D91A1A"/><path d="M32 14v36" stroke="#E5E5E5"/></svg>`
};

function formatUSD(amount) {
  return `$${Number(amount).toFixed(2)}`;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}

/**
 * Calcula el desglose Cashea en centavos enteros para evitar errores de punto flotante.
 * Compras menores a $25 no califican.
 */
function calculateCasheaPlan(amount, levelId = 1) {
  const safeAmount = Math.max(0, Number(amount) || 0);
  const level = CASHEA_LEVELS.find((l) => l.id === Number(levelId)) || CASHEA_LEVELS[0];
  const eligible = safeAmount >= CASHEA_MIN_USD;
  const totalCents = Math.round(safeAmount * 100);
  const downCents = Math.round(totalCents * level.downRate);
  const financedCents = totalCents - downCents;
  const installmentCents = Math.round(financedCents / 3);

  return {
    eligible,
    missing: eligible ? 0 : (Math.round(CASHEA_MIN_USD * 100) - totalCents) / 100,
    level,
    total: totalCents / 100,
    downPayment: downCents / 100,
    installment: installmentCents / 100
  };
}

function filterProducts(products, { brand = "all", model = "all", category = "all", query = "" } = {}) {
  const q = query.trim().toLowerCase();
  return products.filter((p) => {
    if (brand !== "all" && !p.makes.includes(brand)) return false;
    if (model !== "all" && !p.models.includes(model)) return false;
    if (category !== "all" && p.category !== category) return false;
    if (q) {
      const haystack = `${p.name} ${p.brand} ${p.oem} ${p.category} ${p.models.join(" ")}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

function buildWhatsAppUrl(cartItems, { paymentMethod = "Contado", levelId = 1 } = {}) {
  if (!cartItems.length) return `https://wa.me/${WHATSAPP_NUMBER}`;
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const plan = calculateCasheaPlan(subtotal, levelId);
  const useCashea = paymentMethod === "Cashea" && plan.eligible;

  const lines = [
    "Hola TOYOSANT, quiero confirmar este pedido:",
    ""
  ];
  cartItems.forEach((item) => {
    lines.push(`• ${item.qty}x ${item.name} (OEM: ${item.oem}) — ${formatUSD(item.price * item.qty)}`);
  });
  lines.push("");
  lines.push(`Subtotal: ${formatUSD(subtotal)}`);
  if (useCashea) {
    lines.push(`Método: Cashea — ${plan.level.label}`);
    lines.push(`Inicial hoy: ${formatUSD(plan.downPayment)} + 3 cuotas quincenales de ${formatUSD(plan.installment)} sin interés`);
  } else {
    lines.push("Método: Contado");
  }
  lines.push("Tienda: Tinaquillo, Cojedes (@somostoyosant)");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function buildQuoteWhatsAppUrl({ query = "", brand = "all", model = "all", category = "all" } = {}) {
  const cleanQuery = query.trim();
  const lines = [
    "¡Hola TOYOSANT! Quiero cotizar un repuesto:",
    ""
  ];
  lines.push(`Repuesto / Consulta: ${cleanQuery || "Consulta general de repuestos"}`);
  const vehicle = [brand !== "all" ? brand : "", model !== "all" ? model : ""].filter(Boolean).join(" ");
  if (vehicle) lines.push(`Vehículo: ${vehicle}`);
  if (category !== "all") lines.push(`Categoría: ${category}`);
  lines.push("");
  lines.push("¿Me confirman disponibilidad y precio (Contado y Cashea)?");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

// --- Inicialización de Interfaz en el Navegador ---
if (typeof document !== "undefined") {
  const state = {
    cart: loadCart(),
    levelId: 1,
    paymentMethod: "Cashea",
    activeSymptom: "consumo"
  };

  const els = {
    navLinks: document.getElementById("navLinks"),
    navToggle: document.getElementById("navToggle"),
    filterBrand: document.getElementById("filterBrand"),
    filterModel: document.getElementById("filterModel"),
    filterCategory: document.getElementById("filterCategory"),
    filterSearch: document.getElementById("filterSearch"),
    quoteForm: document.getElementById("quoteForm"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),
    catalogGrid: document.getElementById("catalogGrid"),
    emptyCatalog: document.getElementById("emptyCatalog"),
    resultsCounter: document.getElementById("resultsCounter"),
    addStarOfferBtn: document.getElementById("addStarOfferBtn"),
    diagnosisPanel: document.getElementById("diagnosisPanel"),
    simAmount: document.getElementById("simAmount"),
    simLevel: document.getElementById("simLevel"),
    simBreakdown: document.getElementById("simBreakdown"),
    cartCount: document.getElementById("cartCount"),
    openCartBtn: document.getElementById("openCartBtn"),
    closeCartBtn: document.getElementById("closeCartBtn"),
    drawerBackdrop: document.getElementById("drawerBackdrop"),
    cartDrawer: document.getElementById("cartDrawer"),
    casheaBox: document.getElementById("casheaBox"),
    cartItems: document.getElementById("cartItems"),
    cartEmpty: document.getElementById("cartEmpty"),
    payCasheaBtn: document.getElementById("payCasheaBtn"),
    payCashBtn: document.getElementById("payCashBtn"),
    cartSubtotal: document.getElementById("cartSubtotal"),
    whatsappCheckoutBtn: document.getElementById("whatsappCheckoutBtn"),
    toastContainer: document.getElementById("toastContainer")
  };

  function loadCart() {
    try {
      const raw = localStorage.getItem("toyosant_cart");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem("toyosant_cart", JSON.stringify(state.cart));
    } catch {
      // Ignorar si almacenamiento está restringido
    }
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    els.toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 2400);
  }

  function addToCart(productId, openDrawer = false) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const existing = state.cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ ...product, qty: 1 });
    }
    saveCart();
    renderCart();
    showToast(`Agregado: ${product.name}`);
    if (openDrawer) setDrawerOpen(true);
  }

  function updateQty(productId, delta) {
    const item = state.cart.find((i) => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter((i) => i.id !== productId);
    }
    saveCart();
    renderCart();
  }

  function setDrawerOpen(isOpen) {
    els.cartDrawer.classList.toggle("open", isOpen);
    els.drawerBackdrop.classList.toggle("hidden", !isOpen);
    els.cartDrawer.setAttribute("aria-hidden", String(!isOpen));
  }

  function renderCatalog() {
    const filtered = filterProducts(PRODUCTS, {
      brand: els.filterBrand.value,
      model: els.filterModel.value,
      category: els.filterCategory.value,
      query: els.filterSearch.value
    });

    els.resultsCounter.textContent = `Mostrando ${filtered.length} ${filtered.length === 1 ? "repuesto" : "repuestos"}`;
    els.emptyCatalog.classList.toggle("hidden", filtered.length > 0);

    els.catalogGrid.innerHTML = filtered.map((p) => {
      const plan = calculateCasheaPlan(p.price, state.levelId);
      const casheaLabel = plan.eligible
        ? (plan.downPayment === 0 ? "Con Cashea: $0.00 inicial (Niv. 6)" : `Con Cashea desde ${formatUSD(plan.downPayment)} inicial`)
        : `Complementa ${formatUSD(CASHEA_MIN_USD)} para Cashea`;

      const isContain = p.imageFit === "contain";
      const visualContent = p.image
        ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" class="product-photo ${isContain ? "contain" : ""}" loading="lazy">`
        : (CATEGORY_SVGS[p.category] || CATEGORY_SVGS.Encendido);

      return `
        <article class="product-card">
          <div class="product-visual ${p.image ? "has-photo" : ""} ${isContain ? "photo-contain" : ""}">
            <span class="brand-pill">${escapeHtml(p.brand)}</span>
            <span class="category-pill">${escapeHtml(p.category)}</span>
            ${visualContent}
          </div>
          <p class="product-oem">OEM: ${escapeHtml(p.oem)}</p>
          <h3 class="product-title">${escapeHtml(p.name)}</h3>
          <p class="product-compat">Aplica: ${escapeHtml(p.models.join(", "))}</p>
          <div class="product-pricing">
            <span class="product-price">${formatUSD(p.price)}</span>
            <span class="cashea-tag ${plan.eligible ? "" : "below-min"}">${casheaLabel}</span>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-add="${p.id}">Agregar al Pedido</button>
        </article>
      `;
    }).join("");
  }

  function renderDiagnosis() {
    const diag = SYMPTOMS[state.activeSymptom];
    const items = diag.productIds.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
    const total = items.reduce((sum, p) => sum + p.price, 0);
    const plan = calculateCasheaPlan(total, state.levelId);

    els.diagnosisPanel.innerHTML = `
      <div>
        <h3 class="diag-title">${escapeHtml(diag.title)}</h3>
        <p class="diag-desc">${escapeHtml(diag.desc)}</p>
        <ul class="diag-items">
          ${items.map((p) => `
            <li>
              <span><strong>${escapeHtml(p.brand)}</strong> — ${escapeHtml(p.name)} <small class="muted">(${escapeHtml(p.oem)})</small></span>
              <strong>${formatUSD(p.price)}</strong>
            </li>
          `).join("")}
        </ul>
      </div>
      <div class="diag-summary">
        <span class="section-tag text-neon-label">KIT RECOMENDADO</span>
        <div class="diag-total">${formatUSD(total)}</div>
        <p class="muted">${plan.eligible ? `¡Aplica para Cashea! Inicial desde ${formatUSD(plan.downPayment)} + 3 cuotas de ${formatUSD(plan.installment)}.` : "Agrega otro complemento para activar Cashea."}</p>
        <button type="button" class="btn btn-primary" id="addDiagKitBtn">Agregar Kit Recomendado al Pedido</button>
      </div>
    `;

    document.getElementById("addDiagKitBtn").addEventListener("click", () => {
      items.forEach((p) => addToCart(p.id, false));
      setDrawerOpen(true);
    });
  }

  function renderSimulator() {
    const amount = Number(els.simAmount.value) || 0;
    const plan = calculateCasheaPlan(amount, els.simLevel.value);
    if (!plan.eligible) {
      els.simBreakdown.innerHTML = `
        <div class="sim-pill highlight" style="grid-column: 1 / -1;">
          <span>Compra mínima Cashea: $25.00</span>
          <strong>Te faltan ${formatUSD(plan.missing)} para activar tus cuotas sin interés</strong>
        </div>
      `;
      return;
    }

    els.simBreakdown.innerHTML = `
      <div class="sim-pill highlight">
        <span>Inicial Hoy (${Math.round(plan.level.downRate * 100)}%)</span>
        <strong class="text-neon">${formatUSD(plan.downPayment)}</strong>
      </div>
      <div class="sim-pill">
        <span>Cuota 1 (Quincena 1)</span>
        <strong>${formatUSD(plan.installment)}</strong>
      </div>
      <div class="sim-pill">
        <span>Cuota 2 (Quincena 2)</span>
        <strong>${formatUSD(plan.installment)}</strong>
      </div>
      <div class="sim-pill">
        <span>Cuota 3 (Quincena 3)</span>
        <strong>${formatUSD(plan.installment)}</strong>
      </div>
    `;
  }

  function renderCart() {
    const totalCount = state.cart.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const plan = calculateCasheaPlan(subtotal, state.levelId);

    els.cartCount.textContent = totalCount;
    els.cartSubtotal.textContent = formatUSD(subtotal);
    els.cartEmpty.classList.toggle("hidden", state.cart.length > 0);

    // Sincronizar disponibilidad de método Cashea
    els.payCasheaBtn.disabled = !plan.eligible;
    if (!plan.eligible && state.paymentMethod === "Cashea") {
      state.paymentMethod = "Contado";
    }
    els.payCasheaBtn.classList.toggle("active", state.paymentMethod === "Cashea" && plan.eligible);
    els.payCashBtn.classList.toggle("active", state.paymentMethod === "Contado" || !plan.eligible);

    // Barra de Progreso Cashea ($0 a $25)
    const pct = Math.min(100, Math.round((subtotal / CASHEA_MIN_USD) * 100));
    if (subtotal === 0) {
      els.casheaBox.innerHTML = `
        <p class="cashea-alert">Agrega desde $25.00 para activar cuotas sin interés con Cashea.</p>
        <div class="progress-track"><div class="progress-fill" style="width:0%"></div></div>
      `;
    } else if (!plan.eligible) {
      els.casheaBox.innerHTML = `
        <p class="cashea-alert">Te faltan ${formatUSD(plan.missing)} para activar Cashea</p>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="upsell-row">
          <button type="button" class="btn-upsell" data-upsell="filtro-aceite-toyota">+ Filtro de Aceite $8.00</button>
          <button type="button" class="btn-upsell" data-upsell="liga-frenos-dot4">+ Liga de Frenos $6.50</button>
        </div>
      `;
    } else {
      els.casheaBox.innerHTML = `
        <p class="cashea-alert">¡CASHEA ACTIVADO! Elige tu nivel para calcular tu inicial:</p>
        <div class="progress-track"><div class="progress-fill" style="width:100%"></div></div>
        <select class="drawer-level-select" id="drawerLevelSelect" aria-label="Nivel Cashea">
          ${CASHEA_LEVELS.map((l) => `<option value="${l.id}" ${l.id === state.levelId ? "selected" : ""}>${l.label}</option>`).join("")}
        </select>
        <div class="cashea-mini-grid">
          <div><span>Inicial hoy</span><strong>${formatUSD(plan.downPayment)}</strong></div>
          <div><span>3 cuotas quincenales s/i</span><strong>${formatUSD(plan.installment)} c/u</strong></div>
        </div>
      `;
    }

    // Lista de items
    els.cartItems.innerHTML = state.cart.map((item) => `
      <li class="cart-item">
        <div>
          <p class="cart-item-title">${escapeHtml(item.name)}</p>
          <p class="cart-item-meta">${escapeHtml(item.brand)} • OEM ${escapeHtml(item.oem)}</p>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-qty="${item.id}" data-delta="-1" aria-label="Restar">-</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-qty="${item.id}" data-delta="1" aria-label="Sumar">+</button>
          </div>
        </div>
        <div class="cart-item-right">
          <strong>${formatUSD(item.price * item.qty)}</strong>
          <button type="button" class="remove-btn" data-remove="${item.id}">Quitar</button>
        </div>
      </li>
    `).join("");

    // Actualizar enlace WhatsApp
    els.whatsappCheckoutBtn.classList.toggle("disabled", state.cart.length === 0);
    els.whatsappCheckoutBtn.href = buildWhatsAppUrl(state.cart, {
      paymentMethod: state.paymentMethod,
      levelId: state.levelId
    });
  }

  // Poblar selector del simulador
  els.simLevel.innerHTML = CASHEA_LEVELS.map((l) => `<option value="${l.id}">${l.label}</option>`).join("");

  // Eventos de navegación móvil, scroll-to-top en logo y navbar ovalado al scrollear
  const navbarEl = document.querySelector(".navbar");
  const syncNavbarShape = () => {
    if (navbarEl) navbarEl.classList.toggle("scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", syncNavbarShape, { passive: true });
  syncNavbarShape();

  document.querySelectorAll(".brand").forEach((brandLink) => {
    brandLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (history.replaceState && window.location.hash) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    });
  });

  els.navToggle.addEventListener("click", () => {
    const open = els.navLinks.classList.toggle("open");
    els.navToggle.setAttribute("aria-expanded", String(open));
  });
  els.navLinks.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      els.navLinks.classList.remove("open");
      els.navToggle.setAttribute("aria-expanded", "false");
    }
  });

  // Eventos de "Cotiza con Nosotros" (filtro en vivo + envío directo a WhatsApp)
  [els.filterBrand, els.filterModel, els.filterCategory].forEach((el) => el.addEventListener("change", renderCatalog));
  els.filterSearch.addEventListener("input", renderCatalog);

  if (els.quoteForm) {
    els.quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const query = els.filterSearch.value.trim();
      if (!query) {
        showToast("Escribe el repuesto o pregunta que quieres cotizar");
        els.filterSearch.focus();
        return;
      }
      const url = buildQuoteWhatsAppUrl({
        query,
        brand: els.filterBrand.value,
        model: els.filterModel.value,
        category: els.filterCategory.value
      });
      window.open(url, "_blank", "noopener,noreferrer");
      showToast("Abriendo WhatsApp con tu cotización...");
    });
  }

  function resetFilters() {
    els.filterBrand.value = "all";
    els.filterModel.value = "all";
    els.filterCategory.value = "all";
    els.filterSearch.value = "";
    renderCatalog();
  }
  els.resetFiltersBtn.addEventListener("click", resetFilters);
  els.emptyResetBtn.addEventListener("click", resetFilters);

  // Eventos del catálogo y oferta estrella
  els.catalogGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (btn) addToCart(btn.dataset.add, false);
  });
  els.addStarOfferBtn.addEventListener("click", () => addToCart("bujias-denso-pack4", true));

  // Eventos de Diagnóstico
  document.querySelectorAll(".symptom-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".symptom-tab").forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      state.activeSymptom = tab.dataset.symptom;
      renderDiagnosis();
    });
  });

  // Eventos del Simulador
  els.simAmount.addEventListener("input", renderSimulator);
  els.simLevel.addEventListener("change", () => {
    state.levelId = Number(els.simLevel.value);
    renderSimulator();
    renderCatalog();
    renderDiagnosis();
    renderCart();
  });

  // Eventos del Drawer y Carrito
  els.openCartBtn.addEventListener("click", () => setDrawerOpen(true));
  els.closeCartBtn.addEventListener("click", () => setDrawerOpen(false));
  els.drawerBackdrop.addEventListener("click", () => setDrawerOpen(false));

  els.casheaBox.addEventListener("click", (e) => {
    const upsell = e.target.closest("[data-upsell]");
    if (upsell) {
      addToCart(upsell.dataset.upsell, false);
      state.paymentMethod = "Cashea";
      renderCart();
    }
  });
  els.casheaBox.addEventListener("change", (e) => {
    if (e.target.id === "drawerLevelSelect") {
      state.levelId = Number(e.target.value);
      els.simLevel.value = String(state.levelId);
      renderSimulator();
      renderCatalog();
      renderDiagnosis();
      renderCart();
    }
  });

  els.cartItems.addEventListener("click", (e) => {
    const qtyBtn = e.target.closest("[data-qty]");
    if (qtyBtn) {
      updateQty(qtyBtn.dataset.qty, Number(qtyBtn.dataset.delta));
      return;
    }
    const remBtn = e.target.closest("[data-remove]");
    if (remBtn) {
      state.cart = state.cart.filter((i) => i.id !== remBtn.dataset.remove);
      saveCart();
      renderCart();
    }
  });

  els.payCasheaBtn.addEventListener("click", () => {
    state.paymentMethod = "Cashea";
    renderCart();
  });
  els.payCashBtn.addEventListener("click", () => {
    state.paymentMethod = "Contado";
    renderCart();
  });

  // Render inicial
  renderCatalog();
  renderDiagnosis();
  renderSimulator();
  renderCart();
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    CASHEA_LEVELS,
    PRODUCTS,
    calculateCasheaPlan,
    filterProducts,
    buildWhatsAppUrl,
    buildQuoteWhatsAppUrl
  };
}
