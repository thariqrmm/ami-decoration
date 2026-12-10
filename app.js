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
    bg: "linear-gradient(135deg, #1c5fad, #58b8f5)",
    pkgId: "pkg-lamaran-royal"
  },
  sage: {
    label: "Sage Garden",
    title: "Garden Arch Natural",
    sub: "Hijau Sage + Bunga Putih Bersih",
    note: "Favorit untuk Akad Outdoor & Intimate",
    bg: "linear-gradient(135deg, #255c4e, #6eb29d)",
    pkgId: "pkg-wedding-akad"
  },
  pastel: {
    label: "Pastel Romantic",
    title: "Soft Pastel Backdrop",
    sub: "Blush Pink + Lilac + Balon Organik",
    note: "Manis untuk Ulang Tahun & Aqiqah",
    bg: "linear-gradient(135deg, #b84b7a, #f29ec3)",
    pkgId: "pkg-birthday-fun"
  },
  mono: {
    label: "Modern Classic",
    title: "Monochrome Minimalist",
    sub: "Putih Bersih + Hitam Elegan + Spotlight",
    note: "Tampilan bersih untuk Wedding Hall",
    bg: "linear-gradient(135deg, #1b2432, #4b5d78)",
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
    title: "Langkah 04 — Checkout & Kunci Jadwal (DP 30%)",
    text: "Periksa keranjang, masukkan kode promo AMIBARU10, lalu isi data tanggal & lokasi acara di formulir Checkout.",
    cta: "Buka Formulir Checkout",
    action: "checkout"
  },
  {
    title: "Langkah 05 — Tim AD Siap Pasang di Hari-H",
    text: "Setelah checkout selesai, nomor invoice booking tersimpan otomatis dan tim Ami Decoration siap mewujudkan acaramu.",
    cta: "Lihat Riwayat Booking",
    target: "#riwayat"
  }
];

const FAQS = [
  {
    q: "Berapa minimal DP untuk mengunci tanggal acara?",
    a: "Anda cukup membayar DP 30% dari total tagihan saat checkout untuk mengunci tanggal. Pelunasan dapat dilakukan H-1 atau setelah pemasangan selesai."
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

let cart = loadJson(STORAGE_CART, []);
let orders = loadJson(STORAGE_ORDERS, []);
let appliedPromo = loadJson(STORAGE_PROMO, null);
let activeCategory = "Semua";
let searchQuery = "";
let sortMode = "featured";
let selectedHeroTheme = "royal";

const el = (id) => document.getElementById(id);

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
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = appliedPromo === "AMIBARU10" ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(0, subtotal - discount);
  return { subtotal, discount, total };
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

  const { subtotal, discount, total } = getCartTotals();
  el("cartTotalsBox").innerHTML = `
    <div style="display:flex; justify-content:space-between;">
      <span>Subtotal</span>
      <strong>${formatRp(subtotal)}</strong>
    </div>
    ${
      discount > 0
        ? `<div style="display:flex; justify-content:space-between; color:var(--success);">
             <span>Diskon (AMIBARU10 - 10%)</span>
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
  const code = (codeRaw || "").trim().toUpperCase();
  if (code === "AMIBARU10") {
    appliedPromo = "AMIBARU10";
    saveState();
    renderCart();
    showToast("Kode promo AMIBARU10 aktif (Diskon 10%)!");
  } else if (!code) {
    appliedPromo = null;
    saveState();
    renderCart();
    showToast("Kode promo dihapus.");
  } else {
    showToast("Kode promo tidak dikenali. Coba: AMIBARU10");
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

  const { subtotal, discount, total } = getCartTotals();
  const dpAmount = Math.round(total * 0.3);
  const minDate = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  el("checkoutBody").innerHTML = `
    <form id="checkoutForm" class="form-grid">
      <div class="field full invoice-box" style="margin-bottom:4px;">
        <strong>Ringkasan Keranjang (${cart.reduce((s, i) => s + i.qty, 0)} item)</strong>
        <div style="font-size:0.86rem; margin-top:6px; display:grid; gap:4px;">
          ${cart.map((i) => `<div style="display:flex; justify-content:space-between;"><span>${i.name} × ${i.qty}</span><strong>${formatRp(i.price * i.qty)}</strong></div>`).join("")}
          ${discount > 0 ? `<div style="display:flex; justify-content:space-between; color:var(--success);"><span>Promo AMIBARU10</span><strong>- ${formatRp(discount)}</strong></div>` : ""}
          <div style="display:flex; justify-content:space-between; border-top:1px solid #bfd6f6; padding-top:6px; margin-top:4px;">
            <strong>Total Tagihan</strong>
            <strong style="color:var(--cobalt);">${formatRp(total)}</strong>
          </div>
        </div>
      </div>

      <div class="field">
        <label for="custName">Nama Lengkap *</label>
        <input id="custName" class="input" required placeholder="Contoh: Rina &amp; Dimas" />
      </div>

      <div class="field">
        <label for="custPhone">Nomor WhatsApp *</label>
        <input id="custPhone" class="input" required placeholder="08xxxxxxxxxx" />
      </div>

      <div class="field">
        <label for="eventDate">Tanggal Acara *</label>
        <input id="eventDate" type="date" class="input" required min="${minDate}" />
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
        <label for="eventAddress">Alamat / Nama Gedung Acara *</label>
        <input id="eventAddress" class="input" required placeholder="Jl. Mawar No. 12 / Gedung Serbaguna..." />
      </div>

      <div class="field">
        <label for="payScheme">Skema Pembayaran</label>
        <select id="payScheme" class="input">
          <option value="DP">DP 30% Sekarang (${formatRp(dpAmount)})</option>
          <option value="FULL">Bayar Lunas 100% (${formatRp(total)})</option>
        </select>
      </div>

      <div class="field">
        <label for="payMethod">Metode Pembayaran</label>
        <select id="payMethod" class="input">
          <option value="Transfer Bank BCA">Transfer Bank BCA</option>
          <option value="Transfer Bank Mandiri">Transfer Bank Mandiri</option>
          <option value="QRIS AD">QRIS (Semua E-Wallet &amp; Bank)</option>
          <option value="GoPay / OVO / DANA">GoPay / OVO / DANA</option>
        </select>
      </div>

      <div class="field full">
        <label for="eventNotes">Catatan (Tulisan Nama di Backdrop / Jam Acara)</label>
        <textarea id="eventNotes" class="input" rows="2" placeholder="Contoh: Inisial R &amp; D, acara mulai pukul 09.00 WIB"></textarea>
      </div>

      <div class="field full" style="display:flex; justify-content:flex-end; gap:10px; margin-top:6px;">
        <button type="button" class="btn btn-outline" onclick="closeAllOverlays()">Batal</button>
        <button type="submit" class="btn btn-amber">Konfirmasi &amp; Buat Invoice Checkout</button>
      </div>
    </form>
  `;

  el("checkoutForm").onsubmit = handleCheckoutSubmit;

  closeAllOverlays();
  el("overlay").classList.add("open");
  el("checkoutModal").classList.add("open");
}

function handleCheckoutSubmit(e) {
  e.preventDefault();
  const { subtotal, discount, total } = getCartTotals();
  const scheme = el("payScheme").value;
  const dueNow = scheme === "DP" ? Math.round(total * 0.3) : total;

  const order = {
    invoice: "AD-" + new Date().toISOString().slice(2, 10).replace(/-/g, "") + "-" + Math.floor(1000 + Math.random() * 9000),
    createdAt: new Date().toLocaleString("id-ID"),
    customerName: el("custName").value.trim(),
    customerPhone: el("custPhone").value.trim(),
    eventDate: el("eventDate").value,
    eventTheme: el("eventTheme").value,
    eventAddress: el("eventAddress").value.trim(),
    payScheme: scheme === "DP" ? "DP 30%" : "Lunas 100%",
    payMethod: el("payMethod").value,
    notes: el("eventNotes").value.trim() || "-",
    items: [...cart],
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

  showOrderConfirmation(order);
  showToast(`Invoice ${order.invoice} berhasil dibuat!`);
}

function buildOrderSummaryText(order) {
  const itemLines = order.items.map((i) => `- ${i.name} (x${i.qty}): ${formatRp(i.price * i.qty)}`).join("\n");
  return [
    `HALO AMI DECORATION (AD)`,
    `Invoice: ${order.invoice}`,
    `Nama: ${order.customerName}`,
    `WhatsApp: ${order.customerPhone}`,
    `Tanggal Acara: ${order.eventDate}`,
    `Tema Warna: ${order.eventTheme}`,
    `Lokasi: ${order.eventAddress}`,
    `Catatan: ${order.notes}`,
    ``,
    `Detail Paket:`,
    itemLines,
    ``,
    `Total Tagihan: ${formatRp(order.total)}`,
    `Skema Bayar: ${order.payScheme} (${formatRp(order.dueNow)})`,
    `Metode: ${order.payMethod}`
  ].join("\n");
}

function showOrderConfirmation(order) {
  const summaryText = buildOrderSummaryText(order);
  const waUrl = `https://wa.me/?text=${encodeURIComponent(summaryText)}`;

  el("checkoutBody").innerHTML = `
    <div class="invoice-box">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:10px;">
        <div>
          <span class="status-pill">Booking Tercatat</span>
          <h3 style="margin:6px 0 0;">Invoice ${order.invoice}</h3>
        </div>
        <img src="logo-ad.svg" alt="AD" width="46" height="46" />
      </div>
      <p style="margin:0 0 12px; color:var(--muted); font-size:0.9rem;">
        Terima kasih <strong>${order.customerName}</strong>! Ringkasan pesanan sudah tersimpan di halaman Riwayat Booking.
      </p>
      <div style="display:grid; gap:6px; font-size:0.9rem; background:#ffffff; padding:14px; border-radius:12px; border:1px solid var(--border);">
        <div><strong>Tanggal &amp; Lokasi:</strong> ${order.eventDate} • ${order.eventAddress}</div>
        <div><strong>Tema Warna:</strong> ${order.eventTheme}</div>
        <div><strong>Skema &amp; Metode:</strong> ${order.payScheme} (${formatRp(order.dueNow)}) via ${order.payMethod}</div>
        <div><strong>Total Keseluruhan:</strong> ${formatRp(order.total)}</div>
      </div>
      <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:16px;">
        <button type="button" class="btn btn-primary" id="copyInvoiceBtn">Salin Detail Invoice</button>
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-amber">Kirim ke WhatsApp</a>
        <button type="button" class="btn btn-outline" onclick="closeAllOverlays(); document.getElementById('riwayat').scrollIntoView({behavior:'smooth'});">Tutup</button>
      </div>
    </div>
  `;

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
  if (!orders.length) {
    container.innerHTML = `
      <div class="panel-card" style="text-align:center; color:var(--muted);">
        Belum ada booking tersimpan. Coba pilih paket dan lakukan checkout untuk melihat invoice Anda di sini.
      </div>
    `;
    return;
  }

  container.innerHTML = orders
    .map(
      (order) => `
      <div class="order-card">
        <div>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <strong>${order.invoice}</strong>
            <span class="status-pill">${order.status || order.payScheme}</span>
          </div>
          <div style="font-size:0.9rem; margin-top:4px;">
            ${order.customerName} • Acara: <strong>${order.eventDate}</strong> • Tema: ${order.eventTheme}
          </div>
          <div style="font-size:0.82rem; color:var(--muted);">
            ${order.items.map((i) => `${i.name} (x${i.qty})`).join(", ")}
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-weight:800; color:var(--cobalt); font-size:1.05rem;">${formatRp(order.total)}</div>
          <div style="font-size:0.8rem; color:var(--muted);">Tagihan awal: ${formatRp(order.dueNow)}</div>
        </div>
      </div>
    `
    )
    .join("");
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
    applyPromo("AMIBARU10");
    openCartDrawer();
  };
  el("applyPromoBtn").onclick = () => applyPromo(el("promoInput").value);

  el("clearOrdersBtn").onclick = () => {
    orders = [];
    saveState();
    renderOrders();
    showToast("Riwayat pesanan dibersihkan.");
  };

  selectStep(0);

  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_ORDERS) {
      orders = loadJson(STORAGE_ORDERS, []);
      renderOrders();
    }
  });
});
