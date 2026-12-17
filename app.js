const PACKAGES = [
  {
    id: "pkg-corp-conference",
    name: "Paket Corporate Seminar & Conference Full Set",
    category: "Corporate & Stage",
    price: 6500000,
    unitLabel: "/ hari",
    popular: true,
    tone: "tone-sky",
    photo: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=72",
    summary: "Solusi lengkap seminar, raker, & konferensi: panggung backdrop, layar proyektor ganda, meja IBM, kursi futura, & sound.",
    features: [
      "Stage Backdrop 6m + Panggung Modular karpet rapi",
      "2 Set Proyektor 5.000 ANSI Lumens + Fastfold Screen 2x3m",
      "15 Meja IBM (180x45cm + skirting) & 100 Kursi Futura bercover",
      "Sound System 3.000W + 4 Mic Wireless + Teknisi Standby"
    ]
  },
  {
    id: "pkg-videotron-p29",
    name: "Sewa LED Videotron Indoor High-Res P2.9 (8 m²)",
    category: "Visual & AV",
    price: 6800000,
    unitLabel: "/ hari",
    popular: true,
    tone: "tone-cobalt",
    photo: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=72",
    summary: "Layar LED Videotron tajam 2x4 meter (8 m²) refresh rate tinggi bebas flicker kamera untuk panggung utama.",
    features: [
      "Panel LED Indoor P2.9 ukuran 2m × 4m (8 m²)",
      "Video Processor Novastar + Laptop Playback & Switcher HDMI",
      "Konstruksi Leveling / Rigging Frame aman & rapi",
      "Operator Visual & Teknisi Standby selama acara"
    ]
  },
  {
    id: "pkg-proyektor-5000",
    name: "Paket Proyektor 5.000 ANSI Lumens + Screen 2x3m",
    category: "Visual & AV",
    price: 1350000,
    unitLabel: "/ hari",
    popular: false,
    tone: "tone-sky",
    photo: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=72",
    summary: "Proyektor terang untuk ballroom/aula besar lengkap dengan layar Fastfold 2x3 meter dan distribusi kabel HDMI.",
    features: [
      "1 Unit Proyektor 5.000 ANSI Lumens Full HD",
      "Layar Fastfold 2x3 Meter (Front / Rear Projection)",
      "HDMI Extender / Splitter + Kabel hingga 25 Meter",
      "Instalasi & kalibrasi fokus oleh kru teknis"
    ]
  },
  {
    id: "pkg-tenda-roder",
    name: "Sewa Tenda Roder / Dekorasi Outdoor VIP (10x15m)",
    category: "Tenda & Outdoor",
    price: 11500000,
    unitLabel: "/ acara",
    popular: true,
    tone: "tone-amber",
    photo: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=72",
    summary: "Tenda bentang lebar 150 m² kokoh untuk pameran, ground-breaking, gathering perusahaan, atau resepsi outdoor.",
    features: [
      "Tenda 10m × 15m (150 m²) konstruksi kokoh + plafon dekorasi",
      "Full Flooring papan berlapis karpet baru",
      "2 Unit AC Standing 5 PK / Misty Fan + Lampu Chandelier LED",
      "Pemasangan H-1 oleh tim konstruksi berpengalaman"
    ]
  },
  {
    id: "pkg-tenda-sarnafil",
    name: "Paket Booth Tenda Sarnafil / Kerucut Expo (3 Unit 5x5m)",
    category: "Tenda & Outdoor",
    price: 2550000,
    unitLabel: "/ hari",
    popular: false,
    tone: "tone-sky",
    photo: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=900&q=72",
    summary: "Tenda kerucut aluminium putih bersih untuk bazar, festival kuliner, posko registrasi, & pameran.",
    features: [
      "3 Unit Tenda Sarnafil Aluminium 5×5m dinding terpal putih",
      "3 Meja IBM Registrasi + 6 Kursi Futura bercover",
      "Instalasi lampu TL LED & stopkontak listrik tiap booth",
      "Gratis bongkar pasang area dalam kota"
    ]
  },
  {
    id: "pkg-kursi-ibm",
    name: "Paket Sewa 100 Kursi Futura + 20 Meja IBM Training",
    category: "Kursi & Meja",
    price: 2700000,
    unitLabel: "/ hari",
    popular: true,
    tone: "tone-cobalt",
    photo: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=72",
    summary: "Set classroom/meeting rapi untuk ujian, workshop, pelatihan korporat, dan konferensi hotel/kampus.",
    features: [
      "100 Unit Kursi Futura original + cover putih/hitam ketat",
      "20 Unit Meja IBM (180×45 cm) + taplak skirting rapi",
      "Opsi tambahan pita kursi sesuai warna identitas perusahaan",
      "Penataan layout classroom / U-shape / theater oleh kru"
    ]
  },
  {
    id: "pkg-gala-banquet",
    name: "Paket Gala Dinner (10 Round Table + 80 Kursi Tiffany)",
    category: "Kursi & Meja",
    price: 3800000,
    unitLabel: "/ hari",
    popular: false,
    tone: "tone-amber",
    photo: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=72",
    summary: "Tata meja jamuan eksklusif untuk awarding night, corporate dinner, dan perayaan VIP.",
    features: [
      "10 Meja Bulat (Round Table Ø 160cm) + tablecloth panjang",
      "80 Kursi Tiffany Gold / White lengkap dengan bantalan duduk",
      "Centerpiece bunga meja elegan di setiap meja tamu",
      "Pengiriman & penataan rapi siap pakai sebelum tamu hadir"
    ]
  },
  {
    id: "pkg-stage-concert",
    name: "Paket Panggung Launching, Rigging & Stage Lighting",
    category: "Corporate & Stage",
    price: 8900000,
    unitLabel: "/ acara",
    popular: true,
    tone: "tone-cobalt",
    photo: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=72",
    summary: "Produksi panggung 6x4m dengan tata cahaya panggung dinamis dan sound system bertenaga untuk launching & musik.",
    features: [
      "Panggung Modular 6×4m tinggi 60–80cm + tangga & karpet",
      "4 Beam Moving Head + 8 Par LED + Smoke Machine + Mixer DMX",
      "Sound System Line Array 5.000W + Monitor Panggung",
      "Lighting Designer & Sound Engineer selama acara"
    ]
  },
  {
    id: "pkg-wedding-akad",
    name: "Paket Dekorasi Akad & Wedding Intimate Hall",
    category: "Wedding & Lamaran",
    price: 3450000,
    unitLabel: "/ acara",
    popular: false,
    tone: "tone-amber",
    photo: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=72",
    summary: "Dekorasi pelaminan elegan 4.5–6m lengkap dengan set meja akad, bunga segar aksen, dan kursi Tiffany.",
    features: [
      "Backdrop pelaminan modular 4.5–6m + sofa pengantin",
      "Set meja akad + 6 kursi Tiffany berpita",
      "Welcome sign acrylic + lorong standing flower",
      "Ambient warm spotlight & karpet area pelaminan"
    ]
  },
  {
    id: "pkg-lamaran-royal",
    name: "Paket Dekorasi Lamaran & Private Gathering",
    category: "Wedding & Lamaran",
    price: 1550000,
    unitLabel: "/ acara",
    popular: false,
    tone: "tone-sky",
    photo: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=72",
    summary: "Backdrop arch modern 3m dengan inisial custom, pencahayaan hangat, dan kursi tamu keluarga.",
    features: [
      "Backdrop lengkung 3m + custom tulisan acara / inisial",
      "Rangkaian floral kiri-kanan + 2 lampu sorot warm white",
      "2 Kursi utama + 20 Kursi Futura bercover untuk keluarga",
      "Bongkar pasang bersih di rumah maupun restoran"
    ]
  }
];

const CUSTOM_RENTAL_ITEMS = [
  { id: "rent-futura", sku: "AD-CHR-01", name: "Kursi Futura + Cover Rapi", unit: "unit", step: 10, price: 15000, desc: "Min. kelipatan 10 kursi seminar/tamu" },
  { id: "rent-tiffany", sku: "AD-FRN-01", name: "Kursi Tiffany / VIP Cushion", unit: "unit", step: 5, price: 45000, desc: "Kursi estetik Gala Dinner & VIP" },
  { id: "rent-ibm", sku: "AD-TBL-01", name: "Meja IBM 180×45cm + Skirting", unit: "unit", step: 2, price: 75000, desc: "Meja seminar, rapat & registrasi" },
  { id: "rent-round", sku: "AD-TBL-02", name: "Meja Bulat Banquet Ø160cm", unit: "unit", step: 2, price: 110000, desc: "Termasuk taplak meja jamuan" },
  { id: "rent-sarnafil", sku: "AD-TNT-01", name: "Tenda Sarnafil / Kerucut 5×5m", unit: "unit", step: 1, price: 850000, desc: "Tenda booth pameran & bazar" },
  { id: "rent-roder", sku: "AD-TNT-02", name: "Tenda Roder / Dekorasi VIP (25m²)", unit: "blok", step: 1, price: 1350000, desc: "Per blok 5×5m + plafon & flooring" },
  { id: "rent-videotron", sku: "AD-LED-01", name: "LED Videotron P2.9 High-Res", unit: "m²", step: 2, price: 850000, desc: "Termasuk processor & operator" },
  { id: "rent-proyektor", sku: "AD-PRJ-01", name: "Proyektor 5.000 Lumens + Screen", unit: "set", step: 1, price: 1250000, desc: "Layar Fastfold 2×3m + kabel HDMI" },
  { id: "rent-stage", sku: "AD-BDR-01", name: "Panggung & Backdrop Custom", unit: "meter", step: 2, price: 450000, desc: "Panggung modular berkarpet / backdrop" },
  { id: "rent-sound", sku: "AD-LGT-01", name: "Sound System & Stage Lighting", unit: "paket", step: 1, price: 1500000, desc: "Audio 3000W + Par LED & Moving Beam" }
];

const RENTAL_PRESETS = {
  seminar: { "rent-futura": 100, "rent-ibm": 16, "rent-proyektor": 2, "rent-stage": 6, "rent-sound": 1 },
  expo: { "rent-sarnafil": 4, "rent-videotron": 8, "rent-ibm": 8, "rent-futura": 40, "rent-sound": 1 },
  concert: { "rent-videotron": 12, "rent-stage": 8, "rent-sound": 2, "rent-roder": 2, "rent-futura": 60 },
  wedding: { "rent-tiffany": 80, "rent-round": 10, "rent-roder": 3, "rent-stage": 6, "rent-sound": 1 },
  clear: {}
};

let customRentalQty = { ...RENTAL_PRESETS.seminar };

const HERO_THEMES = {
  corporate: {
    label: "Corporate & Seminar",
    title: "LED Videotron + Stage Conference",
    sub: "Meja IBM, Kursi Futura, Proyektor & Sound",
    note: "Favorit Konferensi, Raker & Seminar",
    bg: "linear-gradient(160deg, rgba(6,19,38,0.45), rgba(6,19,38,0.82)), url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=72') center/cover",
    pkgId: "pkg-corp-conference"
  },
  outdoor: {
    label: "Tenda & Outdoor Expo",
    title: "Tenda Roder & Booth Sarnafil",
    sub: "Flooring Karpet, AC Standing & Pameran",
    note: "Cocok untuk Bazar, Festival & Groundbreaking",
    bg: "linear-gradient(160deg, rgba(14,62,92,0.45), rgba(6,19,38,0.82)), url('https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=72') center/cover",
    pkgId: "pkg-tenda-roder"
  },
  gala: {
    label: "Gala & Launching",
    title: "Panggung Rigging & Banquet Hall",
    sub: "Beam Lighting, Videotron & Round Table",
    note: "Meriah untuk Awarding Night & Konser Mini",
    bg: "linear-gradient(160deg, rgba(24,24,48,0.45), rgba(6,19,38,0.84)), url('https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=72') center/cover",
    pkgId: "pkg-stage-concert"
  },
  wedding: {
    label: "Wedding & Intimate",
    title: "Pelaminan Elegan & Floral Hall",
    sub: "Backdrop Custom, Kursi Tiffany & Warm Light",
    note: "Tetap Tersedia untuk Akad, Resepsi & Lamaran",
    bg: "linear-gradient(160deg, rgba(88,28,60,0.42), rgba(14,22,38,0.82)), url('https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=72') center/cover",
    pkgId: "pkg-wedding-akad"
  }
};

const STEPS_DATA = [
  {
    title: "Langkah 01 — Tentukan Konsep & Skala Event",
    text: "Pilih fokus acara Anda (Corporate Conference, Pameran Tenda Outdoor, Gala Launching, atau Wedding) beserta kapasitas tamu.",
    cta: "Lihat Konsep di Atas",
    target: "#beranda"
  },
  {
    title: "Langkah 02 — Pilih Paket Bundling Event",
    text: "Telusuri paket lengkap Videotron LED, Proyektor, Tenda Roder/Sarnafil, Kursi & Meja IBM, hingga Dekorasi Pelaminan.",
    cta: "Buka Katalog Event",
    target: "#katalog"
  },
  {
    title: "Langkah 03 — Rakit Sewa Alat Satuan (Custom)",
    text: "Butuh 150 kursi, 20 meja IBM, 12 m² videotron, 2 proyektor, dan 3 tenda? Atur jumlah persisnya di Custom Rental Builder.",
    cta: "Rakit Sewa Custom",
    target: "#simulasi"
  },
  {
    title: "Langkah 04 — Checkout & Kunci Jadwal Armada",
    text: "Cek ketersediaan tanggal acara secara instan, pakai kode promo aktif, dan konfirmasi bukti transfer DP secara manual melalui WhatsApp Admin.",
    cta: "Buka Formulir Booking",
    action: "checkout"
  },
  {
    title: "Langkah 05 — Pantau Status & Loading Kru H-1",
    text: "Tim teknis & logistik kami melakukan loading H-1, standby selama acara, serta Anda bisa mengecek status via Nomor Invoice + WA.",
    cta: "Cek Status Pesanan",
    target: "#riwayat"
  }
];

const FAQS = [
  {
    q: "Apakah bisa menyewa peralatan satuan seperti Kursi, Meja IBM, Videotron, atau Proyektor saja?",
    a: "Sangat bisa! Gunakan fitur 'Custom Sewa Perlengkapan Event' di halaman ini untuk memilih jumlah kursi, meja IBM, m² videotron, proyektor, atau tenda sesuai kebutuhan lalu masukkan ke keranjang."
  },
  {
    q: "Apakah sewa Videotron dan Proyektor sudah termasuk operator dan instalasi kabel?",
    a: "Ya, seluruh penyewaan LED Videotron dan Proyektor 5.000 ANSI Lumens sudah termasuk konstruksi frame/screen, distribusi kabel HDMI, serta teknisi/operator standby."
  },
  {
    q: "Kapan tim melakukan loading pemasangan tenda, panggung, dan perlengkapan event?",
    a: "Untuk event skala besar (Tenda Roder, Panggung Rigging, Videotron), loading dimulai H-1 malam atau minimal 5–6 jam sebelum open gate agar gladi resik berjalan lancar."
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
  document.title = `${t.brandName} (${t.shortCode || "AD"}) — Sewa Alat Event, Videotron, Tenda & Dekorasi`;
  if (el("promoCodeDisplay")) el("promoCodeDisplay").textContent = t.promoCode;
  if (el("promoPctDisplay")) el("promoPctDisplay").textContent = `${t.promoDiscountPct}%`;
  if (el("brandNameHeader")) el("brandNameHeader").textContent = t.brandName;
  if (el("brandTaglineHeader")) el("brandTaglineHeader").textContent = t.tagline;
  if (el("heroEyebrow")) el("heroEyebrow").textContent = `${t.shortCode || "AD"} • Event Production, Rental Alat & Dekorasi`;
  if (el("heroBrandHighlight")) el("heroBrandHighlight").textContent = t.brandName;
  if (el("aboutBrandName")) el("aboutBrandName").textContent = t.brandName;
  if (el("footerBrandName")) el("footerBrandName").textContent = `${t.brandName} (${t.shortCode || "AD"})`;
  if (el("footerPromoCode")) el("footerPromoCode").textContent = t.promoCode;
  const waHref = `https://wa.me/${t.whatsapp || WHATSAPP_ADMIN_DEFAULT}`;
  if (el("aboutWaLink")) el("aboutWaLink").href = waHref;
  if (el("footerWaLink")) el("footerWaLink").href = waHref;
  if (el("promoInput")) el("promoInput").placeholder = `Kode promo (${t.promoCode})`;
  if (FAQS[3]) {
    FAQS[3].q = `Bagaimana cara memakai kode promo ${t.promoCode}?`;
    FAQS[3].a = `Klik tombol 'Klaim Kode' di bar atas atau masukkan ${t.promoCode} pada kolom kode promo di keranjang belanja untuk mendapatkan potongan ${t.promoDiscountPct || 10}%.`;
  }
  if (el("aiEngineStatusBadge") && window.AmiPlatform) {
    el("aiEngineStatusBadge").textContent = AmiPlatform.getUnlockedApiKey()
      ? "Gemini API Connected"
      : "Smart Estimator Ready";
  }
}

let cart = loadJson(STORAGE_CART, []);
let orders = loadJson(STORAGE_ORDERS, []);
let appliedPromo = loadJson(STORAGE_PROMO, null);
let activeCategory = "Semua";
let searchQuery = "";
let sortMode = "featured";
let selectedHeroTheme = "corporate";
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
    .map((pkg) => {
      const coverStyle = pkg.photo
        ? `style="background: linear-gradient(180deg, rgba(11, 18, 30, 0.34) 0%, rgba(11, 18, 30, 0.04) 48%, rgba(11, 18, 30, 0.28) 100%), url('${pkg.photo}') center / cover no-repeat;"`
        : "";
      return `
      <article class="product-card">
        <div class="product-cover ${pkg.tone}" ${coverStyle}>
          <div class="badge-row">
            <span class="cat-badge">${escapeHtml(pkg.category)}</span>
            ${pkg.popular ? '<span class="pop-badge">Terlaris</span>' : ""}
          </div>
        </div>
        <div class="product-body">
          <h3>${escapeHtml(pkg.name)}</h3>
          <p class="product-summary">${escapeHtml(pkg.summary)}</p>
          <ul class="product-features">
            ${pkg.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
          </ul>
          <div class="product-card-foot">
            <div class="product-price-block">
              <span class="price-caption">Tarif Sewa</span>
              <div class="product-price">${formatRp(pkg.price)} <small>${escapeHtml(pkg.unitLabel || "")}</small></div>
            </div>
            <div class="product-actions">
              <button type="button" class="btn btn-outline btn-sm" onclick="openDetailModal('${pkg.id}')">Detail</button>
              <button type="button" class="btn btn-primary btn-sm" onclick="addToCart('${pkg.id}')">+ Keranjang</button>
              <button type="button" class="btn btn-amber btn-sm" onclick="buyNow('${pkg.id}')">Booking</button>
            </div>
          </div>
        </div>
      </article>
    `;
    })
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

  const coverStyle = pkg.photo
    ? `background: linear-gradient(180deg, rgba(6, 19, 38, 0.2), rgba(6, 19, 38, 0.88)), url('${pkg.photo}') center / cover no-repeat;`
    : "";
  el("detailTitle").textContent = pkg.name;
  el("detailBody").innerHTML = `
    <div class="product-cover ${pkg.tone}" style="border-radius:14px; margin-bottom:16px; ${coverStyle}">
      <span class="cat-badge" style="width:fit-content;">${escapeHtml(pkg.category)}</span>
      <h3 style="margin:12px 0 4px; color:#ffffff;">${escapeHtml(pkg.name)}</h3>
      <div class="product-price" style="margin:0; color:#f6c453;">${formatRp(pkg.price)} <small style="color:#e2e8f0;">${escapeHtml(pkg.unitLabel || "")}</small></div>
    </div>
    <p style="margin-top:0; color:var(--muted);">${escapeHtml(pkg.summary)}</p>
    <h4 style="margin:14px 0 8px;">Spesifikasi &amp; Fasilitas Paket:</h4>
    <ul style="margin:0 0 16px; padding-left:20px; color:var(--ink);">
      ${pkg.features.map((f) => `<li style="margin-bottom:6px;">${escapeHtml(f)}</li>`).join("")}
    </ul>
    <div class="field" style="margin-bottom:16px;">
      <label for="detailThemeSelect">Pilih Konsep Setup / Warna Cover</label>
      <select id="detailThemeSelect" class="input">
        <option value="Corporate Blue & Clean Stage">Corporate Blue &amp; Clean Stage</option>
        <option value="Black & Gold VIP Gala">Black &amp; Gold VIP Gala</option>
        <option value="Clean White Outdoor / Exhibition">Clean White Outdoor / Exhibition</option>
        <option value="Elegant Wedding & Floral">Elegant Wedding &amp; Floral</option>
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

/* Custom Event Equipment Rental Builder */
function renderCustomRentalBuilder() {
  const grid = el("customRentalGrid");
  if (!grid) return;
  grid.innerHTML = CUSTOM_RENTAL_ITEMS.map((item) => {
    const qty = Number(customRentalQty[item.id]) || 0;
    return `
      <div class="rental-row ${qty > 0 ? "selected" : ""}">
        <div class="rental-info">
          <code class="sku-tag mono">${escapeHtml(item.sku)}</code>
          <strong>${escapeHtml(item.name)}</strong>
          <span class="mono">${formatRp(item.price)} / ${escapeHtml(item.unit)}</span>
          <small>${escapeHtml(item.desc)}</small>
        </div>
        <div class="rental-stepper">
          <button type="button" class="step-qty-btn" onclick="stepCustomRental('${item.id}', -${item.step})" aria-label="Kurangi ${escapeHtml(item.name)}">−</button>
          <input
            type="number"
            min="0"
            max="2000"
            value="${qty}"
            class="step-qty-input"
            aria-label="Jumlah ${escapeHtml(item.name)}"
            onchange="setCustomRentalQty('${item.id}', this.value)"
          />
          <button type="button" class="step-qty-btn" onclick="stepCustomRental('${item.id}', ${item.step})" aria-label="Tambah ${escapeHtml(item.name)}">+</button>
        </div>
      </div>
    `;
  }).join("");
}

window.stepCustomRental = (itemId, delta) => {
  const curr = Number(customRentalQty[itemId]) || 0;
  customRentalQty[itemId] = Math.max(0, curr + delta);
  renderCustomRentalBuilder();
  calculateCustom();
};

window.setCustomRentalQty = (itemId, val) => {
  customRentalQty[itemId] = Math.max(0, Math.round(Number(val) || 0));
  renderCustomRentalBuilder();
  calculateCustom();
};

function calculateCustom() {
  const eventLabel = el("calcEvent") ? el("calcEvent").value : "Corporate Event";
  const daysSelect = el("calcDays");
  const days = daysSelect ? Number(daysSelect.value) || 1 : 1;
  const dayMult = daysSelect ? Number(daysSelect.options[daysSelect.selectedIndex].dataset.mult) || 1 : 1;

  const areaSelect = el("calcArea");
  const areaCost = areaSelect ? Number(areaSelect.value) || 0 : 0;
  const areaLabel = areaSelect ? areaSelect.options[areaSelect.selectedIndex].dataset.label : "Dalam Kota";

  const chosenLines = [];
  const bomNeeds = {};
  let equipSubtotalPerDay = 0;

  CUSTOM_RENTAL_ITEMS.forEach((item) => {
    const qty = Number(customRentalQty[item.id]) || 0;
    if (qty > 0) {
      const sub = qty * item.price;
      equipSubtotalPerDay += sub;
      chosenLines.push({ ...item, qty, sub });
      bomNeeds[item.sku] = (bomNeeds[item.sku] || 0) + qty;
    }
  });

  const equipTotal = Math.round(equipSubtotalPerDay * dayMult);
  const total = equipTotal > 0 ? equipTotal + areaCost : 0;
  if (el("calcTotalText")) el("calcTotalText").textContent = formatRp(total);

  if (el("calcBreakdown")) {
    if (!chosenLines.length) {
      el("calcBreakdown").innerHTML = `
        <div style="opacity:0.85; font-size:0.86rem;">
          Belum ada unit dipilih. Klik tombol <strong>+</strong> pada daftar alat di samping atau gunakan salah satu <strong>Preset Cepat</strong> di atas.
        </div>
      `;
    } else {
      el("calcBreakdown").innerHTML = `
        ${chosenLines
          .map(
            (l) =>
              `<div class="calc-row"><span>${escapeHtml(l.name)} (${l.qty} ${escapeHtml(l.unit)})</span><strong>${formatRp(l.sub)}</strong></div>`
          )
          .join("")}
        ${
          days > 1
            ? `<div class="calc-row" style="color:#fde68a;"><span>Durasi ${days} Hari (×${dayMult})</span><strong>${formatRp(equipTotal)}</strong></div>`
            : ""
        }
        <div class="calc-row"><span>Logistik: ${escapeHtml(areaLabel.split("(")[0].trim())}</span><strong>${formatRp(areaCost)}</strong></div>
      `;
    }
  }

  return {
    hasItems: chosenLines.length > 0,
    name: `Custom Sewa Event — ${eventLabel} (${days} Hari)`,
    category: "Custom",
    price: total,
    bomNeeds,
    note: chosenLines.map((l) => `${l.name} ${l.qty} ${l.unit}`).join(", ") + (days > 1 ? ` [${days} Hari]` : "")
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
        <label for="eventTheme">Konsep Event / Setup Warna</label>
        <select id="eventTheme" class="input">
          <option value="Corporate Blue & Clean Stage">Corporate Blue &amp; Clean Stage</option>
          <option value="Black & Gold VIP Gala">Black &amp; Gold VIP Gala</option>
          <option value="Clean White Outdoor / Exhibition">Clean White Outdoor / Exhibition</option>
          <option value="Elegant Wedding & Floral">Elegant Wedding &amp; Floral</option>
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
        Data pesanan akan disimpan sebagai <strong>Menunggu Konfirmasi DP</strong> (belum masuk ke kas ERP) dan langsung diarahkan ke WhatsApp Admin untuk verifikasi DP secara manual.
      </div>

      <div class="field full" style="display:flex; justify-content:flex-end; gap:10px; flex-wrap:wrap; margin-top:4px;">
        <button type="button" class="btn btn-outline" onclick="closeAllOverlays()">Batal</button>
        <button type="submit" class="btn btn-amber">Kirim Pesanan (Konfirmasi Manual Admin) →</button>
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
    dpConfirmed: false,
    dpPaidAmount: 0,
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
    `• Pembayaran ke    : BCA / 0671295713 / NUR HAMIDAH`,
    ``,
    `*Info Verifikasi:* Pesanan baru berstatus _Menunggu Konfirmasi DP_ dan baru dikunci ke jadwal gudang & pembukuan setelah Admin memverifikasi bukti transfer Anda.`,
    `Mohon konfirmasi ketersediaan tanggal & kirimkan bukti transfer di chat ini. Terima kasih!`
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

      <div id="manualDpNoticePanel" style="margin-top:14px; background:#fffbeb; border:1px solid #fcd34d; border-radius:12px; padding:12px;">
        <strong style="font-size:0.88rem; color:#92400e;">⏳ Menunggu Konfirmasi DP Manual oleh Admin</strong>
        <div style="font-size:0.82rem; color:#78350f; margin-top:4px; line-height:1.45;">
          Pesanan ini baru tercatat di antrean CRM dan <strong>belum masuk ke Kas maupun Stok ERP</strong>. Silakan kirim bukti transfer DP ke WhatsApp Admin; Admin akan memverifikasi &amp; mengonfirmasi DP Anda secara manual melalui Portal Admin.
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
      <div class="tracker-locked-note">
        <strong>Riwayat Pesanan Terlindungi Privasi</strong>
        <span>Masukkan Nomor Invoice beserta Nomor WhatsApp pemesan di atas untuk menampilkan status verifikasi DP &amp; jadwal loading armada Anda.</span>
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
  renderCustomRentalBuilder();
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

  document.querySelectorAll("[data-quick-cat]").forEach((chip) => {
    chip.onclick = () => {
      const targetCat = chip.dataset.quickCat;
      activeCategory = targetCat;
      document.querySelectorAll(".pill-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.cat === targetCat);
      });
      renderCatalog();
      el("katalog")?.scrollIntoView({ behavior: "smooth" });
    };
  });

  document.querySelectorAll("[data-rental-preset]").forEach((btn) => {
    btn.onclick = () => {
      const key = btn.dataset.rentalPreset;
      customRentalQty = { ...(RENTAL_PRESETS[key] || {}) };
      renderCustomRentalBuilder();
      calculateCustom();
      showToast(key === "clear" ? "Pilihan sewa dikosongkan." : "Preset kebutuhan event diterapkan!");
    };
  });

  ["calcEvent", "calcDays", "calcArea"].forEach((id) => {
    if (el(id)) {
      el(id).oninput = calculateCustom;
      el(id).onchange = calculateCustom;
    }
  });

  el("addCustomToCartBtn").onclick = () => {
    const custom = calculateCustom();
    if (!custom.hasItems || custom.price <= 0) {
      showToast("Pilih minimal 1 perlengkapan event terlebih dahulu.");
      return;
    }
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
        btn.textContent = "Analisis Rekomendasi Paket";
      }
    };
  }

  /* Mobile navigation toggle & scroll-spy */
  const mobileBtn = el("mobileMenuBtn");
  const mainNav = el("mainNav");
  if (mobileBtn && mainNav) {
    mobileBtn.onclick = () => {
      const isOpen = mainNav.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    };
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  const navAnchors = document.querySelectorAll(".nav-links a[data-nav]");
  if (navAnchors.length && "IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navAnchors.forEach((a) => {
              a.classList.toggle("active", a.dataset.nav === id);
            });
          }
        });
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: 0 }
    );
    ["beranda", "about", "katalog", "simulasi", "proses", "riwayat", "kontak"].forEach((id) => {
      const sec = document.getElementById(id);
      if (sec) obs.observe(sec);
    });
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
