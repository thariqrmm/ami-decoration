const PACKAGES = [
  {
    id: "pkg-lamaran-royal",
    name: "Paket Lamaran AD Signature",
    category: "Lamaran",
    price: 1450000,
    popular: true,
    tone: "tone-sky",
    summary: "Backdrop arch 3m dengan kombinasi warna elegan, initial nama, dan lighting hangat.",
    features: [
      "Backdrop lengkung 3m + custom inisial nama",
      "Rangkaian bunga artificial premium kiri & kanan",
      "2 Kursi lamaran + meja seserahan estetik",
      "2 Lampu sorot warm white + karpet permadani"
    ]
  },
  {
    id: "pkg-wedding-akad",
    name: "Paket Akad & Pelaminan Intimate",
    category: "Wedding",
    price: 3250000,
    popular: true,
    tone: "tone-amber",
    summary: "Dekorasi pelaminan intimate 4.5m lengkap dengan meja akad dan bunga segar aksen.",
    features: [
      "Backdrop pelaminan 4.5m modular premium",
      "Set meja akad + 6 kursi tiffany ber-pita",
      "Kombinasi bunga segar & artificial",
      "Welcome sign acrylic + standing flower 2 titik"
    ]
  },
  {
    id: "pkg-birthday-fun",
    name: "Paket Birthday & Sweet 17 Pop",
    category: "Ulang Tahun",
    price: 1150000,
    popular: false,
    tone: "tone-cobalt",
    summary: "Backdrop ceria dengan balon garland organik, neon/acrylic sign, dan meja kue.",
    features: [
      "Backdrop 2.5m warna custom (Biru/Kuning/Pastel)",
      "Balon garland organik 2 sisi",
      "3 Plinth cylinder meja kue & kado",
      "Tulisan custom Happy Birthday / Nama"
    ]
  },
  {
    id: "pkg-aqiqah-serene",
    name: "Paket Aqiqah & Tasyakuran",
    category: "Aqiqah",
    price: 1350000,
    popular: false,
    tone: "tone-sky",
    summary: "Nuansa lembut penuh doa dengan box bayi/sofa, backdrop nama anak, dan bunga pastel.",
    features: [
      "Backdrop 3m + nama lengkap bayi",
      "Box bayi rotan / sofa keluarga",
      "Bunga lembut + properti lentera estetik",
      "Bongkar pasang rapi oleh tim AD"
    ]
  },
  {
    id: "pkg-wedding-grand",
    name: "Paket Wedding Grand AD Hall",
    category: "Wedding",
    price: 5800000,
    popular: true,
    tone: "tone-amber",
    summary: "Dekorasi gedung/ballroom 6–8m lengkap dengan lorong jalan (aisle) dan photobooth.",
    features: [
      "Pelaminan 6–8m + sofa pengantin eksklusif",
      "Lorong jalan karpet + 6 standing flower",
      "Photobooth tamu 3m + welcome gate",
      "Full lighting ambient + bunga segar melimpah"
    ]
  },
  {
    id: "addon-photobooth",
    name: "Add-on Photobooth Corner",
    category: "Add-on",
    price: 750000,
    popular: false,
    tone: "tone-cobalt",
    summary: "Area foto tamu dengan backdrop 2.5m, bangku taman/bench, dan properti tulisan.",
    features: [
      "Backdrop foto 2.5m senada tema utama",
      "Bench kayu / kursi santai + bunga sudut",
      "Papan nama acara & lampu tambahan"
    ]
  }
];

const HERO_THEMES = {
  royal: {
    label: "Royal Blue & Gold",
    title: "Backdrop Arch 3m",
    sub: "Cobalt Blue + Aksen Emas Hangat",
    note: "Cocok untuk Lamaran, Akad & Corporate",
    bg: "linear-gradient(160deg, rgba(14,42,77,0.52), rgba(8,26,49,0.78)), url('https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=70') center/cover",
    pkgId: "pkg-lamaran-royal"
  },
  sage: {
    label: "Sage Garden",
    title: "Garden Arch Natural",
    sub: "Hijau Sage + Bunga Putih Bersih",
    note: "Favorit untuk Akad Outdoor & Intimate",
    bg: "linear-gradient(160deg, rgba(37,92,78,0.55), rgba(8,26,49,0.78)), url('https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=70') center/cover",
    pkgId: "pkg-wedding-akad"
  },
  pastel: {
    label: "Pastel Romantic",
    title: "Soft Pastel Backdrop",
    sub: "Blush Pink + Lilac + Balon Organik",
    note: "Manis untuk Ulang Tahun & Aqiqah",
    bg: "linear-gradient(160deg, rgba(184,75,122,0.5), rgba(60,16,40,0.78)), url('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=70') center/cover",
    pkgId: "pkg-birthday-fun"
  },
  mono: {
    label: "Modern Classic",
    title: "Monochrome Minimalist",
    sub: "Putih Bersih + Hitam Elegan + Spotlight",
    note: "Tampilan bersih untuk Wedding Hall",
    bg: "linear-gradient(160deg, rgba(27,36,50,0.55), rgba(8,12,20,0.82)), url('https://images.unsplash.com/photo-1478146059778-26028b07395a?auto=format&fit=crop&w=900&q=70') center/cover",
    pkgId: "pkg-wedding-grand"
  }
};

const STEPS_DATA = [
  {
    title: "Langkah 01 — Konsultasi & Pemilihan Tema",
    text: "Pilih palet warna favorit di bagian hero (Royal Blue & Gold, Sage Garden, Pastel, atau Modern Classic) agar konsep acaramu terarah.",
    cta: "Lihat Tema di Atas",
    target: "#beranda"
  },
  {
    title: "Langkah 02 — Pilih Paket Dekorasi",
    text: "Telusuri katalog paket Lamaran, Akad & Wedding, Ulang Tahun, atau Aqiqah dan klik Tambah ke Keranjang.",
    cta: "Buka Katalog Paket",
    target: "#katalog"
  },
  {
    title: "Langkah 03 — Atur Ukuran & Add-On Custom",
    text: "Gunakan Kalkulator Simulasi Biaya untuk mengatur lebar backdrop, jenis bunga, dan properti tambahan.",
    cta: "Buka Simulasi Biaya",
    target: "#simulasi"
  },
  {
    title: "Langkah 04 — Checkout via WhatsApp Admin",
    text: "Periksa keranjang, masukkan kode promo AMIBARU10, isi data acara, lalu lanjutkan checkout langsung ke WhatsApp Admin.",
    cta: "Buka Formulir Checkout",
    action: "checkout"
  },
  {
    title: "Langkah 05 — Pantau Status & Hari-H Berkesan",
    text: "Simpan Nomor Invoice Anda dan cek pembaruan status pemasangan secara privat menggunakan Nomor Invoice + Nomor WhatsApp.",
    cta: "Cek Status Pesanan",
    target: "#riwayat"
  }
];

const FAQS = [
  {
    q: "Berapa minimal DP untuk mengunci tanggal acara?",
    a: "Anda dapat memilih permintaan DP 30% saat checkout via WhatsApp Admin untuk mengunci tanggal. Detail pembayaran akan dikonfirmasi langsung oleh Admin, dan pelunasan dapat dilakukan H-1 atau setelah pemasangan selesai."
  },
  {
    q: "Apakah warna bunga dan tulisan nama di backdrop bisa diubah?",
    a: "Bisa. Pada formulir checkout tersedia pilihan nuansa warna dan kolom catatan untuk menulis nama pasangan/yang berulang tahun serta permintaan warna."
  },
  {
    q: "Kapan tim Ami Decoration melakukan pemasangan dan pembongkaran?",
    a: "Pemasangan dilakukan H-1 malam atau 3–4 jam sebelum acara dimulai, lalu dibongkar kembali setelah acara selesai tanpa biaya tambahan bongkar."
  },
  {
    q: "Bagaimana cara memakai kode promo AMIBARU10?",
    a: "Klik tombol 'Pakai Kode' di bar atas atau masukkan AMIBARU10 pada kolom kode promo di keranjang belanja untuk mendapatkan potongan 10%."
  }
];

const STORAGE_CART = "ami_decoration_cart_v1";
const STORAGE_ORDERS = "ami_decoration_orders_v1";
const STORAGE_PROMO = "ami_decoration_promo_v1";
const WHATSAPP_ADMIN_DEFAULT = "628211627319";

function getTenant() {
  if (window.AmiPlatform && typeof AmiPlatform.getTenantConfig === "function") {
    return AmiPlatform.getTenantConfig();
  }
  return {
    brandName: "Ami Decoration",
    shortCode: "AD",
    tagline: "Event & Backdrop Specialist",
    whatsapp: WHATSAPP_ADMIN_DEFAULT,
    promoCode: "AMIBARU10",
    promoDiscountPct: 10,
    dpPercent: 30,
    maxDailyEvents: 3
  };
}

function applyTenantBranding() {
  const t = getTenant();
  document.title = `${t.brandName} (${t.shortCode || "AD"}) — Jasa Dekorasi Acara Profesional & Booking Online`;
  if (el("promoCodeDisplay")) el("promoCodeDisplay").textContent = t.promoCode;
  if (el("promoPctDisplay")) el("promoPctDisplay").textContent = `${t.promoDiscountPct}%`;
  if (el("brandNameHeader")) el("brandNameHeader").textContent = t.brandName;
  if (el("brandTaglineHeader")) el("brandTaglineHeader").textContent = t.tagline;
  if (el("heroEyebrow")) el("heroEyebrow").textContent = `${t.shortCode || "AD"} • Dekorasi Estetik, Rapi & Tepat Waktu`;
  if (el("heroBrandHighlight")) el("heroBrandHighlight").textContent = t.brandName;
  if (el("footerBrandName")) el("footerBrandName").textContent = `${t.brandName} (${t.shortCode || "AD"})`;
  if (el("footerPromoCode")) el("footerPromoCode").textContent = t.promoCode;
  if (el("promoInput")) el("promoInput").placeholder = `Kode promo (${t.promoCode})`;
  if (FAQS[3]) {
    FAQS[3].q = `Bagaimana cara memakai kode promo ${t.promoCode}?`;
    FAQS[3].a = `Klik tombol 'Pakai Kode' di bar atas atau masukkan ${t.promoCode} pada kolom kode promo di keranjang belanja untuk mendapatkan potongan ${t.promoDiscountPct || 10}%.`;
  }
  if (el("aiEngineStatusBadge") && window.AmiPlatform) {
    el("aiEngineStatusBadge").textContent = AmiPlatform.getUnlockedApiKey()
      ? "Gemini AI API Connected (Encrypted Vault)"
      : "AI Smart Engine Ready";
  }
}

let cart = loadJson(STORAGE_CART, []);
let orders = loadJson(STORAGE_ORDERS, []);
let appliedPromo = loadJson(STORAGE_PROMO, null);
let activeCategory = "Semua";
let searchQuery = "";
let sortMode = "featured";
let selectedHeroTheme = "royal";
let activeVerifiedLookup = null;

const el = (id) => document.getElementById(id);

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
  localStorage.setItem(STORAGE_ORDERS, JSON.stringify(orders));
  localStorage.setItem(STORAGE_PROMO, JSON.stringify(appliedPromo));
}

function formatRp(amount) {
  return "Rp " + Math.round(amount).toLocaleString("id-ID");
}

function showToast(msg) {
  const toast = el("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* Hero theme switcher */
function setHeroTheme(themeKey) {
  const theme = HERO_THEMES[themeKey];
  if (!theme) return;
  selectedHeroTheme = themeKey;
  el("heroStage").style.background = theme.bg;
  el("stageThemeLabel").textContent = theme.label;
  el("stageTitle").textContent = theme.title;
  el("stageSub").textContent = theme.sub;
  el("stageNote").textContent = theme.note;

  document.querySelectorAll(".swatch-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.theme === themeKey);
  });
}

/* 5-step board interaction */
function selectStep(index) {
  const data = STEPS_DATA[index];
  if (!data) return;
  document.querySelectorAll(".step-col").forEach((col, i) => {
    col.classList.toggle("active", i === index);
  });
  el("stepDetailTitle").textContent = data.title;
  el("stepDetailText").textContent = data.text;
  const actionBtn = el("stepDetailBtn");
  actionBtn.textContent = data.cta;
  actionBtn.onclick = () => {
    if (data.action === "checkout") {
      openCheckoutModal();
    } else if (data.target) {
      document.querySelector(data.target)?.scrollIntoView({ behavior: "smooth" });
    }
  };
}

/* Catalog rendering */
function getFilteredPackages() {
  let list = PACKAGES.filter((item) => {
    const matchCat = activeCategory === "Semua" || item.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  if (sortMode === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (sortMode === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  }
  return list;
}

function renderCatalog() {
  const grid = el("productGrid");
  const items = getFilteredPackages();

  if (!items.length) {
    grid.innerHTML = `
      <div class="panel-card" style="grid-column:1/-1; text-align:center;">
        <strong>Paket tidak ditemukan.</strong>
        <p style="color:var(--muted); margin:6px 0 0;">Coba kata kunci lain atau pilih kategori "Semua".</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = items
    .map(
      (pkg) => `
      <article class="product-card">
        <div class="product-cover ${pkg.tone}">
          <div class="badge-row">
            <span class="cat-badge">${pkg.category}</span>
            ${pkg.popular ? '<span class="pop-badge">Terlaris</span>' : ""}
          </div>
          <p style="margin:14px 0 0; font-size:0.86rem; font-weight:600; color:#142236;">${pkg.summary}</p>
        </div>
        <div class="product-body">
          <h3>${pkg.name}</h3>
          <div class="product-price">${formatRp(pkg.price)}</div>
          <ul class="product-features">
            ${pkg.features.map((f) => `<li>${f}</li>`).join("")}
          </ul>
          <div class="product-actions">
            <button type="button" class="btn btn-outline btn-sm" onclick="openDetailModal('${pkg.id}')">Detail</button>
            <button type="button" class="btn btn-primary btn-sm" onclick="addToCart('${pkg.id}')">+ Keranjang</button>
            <button type="button" class="btn btn-amber btn-sm" onclick="buyNow('${pkg.id}')">Checkout</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

/* Cart operations */
function addToCart(pkgId, customItem = null) {
  if (customItem) {
    cart.push({ ...customItem, qty: 1 });
    saveState();
    renderCart();
    showToast(`"${customItem.name}" masuk ke keranjang`);
    return;
  }

  const pkg = PACKAGES.find((p) => p.id === pkgId);
  if (!pkg) return;

  const existing = cart.find((c) => c.id === pkg.id && !c.isCustom);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: pkg.id,
      name: pkg.name,
      category: pkg.category,
      price: pkg.price,
      note: HERO_THEMES[selectedHeroTheme]?.label || "Royal Blue & Gold",
      qty: 1,
      isCustom: false
    });
  }
  saveState();
  renderCart();
  showToast(`"${pkg.name}" ditambahkan ke keranjang`);
}

function buyNow(pkgId) {
  addToCart(pkgId);
  openCheckoutModal();
}

function updateQty(index, delta) {
  if (!cart[index]) return;
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveState();
  renderCart();
}

function removeCartItem(index) {
  cart.splice(index, 1);
  saveState();
  renderCart();
}

function getCartTotals() {
  const t = getTenant();
  const activeCode = (t.promoCode || "AMIBARU10").toUpperCase();
  const pct = (Number(t.promoDiscountPct) || 10) / 100;
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = appliedPromo === activeCode ? Math.round(subtotal * pct) : 0;
  const total = Math.max(0, subtotal - discount);
  return { subtotal, discount, total, activeCode, discountPct: t.promoDiscountPct || 10 };
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  el("cartCountBadge").textContent = count;

  const body = el("cartItemsBody");
  if (!cart.length) {
    body.innerHTML = `
      <div style="text-align:center; padding:32px 12px; color:var(--muted);">
        <p style="font-weight:700; color:var(--ink); margin-bottom:6px;">Keranjang masih kosong</p>
        <p style="font-size:0.88rem; margin-bottom:14px;">Pilih paket di katalog atau buat paket custom dulu.</p>
        <button type="button" class="btn btn-primary btn-sm" onclick="closeAllOverlays(); document.getElementById('katalog').scrollIntoView({behavior:'smooth'});">
          Pilih Paket Sekarang
        </button>
      </div>
    `;
  } else {
    body.innerHTML = cart
      .map(
        (item, idx) => `
        <div class="cart-item">
          <div>
            <strong style="font-size:0.94rem;">${item.name}</strong>
            <div style="font-size:0.8rem; color:var(--muted);">Tema: ${item.note || "-"}</div>
            <div style="font-size:0.88rem; font-weight:700; color:var(--cobalt); margin-top:4px;">
              ${formatRp(item.price * item.qty)}
            </div>
          </div>
          <div style="display:flex; flex-direction:column; align-items:flex-end; gap:6px;">
            <div class="qty-box">
              <button type="button" class="qty-btn" onclick="updateQty(${idx}, -1)" aria-label="Kurangi">-</button>
              <strong>${item.qty}</strong>
              <button type="button" class="qty-btn" onclick="updateQty(${idx}, 1)" aria-label="Tambah">+</button>
            </div>
            <button type="button" onclick="removeCartItem(${idx})" style="border:none; background:none; color:var(--danger); font-size:0.78rem; cursor:pointer; padding:0;">
              Hapus
            </button>
          </div>
        </div>
      `
      )
      .join("");
  }

  const { subtotal, discount, total, activeCode, discountPct } = getCartTotals();
  el("cartTotalsBox").innerHTML = `
    <div style="display:flex; justify-content:space-between;">
      <span>Subtotal</span>
      <strong>${formatRp(subtotal)}</strong>
    </div>
    ${
      discount > 0
        ? `<div style="display:flex; justify-content:space-between; color:var(--success);">
             <span>Diskon (${escapeHtml(activeCode)} - ${discountPct}%)</span>
             <strong>- ${formatRp(discount)}</strong>
           </div>`
        : ""
    }
    <div style="display:flex; justify-content:space-between; font-size:1.05rem; border-top:1px solid var(--border); padding-top:6px;">
      <strong>Total Estimasi</strong>
      <strong style="color:var(--cobalt);">${formatRp(total)}</strong>
    </div>
  `;

  if (appliedPromo) {
    el("promoInput").value = appliedPromo;
  }
}

function applyPromo(codeRaw) {
  const t = getTenant();
  const validCode = (t.promoCode || "AMIBARU10").toUpperCase();
  const code = (codeRaw || "").trim().toUpperCase();
  if (code === validCode) {
    appliedPromo = validCode;
    saveState();
    renderCart();
    showToast(`Kode promo ${validCode} aktif (Diskon ${t.promoDiscountPct || 10}%)!`);
  } else if (!code) {
    appliedPromo = null;
    saveState();
    renderCart();
    showToast("Kode promo dihapus.");
  } else {
    showToast(`Kode promo tidak dikenali. Coba: ${validCode}`);
  }
}

/* Detail Modal */
function openDetailModal(pkgId) {
  const pkg = PACKAGES.find((p) => p.id === pkgId);
  if (!pkg) return;

  el("detailTitle").textContent = pkg.name;
  el("detailBody").innerHTML = `
    <div class="product-cover ${pkg.tone}" style="border-radius:14px; margin-bottom:16px;">
      <span class="cat-badge" style="width:fit-content;">${pkg.category}</span>
      <h3 style="margin:12px 0 4px;">${pkg.name}</h3>
      <div class="product-price" style="margin:0;">${formatRp(pkg.price)}</div>
    </div>
    <p style="margin-top:0; color:var(--muted);">${pkg.summary}</p>
    <h4 style="margin:14px 0 8px;">Fasilitas yang Didapat:</h4>
    <ul style="margin:0 0 16px; padding-left:20px; color:var(--ink);">
      ${pkg.features.map((f) => `<li style="margin-bottom:6px;">${f}</li>`).join("")}
    </ul>
    <div class="field" style="margin-bottom:16px;">
      <label for="detailThemeSelect">Pilih Nuansa Warna Dekorasi</label>
      <select id="detailThemeSelect" class="input">
        <option value="Royal Blue & Gold">Royal Blue &amp; Gold (AD Signature)</option>
        <option value="Sage Garden">Sage Garden &amp; White</option>
        <option value="Pastel Romantic">Pastel Pink &amp; Lilac</option>
        <option value="Modern Classic">Modern Classic Monochrome</option>
      </select>
    </div>
    <div style="display:flex; gap:10px; flex-wrap:wrap;">
      <button type="button" class="btn btn-primary" id="modalAddBtn">+ Tambah ke Keranjang</button>
      <button type="button" class="btn btn-amber" id="modalBuyBtn">Checkout Langsung →</button>
    </div>
  `;

  el("modalAddBtn").onclick = () => {
    const themeChoice = el("detailThemeSelect").value;
    addToCart(null, {
      id: pkg.id + "-" + Date.now(),
      pkgId: pkg.id,
      name: pkg.name,
      category: pkg.category,
      price: pkg.price,
      note: themeChoice,
      isCustom: true
    });
    closeAllOverlays();
    openCartDrawer();
  };

  el("modalBuyBtn").onclick = () => {
    const themeChoice = el("detailThemeSelect").value;
    addToCart(null, {
      id: pkg.id + "-" + Date.now(),
      pkgId: pkg.id,
      name: pkg.name,
      category: pkg.category,
      price: pkg.price,
      note: themeChoice,
      isCustom: true
    });
    closeAllOverlays();
    openCheckoutModal();
  };

  closeAllOverlays();
  el("overlay").classList.add("open");
  el("detailModal").classList.add("open");
}

/* Custom Calculator */
function calculateCustom() {
  const eventSelect = el("calcEvent");
  const basePrice = Number(eventSelect.value);
  const eventLabel = eventSelect.options[eventSelect.selectedIndex].dataset.label;

  const width = Number(el("calcWidth").value);
  el("calcWidthLabel").textContent = `${width} Meter`;
  const extraWidthCost = Math.max(0, width - 2) * 350000;

  const flowerSelect = el("calcFlower");
  const flowerCost = Number(flowerSelect.value);
  const flowerLabel = flowerSelect.options[flowerSelect.selectedIndex].dataset.label;

  const areaSelect = el("calcArea");
  const areaCost = Number(areaSelect.value);
  const areaLabel = areaSelect.options[areaSelect.selectedIndex].dataset.label;

  const addons = [];
  let addonCost = 0;
  document.querySelectorAll(".calc-addon:checked").forEach((chk) => {
    addonCost += Number(chk.value);
    addons.push(chk.dataset.name);
  });

  const total = basePrice + extraWidthCost + flowerCost + areaCost + addonCost;
  el("calcTotalText").textContent = formatRp(total);

  el("calcBreakdown").innerHTML = `
    <div class="calc-row"><span>${eventLabel}</span><strong>${formatRp(basePrice)}</strong></div>
    <div class="calc-row"><span>Backdrop ${width} Meter</span><strong>${formatRp(extraWidthCost)}</strong></div>
    <div class="calc-row"><span>Bunga: ${flowerLabel}</span><strong>${formatRp(flowerCost)}</strong></div>
    <div class="calc-row"><span>Area: ${areaLabel}</span><strong>${formatRp(areaCost)}</strong></div>
    <div class="calc-row"><span>Add-on (${addons.length} item)</span><strong>${formatRp(addonCost)}</strong></div>
  `;

  return {
    name: `Paket Custom ${eventLabel} (${width}m)`,
    category: "Custom",
    price: total,
    note: `${flowerLabel}, ${areaLabel}${addons.length ? ", + " + addons.join(", ") : ""}`
  };
}

/* Drawer & Modals */
function openCartDrawer() {
  closeAllOverlays();
  el("overlay").classList.add("open");
  el("cartDrawer").classList.add("open");
}

function closeAllOverlays() {
  el("overlay").classList.remove("open");
  el("cartDrawer").classList.remove("open");
  el("detailModal").classList.remove("open");
  el("checkoutModal").classList.remove("open");
}

function openCheckoutModal() {
  if (!cart.length) {
    showToast("Keranjang masih kosong, silakan pilih paket dulu.");
    openCartDrawer();
    return;
  }

  const t = getTenant();
  const dpPct = Number(t.dpPercent) || 30;
  const { subtotal, discount, total } = getCartTotals();
  const dpAmount = Math.round(total * (dpPct / 100));
  const minDate = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  el("checkoutBody").innerHTML = `
    <form id="checkoutForm" class="form-grid" novalidate>
      <div class="field full invoice-box" style="margin-bottom:4px;">
        <strong>Ringkasan Pesanan (${cart.reduce((s, i) => s + i.qty, 0)} item)</strong>
        <div style="font-size:0.86rem; margin-top:6px; display:grid; gap:4px;">
          ${cart
            .map(
              (i) =>
                `<div style="display:flex; justify-content:space-between; gap:8px;"><span>${escapeHtml(i.name)} × ${i.qty}</span><strong>${formatRp(i.price * i.qty)}</strong></div>`
            )
            .join("")}
          <div style="display:flex; justify-content:space-between; border-top:1px solid #bfd6f6; padding-top:6px; margin-top:4px;">
            <span>Subtotal</span>
            <strong>${formatRp(subtotal)}</strong>
          </div>
          ${
            discount > 0
              ? `<div style="display:flex; justify-content:space-between; color:var(--success);"><span>Diskon (${escapeHtml(appliedPromo || "Promo")})</span><strong>- ${formatRp(discount)}</strong></div>`
              : ""
          }
          <div style="display:flex; justify-content:space-between; border-top:1px solid #bfd6f6; padding-top:6px; margin-top:2px;">
            <strong>Total Pembayaran</strong>
            <strong style="color:var(--cobalt);">${formatRp(total)}</strong>
          </div>
        </div>
      </div>

      <div class="field">
        <label for="custName">Nama Pelanggan *</label>
        <input id="custName" class="input" required placeholder="Contoh: Rina &amp; Dimas" />
      </div>

      <div class="field">
        <label for="custPhone">Nomor Telepon / WhatsApp *</label>
        <input id="custPhone" type="tel" class="input" required placeholder="08xxxxxxxxxx" />
      </div>

      <div class="field">
        <label for="eventDate">Tanggal Acara *</label>
        <input id="eventDate" type="date" class="input" required min="${minDate}" />
        <small id="dateCapacityNotice" style="font-size:0.78rem; color:var(--muted);"></small>
      </div>

      <div class="field">
        <label for="eventTheme">Nuansa Warna Backdrop</label>
        <select id="eventTheme" class="input">
          <option value="Royal Blue & Gold">Royal Blue &amp; Gold (AD Signature)</option>
          <option value="Sage Garden">Sage Garden &amp; White</option>
          <option value="Pastel Romantic">Pastel Pink &amp; Lilac</option>
          <option value="Modern Classic">Modern Classic Monochrome</option>
        </select>
      </div>

      <div class="field full">
        <label for="eventAddress">Lokasi Acara (Alamat / Nama Gedung) *</label>
        <input id="eventAddress" class="input" required placeholder="Jl. Mawar No. 12 / Gedung Serbaguna..." />
      </div>

      <div class="field full">
        <label for="payScheme">Permintaan Pembayaran *</label>
        <select id="payScheme" class="input">
          <option value="DP">Permintaan DP ${dpPct}% (${formatRp(dpAmount)})</option>
          <option value="FULL">Pembayaran Penuh 100% (${formatRp(total)})</option>
        </select>
      </div>

      <div class="field full">
        <label for="eventNotes">Catatan (Tulisan Nama di Backdrop / Jam Acara)</label>
        <textarea id="eventNotes" class="input" rows="2" placeholder="Contoh: Inisial R &amp; D, acara mulai pukul 09.00 WIB"></textarea>
      </div>

      <div id="checkoutError" class="field full" style="display:none; background:#fff1f2; color:var(--danger); border:1px solid #fecdd3; border-radius:10px; padding:10px 12px; font-size:0.86rem; font-weight:600;"></div>

      <div class="field full" style="font-size:0.82rem; color:var(--muted); margin-top:2px;">
        Data pesanan akan disimpan dan langsung diarahkan ke WhatsApp Admin untuk konfirmasi jadwal &amp; pembayaran.
      </div>

      <div class="field full" style="display:flex; justify-content:flex-end; gap:10px; flex-wrap:wrap; margin-top:4px;">
        <button type="button" class="btn btn-outline" onclick="closeAllOverlays()">Batal</button>
        <button type="submit" class="btn btn-amber">Lanjutkan ke Pembayaran →</button>
      </div>
    </form>
  `;

  el("checkoutForm").onsubmit = handleCheckoutSubmit;
  el("eventDate").onchange = () => {
    const notice = el("dateCapacityNotice");
    if (!notice || !window.AmiPlatform) return;
    const cap = AmiPlatform.checkDateCapacity(orders, el("eventDate").value);
    if (cap.available) {
      notice.style.color = "var(--success)";
      notice.textContent = `✓ Jadwal tersedia (Sisa kuota tim hari itu: ${cap.remaining} dari ${cap.limit} acara)`;
    } else {
      notice.style.color = "var(--danger)";
      notice.textContent = `⚠ Kuota harian penuh (${cap.booked}/${cap.limit} acara). Disarankan pilih tanggal lain atau konfirmasi WA.`;
    }
  };

  closeAllOverlays();
  el("overlay").classList.add("open");
  el("checkoutModal").classList.add("open");
}

function getLocalTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function validateCheckoutData(data, totals) {
  if (!cart.length || totals.total <= 0) {
    return { valid: false, message: "Keranjang kosong atau total pesanan tidak valid." };
  }
  if (!data.customerName || data.customerName.length < 2) {
    return { valid: false, message: "Mohon isi nama pelanggan minimal 2 karakter.", fieldId: "custName" };
  }
  const phoneDigits = data.customerPhone.replace(/\D/g, "");
  if (phoneDigits.length < 9 || phoneDigits.length > 15) {
    return { valid: false, message: "Mohon masukkan nomor telepon/WhatsApp yang valid (9–15 digit).", fieldId: "custPhone" };
  }
  if (!data.eventDate) {
    return { valid: false, message: "Mohon pilih tanggal acara.", fieldId: "eventDate" };
  }
  if (data.eventDate < getLocalTodayIso()) {
    return { valid: false, message: "Tanggal acara tidak boleh di masa lalu.", fieldId: "eventDate" };
  }
  if (!data.eventAddress || data.eventAddress.length < 5) {
    return { valid: false, message: "Mohon isi lokasi acara secara lengkap.", fieldId: "eventAddress" };
  }
  return { valid: true };
}

function generateOrderId() {
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  let candidate;
  let attempts = 0;
  do {
    const rand = Math.floor(1000 + Math.random() * 9000);
    candidate = `AD-${datePart}-${rand}`;
    attempts += 1;
  } while (orders.some((o) => o.invoice === candidate) && attempts < 100);
  return candidate;
}

function handleCheckoutSubmit(e) {
  e.preventDefault();
  const clean = (v) =>
    window.AmiPlatform ? AmiPlatform.sanitizeText(v) : String(v ?? "").trim();
  const t = getTenant();
  const dpPct = Number(t.dpPercent) || 30;
  const totals = getCartTotals();
  const formData = {
    customerName: clean(el("custName").value),
    customerPhone: clean(el("custPhone").value),
    eventDate: el("eventDate").value,
    eventTheme: clean(el("eventTheme").value),
    eventAddress: clean(el("eventAddress").value),
    scheme: el("payScheme").value,
    notes: clean(el("eventNotes").value) || "-"
  };

  const errorBox = el("checkoutError");
  const validation = validateCheckoutData(formData, totals);
  if (!validation.valid) {
    if (errorBox) {
      errorBox.textContent = validation.message;
      errorBox.style.display = "block";
    }
    showToast(validation.message);
    if (validation.fieldId) el(validation.fieldId)?.focus();
    return;
  }
  if (errorBox) errorBox.style.display = "none";

  const { subtotal, discount, total } = totals;
  const dueNow = formData.scheme === "DP" ? Math.round(total * (dpPct / 100)) : total;
  const orderId = generateOrderId();

  const order = {
    invoice: orderId,
    orderId,
    tenantId: t.tenantId || "ami-decoration",
    createdAt: new Date().toLocaleString("id-ID"),
    customerName: formData.customerName,
    customerPhone: formData.customerPhone,
    eventDate: formData.eventDate,
    eventTheme: formData.eventTheme,
    eventAddress: formData.eventAddress,
    payScheme: formData.scheme === "DP" ? `DP ${dpPct}%` : "Pembayaran Penuh 100%",
    payMethod: "WhatsApp Admin",
    promoCode: appliedPromo || null,
    notes: formData.notes,
    items: cart.map((item) => ({ ...item })),
    subtotal,
    discount,
    total,
    dueNow,
    status: "Menunggu Konfirmasi DP"
  };

  orders.unshift(order);
  cart = [];
  appliedPromo = null;
  saveState();
  renderCart();
  renderOrders();

  const waUrl = buildWhatsAppUrl(order);
  const waOpened = openWhatsAppCheckout(waUrl);

  showOrderConfirmation(order, waUrl, waOpened);
  showToast(
    waOpened
      ? `Order ${order.invoice} tersimpan! Membuka WhatsApp Admin...`
      : `Order ${order.invoice} tersimpan. Klik tombol WhatsApp untuk mencoba kembali.`
  );
}

function buildOrderSummaryText(order) {
  const orderId = order.orderId || order.invoice;
  const subtotal = Number.isFinite(Number(order.subtotal)) ? Number(order.subtotal) : Number(order.total) || 0;
  const discount = Number.isFinite(Number(order.discount)) ? Number(order.discount) : 0;
  const total = Number(order.total) || Math.max(0, subtotal - discount);
  const dueNow = Number.isFinite(Number(order.dueNow)) ? Number(order.dueNow) : total;
  const items = Array.isArray(order.items) ? order.items : [];

  const itemLines = items
    .map((i, idx) => {
      const isCustom = i.category === "Custom" || String(i.id || "").startsWith("custom-");
      const prefix = isCustom ? "[Custom Decoration] " : "";
      const noteLine = i.note ? `\n   Detail: ${i.note}` : "";
      return `${idx + 1}. ${prefix}${i.name} (x${i.qty}) — ${formatRp(i.price * i.qty)}${noteLine}`;
    })
    .join("\n");

  const discountLine =
    discount > 0
      ? `• Diskon           : - ${formatRp(discount)}${order.promoCode ? ` (Promo ${order.promoCode})` : ""}`
      : `• Diskon           : Rp 0`;

  const payRequestLabel =
    order.payScheme && order.payScheme.includes("Penuh")
      ? `Pembayaran Penuh 100% (${formatRp(dueNow)})`
      : order.payScheme === "Lunas 100%"
        ? `Pembayaran Penuh 100% (${formatRp(dueNow)})`
        : `Permintaan DP 30% (${formatRp(dueNow)})`;

  return [
    `*PESANAN BARU — AMI DECORATION (AD)*`,
    `====================================`,
    `*Order ID:* ${orderId}`,
    ``,
    `*Data Pelanggan & Acara*`,
    `• Nama Pelanggan : ${order.customerName}`,
    `• Nomor Telepon  : ${order.customerPhone}`,
    `• Tanggal Acara  : ${order.eventDate}`,
    `• Lokasi Acara   : ${order.eventAddress}`,
    `• Nuansa Warna   : ${order.eventTheme || "-"}`,
    `• Catatan        : ${order.notes || "-"}`,
    ``,
    `*Daftar Paket & Custom Decoration*`,
    itemLines || "-",
    ``,
    `*Rincian Pembayaran*`,
    `• Subtotal         : ${formatRp(subtotal)}`,
    discountLine,
    `• Total Pembayaran : ${formatRp(total)}`,
    `• Permintaan Bayar : ${payRequestLabel}`,
    ``,
    `Mohon konfirmasi ketersediaan tanggal & detail transaksi dari Admin. Terima kasih!`
  ].join("\n");
}

function buildWhatsAppUrl(order) {
  const summaryText = buildOrderSummaryText(order);
  const waNum = getTenant().whatsapp || WHATSAPP_ADMIN_DEFAULT;
  return `https://wa.me/${waNum}?text=${encodeURIComponent(summaryText)}`;
}

function openWhatsAppCheckout(waUrl) {
  try {
    const popup = window.open(waUrl, "_blank");
    if (!popup || popup.closed || typeof popup.closed === "undefined") {
      return false;
    }
    popup.opener = null;
    return true;
  } catch {
    return false;
  }
}

function showOrderConfirmation(order, waUrl, waOpened) {
  const summaryText = buildOrderSummaryText(order);
  const subtotal = Number.isFinite(Number(order.subtotal)) ? Number(order.subtotal) : Number(order.total) || 0;
  const discount = Number.isFinite(Number(order.discount)) ? Number(order.discount) : 0;

  el("checkoutBody").innerHTML = `
    <div class="invoice-box">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:10px;">
        <div>
          <span class="status-pill">${escapeHtml(order.status || "Menunggu Konfirmasi DP")}</span>
          <h3 style="margin:6px 0 0;">Invoice ${escapeHtml(order.invoice)}</h3>
        </div>
        <img src="logo-ad.svg" alt="AD" width="46" height="46" />
      </div>

      ${
        waOpened
          ? `<div style="background:#ecfdf5; border:1px solid #a7f3d0; color:#065f46; border-radius:10px; padding:10px 12px; font-size:0.88rem; margin-bottom:12px;">
               <strong>WhatsApp Admin telah dibuka.</strong> Pesanan Anda berstatus <em>Menunggu Konfirmasi Admin</em> (belum dibayar) hingga dikonfirmasi oleh Admin via WhatsApp.
             </div>`
          : `<div style="background:#fff7ed; border:1px solid #fdba74; color:#9a3412; border-radius:10px; padding:12px; font-size:0.88rem; margin-bottom:12px;">
               <strong>WhatsApp belum terbuka otomatis</strong> (kemungkinan diblokir oleh popup blocker browser). Silakan tekan tombol <strong>Coba Buka WhatsApp Kembali</strong> di bawah ini.
             </div>`
      }

      <div style="display:grid; gap:6px; font-size:0.9rem; background:#ffffff; padding:14px; border-radius:12px; border:1px solid var(--border);">
        <div><strong>Nama &amp; Telepon:</strong> ${escapeHtml(order.customerName)} (${escapeHtml(order.customerPhone)})</div>
        <div><strong>Tanggal &amp; Lokasi:</strong> ${escapeHtml(order.eventDate)} • ${escapeHtml(order.eventAddress)}</div>
        <div><strong>Tema Warna:</strong> ${escapeHtml(order.eventTheme)}</div>
        <div><strong>Subtotal:</strong> ${formatRp(subtotal)}${discount > 0 ? ` • <strong>Diskon:</strong> - ${formatRp(discount)}` : ""}</div>
        <div><strong>Total Pembayaran:</strong> ${formatRp(order.total)}</div>
        <div><strong>Permintaan Bayar:</strong> ${escapeHtml(order.payScheme)} (${formatRp(order.dueNow)})</div>
      </div>

      <div id="sandboxGatewayPanel" style="margin-top:14px; background:#f8fbff; border:1px dashed #93c5fd; border-radius:12px; padding:12px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <div>
            <strong style="font-size:0.88rem; color:var(--cobalt-dark);">💳 Payment Gateway Sandbox (Simulasi Otomatis)</strong>
            <div style="font-size:0.78rem; color:var(--muted);">Uji pembayaran QRIS / Virtual Account tanpa uang asli — status langsung sinkron ke ERP &amp; SCM.</div>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="simulateSandboxPayBtn">
            Bayar Sandbox ${formatRp(order.dueNow)}
          </button>
        </div>
      </div>

      <div style="margin-top:12px; background:#fffbeb; border:1px solid #fde68a; color:#92400e; border-radius:10px; padding:10px 12px; font-size:0.84rem;">
        <strong>🔒 Penting — Simpan Nomor Invoice Anda: <code>${escapeHtml(order.invoice)}</code></strong><br />
        Demi privasi pelanggan, riwayat pesanan tidak ditampilkan terbuka. Gunakan <strong>Nomor Invoice</strong> + <strong>Nomor WhatsApp</strong> Anda di bagian <em>Cek Status Pesanan</em> kapan saja.
      </div>

      <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:16px;">
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" id="retryWaBtn" class="btn btn-amber">
          ${waOpened ? "Buka WhatsApp Admin Lagi" : "Coba Buka WhatsApp Kembali"}
        </a>
        <button type="button" class="btn btn-outline" id="copyInvoiceBtn">Salin Detail Invoice</button>
        <button type="button" class="btn btn-outline" id="trackThisOrderBtn">Cek Status Pesanan Ini</button>
        <button type="button" class="btn btn-outline" onclick="closeAllOverlays()">Tutup</button>
      </div>
    </div>
  `;

  el("trackThisOrderBtn").onclick = () => {
    activeVerifiedLookup = { invoice: order.invoice, phone: order.customerPhone };
    if (el("lookupInvoice")) el("lookupInvoice").value = order.invoice;
    if (el("lookupPhone")) el("lookupPhone").value = order.customerPhone;
    renderOrders();
    closeAllOverlays();
    el("riwayat")?.scrollIntoView({ behavior: "smooth" });
  };

  el("simulateSandboxPayBtn").onclick = () => {
    const targetOrder = orders.find((o) => o.invoice === order.invoice);
    if (!targetOrder) return;
    const isFull = (targetOrder.dueNow || 0) >= (targetOrder.total || 0);
    targetOrder.status = isFull ? "Lunas" : "DP Terkonfirmasi";
    targetOrder.payMethod = "Sandbox QRIS / VA (" + "SBX-" + Math.floor(100000 + Math.random() * 900000) + ")";
    saveState();
    renderOrders();
    el("sandboxGatewayPanel").innerHTML = `
      <div style="color:var(--success); font-weight:700; font-size:0.9rem;">
        ✓ Pembayaran Sandbox Berhasil! Status pesanan otomatis diperbarui ke "${escapeHtml(targetOrder.status)}" dan tersinkronisasi ke ERP &amp; SCM Admin.
      </div>
    `;
    showToast(`Pembayaran Sandbox ${order.invoice} sukses (${targetOrder.status})!`);
  };

  el("copyInvoiceBtn").onclick = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      showToast("Detail invoice disalin ke clipboard!");
    } catch {
      showToast("Gagal menyalin otomatis, silakan salin manual.");
    }
  };
}

function renderOrders() {
  const container = el("ordersList");
  const closeBtn = el("closeLookupResultBtn");
  if (!container) return;

  if (!activeVerifiedLookup) {
    if (closeBtn) closeBtn.style.display = "none";
    container.innerHTML = `
      <div class="panel-card" style="text-align:center; color:var(--muted);">
        <strong style="color:var(--ink); display:block; margin-bottom:4px;">🔒 Riwayat Pesanan Terkunci Demi Privasi</strong>
        Pesanan pelanggan lain tidak ditampilkan di halaman ini. Silakan masukkan <strong>Nomor Invoice</strong> dan <strong>Nomor WhatsApp</strong> Anda pada formulir di atas untuk melihat status pesanan Anda sendiri.
      </div>
    `;
    return;
  }

  const check = window.AmiPlatform
    ? AmiPlatform.verifyOrderLookup(orders, activeVerifiedLookup.invoice, activeVerifiedLookup.phone)
    : { ok: false, error: "Modul verifikasi belum siap." };

  if (!check.ok) {
    if (closeBtn) closeBtn.style.display = "inline-flex";
    container.innerHTML = `
      <div class="panel-card" style="text-align:center; color:var(--danger); border:1px solid #fecdd3; background:#fff1f2;">
        <strong>Verifikasi Tidak Cocok</strong>
        <p style="margin:6px 0 0; font-size:0.88rem;">${escapeHtml(check.error)}</p>
      </div>
    `;
    return;
  }

  if (closeBtn) closeBtn.style.display = "inline-flex";
  const order = check.order;
  const waUrl = buildWhatsAppUrl(order);
  const items = Array.isArray(order.items) ? order.items : [];
  const maskedPhone = window.AmiPlatform
    ? AmiPlatform.maskPhone(order.customerPhone)
    : escapeHtml(order.customerPhone);
  const maskedAddr = window.AmiPlatform
    ? AmiPlatform.maskAddress(order.eventAddress)
    : escapeHtml(order.eventAddress);

  container.innerHTML = `
    <div class="order-card" style="border:2px solid rgba(28, 95, 173, 0.22);">
      <div>
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong>${escapeHtml(order.invoice)}</strong>
          <span class="status-pill">${escapeHtml(order.status || order.payScheme)}</span>
          <span style="font-size:0.74rem; color:var(--success); font-weight:700;">✓ Terverifikasi Milik Anda</span>
        </div>
        <div style="font-size:0.9rem; margin-top:6px;">
          ${escapeHtml(order.customerName)} (${escapeHtml(maskedPhone)}) • Acara: <strong>${escapeHtml(order.eventDate)}</strong> • Tema: ${escapeHtml(order.eventTheme || "-")}
        </div>
        <div style="font-size:0.84rem; color:var(--muted); margin-top:2px;">
          Lokasi: ${escapeHtml(maskedAddr)} • Paket: ${items.map((i) => `${escapeHtml(i.name)} (x${i.qty})`).join(", ")}
        </div>
      </div>
      <div style="display:flex; flex-direction:column; align-items:flex-end; gap:6px;">
        <div style="text-align:right;">
          <div style="font-weight:800; color:var(--cobalt); font-size:1.05rem;">${formatRp(order.total)}</div>
          <div style="font-size:0.8rem; color:var(--muted);">Skema: ${escapeHtml(order.payScheme || "DP 30%")} (${formatRp(order.dueNow ?? order.total)})</div>
        </div>
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Konfirmasi via WA</a>
      </div>
    </div>
  `;
}

function renderFaqs() {
  el("faqList").innerHTML = FAQS.map(
    (faq, idx) => `
    <div class="faq-item ${idx === 0 ? "open" : ""}">
      <button type="button" class="faq-q">
        <span>${faq.q}</span>
        <span>+</span>
      </button>
      <div class="faq-a">${faq.a}</div>
    </div>
  `
  ).join("");

  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.onclick = () => btn.parentElement.classList.toggle("open");
  });
}

/* Initialization */
document.addEventListener("DOMContentLoaded", () => {
  applyTenantBranding();
  renderCatalog();
  renderCart();
  renderOrders();
  renderFaqs();
  calculateCustom();

  document.querySelectorAll(".swatch-btn").forEach((btn) => {
    btn.onclick = () => setHeroTheme(btn.dataset.theme);
  });

  el("heroOrderThemeBtn").onclick = () => {
    const theme = HERO_THEMES[selectedHeroTheme];
    if (theme) openDetailModal(theme.pkgId);
  };

  document.querySelectorAll(".step-col").forEach((col) => {
    col.onclick = () => selectStep(Number(col.dataset.step));
  });

  document.querySelectorAll(".rail-icon-btn").forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll(".rail-icon-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (btn.dataset.action === "checkout") {
        openCheckoutModal();
      } else if (btn.dataset.jump) {
        document.querySelector(btn.dataset.jump)?.scrollIntoView({ behavior: "smooth" });
      }
    };
  });

  document.querySelectorAll(".pill-btn").forEach((btn) => {
    btn.onclick = () => {
      activeCategory = btn.dataset.cat;
      document.querySelectorAll(".pill-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCatalog();
    };
  });

  el("searchInput").oninput = (e) => {
    searchQuery = e.target.value;
    renderCatalog();
  };

  el("sortSelect").onchange = (e) => {
    sortMode = e.target.value;
    renderCatalog();
  };

  ["calcEvent", "calcWidth", "calcFlower", "calcArea"].forEach((id) => {
    el(id).oninput = calculateCustom;
    el(id).onchange = calculateCustom;
  });
  document.querySelectorAll(".calc-addon").forEach((chk) => {
    chk.onchange = calculateCustom;
  });

  el("addCustomToCartBtn").onclick = () => {
    const custom = calculateCustom();
    addToCart(null, { ...custom, id: "custom-" + Date.now(), isCustom: true });
    openCartDrawer();
  };

  el("openCartBtn").onclick = openCartDrawer;
  el("quickCheckoutBtn").onclick = openCheckoutModal;
  el("proceedCheckoutBtn").onclick = openCheckoutModal;
  el("closeCartBtn").onclick = closeAllOverlays;
  el("closeDetailBtn").onclick = closeAllOverlays;
  el("closeCheckoutBtn").onclick = closeAllOverlays;
  el("overlay").onclick = closeAllOverlays;

  el("applyPromoQuickBtn").onclick = () => {
    applyPromo(getTenant().promoCode || "AMIBARU10");
    openCartDrawer();
  };
  el("applyPromoBtn").onclick = () => applyPromo(el("promoInput").value);

  if (el("aiAdvisorForm") && window.AmiPlatform) {
    el("aiAdvisorForm").onsubmit = async (e) => {
      e.preventDefault();
      const btn = el("aiSubmitBtn");
      btn.disabled = true;
      btn.textContent = "Menganalisis...";
      try {
        const rec = await AmiPlatform.getAiRecommendation(
          {
            eventType: el("aiEventType").value,
            budget: el("aiBudget").value,
            stylePref: el("aiStylePref").value,
            question: el("aiQuestion").value
          },
          PACKAGES
        );
        el("aiRecTitle").textContent = `${rec.pkg.name} (${formatRp(rec.pkg.price)})`;
        el("aiRecText").textContent = rec.advice;
        el("aiEngineStatusBadge").textContent = rec.source;
        el("aiRecActions").innerHTML = `
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button type="button" class="btn btn-amber btn-sm" id="aiAddRecBtn">+ Masukkan Paket Ini ke Keranjang</button>
            <button type="button" class="btn btn-outline btn-sm" style="color:#fff; border-color:rgba(255,255,255,0.4);" id="aiDetailRecBtn">Lihat Detail</button>
          </div>
        `;
        el("aiAddRecBtn").onclick = () => {
          addToCart(null, {
            id: rec.pkg.id + "-" + Date.now(),
            pkgId: rec.pkg.id,
            name: rec.pkg.name,
            category: rec.pkg.category,
            price: rec.pkg.price,
            note: rec.theme + " (Rekomendasi AI)",
            isCustom: true
          });
          openCartDrawer();
        };
        el("aiDetailRecBtn").onclick = () => openDetailModal(rec.pkg.id);
      } finally {
        btn.disabled = false;
        btn.textContent = "✨ Minta Rekomendasi AI";
      }
    };
  }

  if (el("orderLookupForm")) {
    el("orderLookupForm").onsubmit = (e) => {
      e.preventDefault();
      activeVerifiedLookup = {
        invoice: el("lookupInvoice").value.trim(),
        phone: el("lookupPhone").value.trim()
      };
      renderOrders();
    };
  }

  if (el("closeLookupResultBtn")) {
    el("closeLookupResultBtn").onclick = () => {
      activeVerifiedLookup = null;
      if (el("orderLookupForm")) el("orderLookupForm").reset();
      renderOrders();
      showToast("Tampilan pesanan ditutup & dikunci kembali.");
    };
  }

  selectStep(0);

  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_ORDERS) {
      orders = loadJson(STORAGE_ORDERS, []);
      renderOrders();
    } else if (e.key === "ami_decoration_saas_config_v1") {
      applyTenantBranding();
      renderCart();
    }
  });
});
