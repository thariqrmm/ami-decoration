const STORAGE_KEYS = {
  orders: "ami_decoration_orders_v1",
  erp: "ami_decoration_erp_v1",
  scm: "ami_decoration_scm_v1",
  authHash: "ami_decoration_admin_hash_v1",
  session: "ami_decoration_admin_session_v1"
};

const DEFAULT_USER = "masamba25";
const DEFAULT_PASS_HASH = "b3282a2f2a28757b3a18ab833de16a9c54518c0b0cf493e3f0a7cf09386f326a";
const SESSION_TTL_MS = 2 * 60 * 60 * 1000;

/* Mapping paket CRM ke kebutuhan persediaan ERP (Bill of Materials) */
const PACKAGE_BOM = {
  "pkg-corp-conference": [
    { sku: "AD-BDR-01", qty: 1 },
    { sku: "AD-PRJ-01", qty: 2 },
    { sku: "AD-TBL-01", qty: 15 },
    { sku: "AD-CHR-01", qty: 100 }
  ],
  "pkg-videotron-p29": [
    { sku: "AD-LED-01", qty: 8 }
  ],
  "pkg-proyektor-5000": [
    { sku: "AD-PRJ-01", qty: 1 }
  ],
  "pkg-tenda-roder": [
    { sku: "AD-TNT-02", qty: 6 },
    { sku: "AD-LGT-01", qty: 4 }
  ],
  "pkg-tenda-sarnafil": [
    { sku: "AD-TNT-01", qty: 3 },
    { sku: "AD-TBL-01", qty: 3 },
    { sku: "AD-CHR-01", qty: 6 }
  ],
  "pkg-kursi-ibm": [
    { sku: "AD-CHR-01", qty: 100 },
    { sku: "AD-TBL-01", qty: 20 }
  ],
  "pkg-gala-banquet": [
    { sku: "AD-TBL-02", qty: 10 },
    { sku: "AD-FRN-01", qty: 80 }
  ],
  "pkg-stage-concert": [
    { sku: "AD-BDR-02", qty: 1 },
    { sku: "AD-LGT-01", qty: 6 }
  ],
  "pkg-lamaran-royal": [
    { sku: "AD-BDR-01", qty: 1 },
    { sku: "AD-FLW-01", qty: 1 },
    { sku: "AD-FRN-01", qty: 2 },
    { sku: "AD-LGT-01", qty: 2 }
  ],
  "pkg-wedding-akad": [
    { sku: "AD-BDR-01", qty: 1 },
    { sku: "AD-FLW-01", qty: 2 },
    { sku: "AD-FRN-01", qty: 6 },
    { sku: "AD-LGT-01", qty: 2 }
  ],
  "pkg-birthday-fun": [
    { sku: "AD-BDR-01", qty: 1 },
    { sku: "AD-BLN-01", qty: 1 },
    { sku: "AD-LGT-01", qty: 1 }
  ],
  "pkg-aqiqah-serene": [
    { sku: "AD-BDR-01", qty: 1 },
    { sku: "AD-FLW-01", qty: 1 },
    { sku: "AD-LGT-01", qty: 2 }
  ],
  "pkg-wedding-grand": [
    { sku: "AD-BDR-02", qty: 1 },
    { sku: "AD-FLW-01", qty: 3 },
    { sku: "AD-FRN-01", qty: 8 },
    { sku: "AD-LGT-01", qty: 4 }
  ],
  "addon-photobooth": [
    { sku: "AD-BDR-01", qty: 1 },
    { sku: "AD-FLW-01", qty: 1 },
    { sku: "AD-LGT-01", qty: 1 }
  ],
  default: [
    { sku: "AD-BDR-01", qty: 1 },
    { sku: "AD-LGT-01", qty: 2 }
  ]
};

const DEFAULT_ERP = {
  inventory: [
    { id: "inv-led", sku: "AD-LED-01", name: "Panel LED Videotron Indoor P2.9 High-Res", category: "Visual & AV", qty: 24, inUse: 0, min: 8, unit: "m²", cost: 4800000 },
    { id: "inv-prj", sku: "AD-PRJ-01", name: "Proyektor 5.000 ANSI Lumens + Fastfold Screen", category: "Visual & AV", qty: 6, inUse: 0, min: 2, unit: "set", cost: 8500000 },
    { id: "inv-chr", sku: "AD-CHR-01", name: "Kursi Futura Original + Cover Ketat", category: "Furnitur", qty: 350, inUse: 0, min: 100, unit: "unit", cost: 285000 },
    { id: "inv-ibm", sku: "AD-TBL-01", name: "Meja IBM Seminar 180×45cm + Skirting", category: "Furnitur", qty: 50, inUse: 0, min: 15, unit: "unit", cost: 780000 },
    { id: "inv-rnd", sku: "AD-TBL-02", name: "Meja Bulat Banquet Ø160cm + Tablecloth", category: "Furnitur", qty: 20, inUse: 0, min: 6, unit: "unit", cost: 950000 },
    { id: "inv-srf", sku: "AD-TNT-01", name: "Tenda Sarnafil / Kerucut Aluminium 5×5m", category: "Tenda & Panggung", qty: 8, inUse: 0, min: 3, unit: "unit", cost: 6500000 },
    { id: "inv-rdr", sku: "AD-TNT-02", name: "Tenda Roder / Dekorasi VIP (Blok 25m²)", category: "Tenda & Panggung", qty: 8, inUse: 0, min: 2, unit: "blok", cost: 9200000 },
    { id: "inv-1", sku: "AD-BDR-01", name: "Panggung & Backdrop Modular 3–6m", category: "Backdrop", qty: 6, inUse: 0, min: 2, unit: "set", cost: 1850000 },
    { id: "inv-2", sku: "AD-BDR-02", name: "Stage Rigging & Pelaminan Grand 6–8m", category: "Backdrop", qty: 3, inUse: 0, min: 1, unit: "set", cost: 4500000 },
    { id: "inv-3", sku: "AD-FLW-01", name: "Set Dekorasi Floral & Taman Panggung", category: "Bunga", qty: 8, inUse: 0, min: 3, unit: "paket", cost: 420000 },
    { id: "inv-4", sku: "AD-FRN-01", name: "Kursi Tiffany VIP + Cushion", category: "Furnitur", qty: 120, inUse: 0, min: 30, unit: "unit", cost: 320000 },
    { id: "inv-5", sku: "AD-LGT-01", name: "Paket Stage Lighting Par LED & Moving Beam", category: "Lighting", qty: 12, inUse: 0, min: 4, unit: "unit", cost: 890000 },
    { id: "inv-6", sku: "AD-BLN-01", name: "Paket Gate & Consumable Event", category: "Consumable", qty: 2, inUse: 0, min: 4, unit: "pak", cost: 95000 }
  ],
  ledger: [
    { id: "tx-1", date: "2026-11-28", type: "income", category: "Pelunasan Acara", note: "Pelunasan Seminar & Sewa Videotron PT Nusantara", amount: 6800000 },
    { id: "tx-2", date: "2026-11-29", type: "expense", category: "Kru & Pemasangan", note: "Fee 5 kru teknis rigging, tenda & operator LED", amount: 950000 },
    { id: "tx-3", date: "2026-11-30", type: "expense", category: "Transportasi", note: "Armada truk engkel pengiriman meja IBM & kursi", amount: 350000 }
  ],
  syncLog: []
};

const DEFAULT_SCM = {
  suppliers: [
    { id: "sup-av", name: "Mitra Visual LED & Pro Audio", category: "Visual & AV (Videotron/Proyektor)", phone: "081122334455", leadDays: 1, city: "Jakarta" },
    { id: "sup-tnt", name: "Karya Tenda & Rigging Nusantara", category: "Tenda & Panggung", phone: "081299887711", leadDays: 2, city: "Bekasi" },
    { id: "sup-1", name: "Florist & Dekorasi Segar Nusantara", category: "Bunga Segar & Artificial", phone: "081288901122", leadDays: 1, city: "Bandung" },
    { id: "sup-3", name: "Sentral Perlengkapan Event & Consumable", category: "Consumable & Party Supplies", phone: "085711223344", leadDays: 2, city: "Tangerang" }
  ],
  purchaseOrders: [
    { id: "PO-2611-01", date: "2026-11-29", supplierId: "sup-3", supplierName: "Sentral Pesta & Balon", itemId: "inv-6", itemName: "Paket Balon Organik Pastel & Cobalt", qty: 5, unitCost: 95000, total: 475000, status: "Dipesan" }
  ],
  logistics: {}
};

let erpState = normalizeErp(loadJson(STORAGE_KEYS.erp, structuredClone(DEFAULT_ERP)));
let scmState = normalizeScm(loadJson(STORAGE_KEYS.scm, structuredClone(DEFAULT_SCM)));
let ordersState = loadJson(STORAGE_KEYS.orders, []);
let failedAttempts = 0;
let lockUntil = 0;

const el = (id) => document.getElementById(id);

function normalizeErp(raw) {
  const data = raw && typeof raw === "object" ? raw : structuredClone(DEFAULT_ERP);
  data.inventory = Array.isArray(data.inventory)
    ? data.inventory.map((i) => ({ ...i, inUse: Number(i.inUse) || 0 }))
    : structuredClone(DEFAULT_ERP.inventory);
  DEFAULT_ERP.inventory.forEach((defItem) => {
    if (!data.inventory.some((i) => i.sku === defItem.sku)) {
      data.inventory.unshift(structuredClone(defItem));
    }
  });
  data.ledger = Array.isArray(data.ledger) ? data.ledger : structuredClone(DEFAULT_ERP.ledger);
  data.syncLog = Array.isArray(data.syncLog) ? data.syncLog : [];
  return data;
}

function normalizeScm(raw) {
  const data = raw && typeof raw === "object" ? raw : structuredClone(DEFAULT_SCM);
  data.suppliers = Array.isArray(data.suppliers) ? data.suppliers : structuredClone(DEFAULT_SCM.suppliers);
  DEFAULT_SCM.suppliers.forEach((defSup) => {
    if (!data.suppliers.some((s) => s.id === defSup.id)) {
      data.suppliers.unshift(structuredClone(defSup));
    }
  });
  data.purchaseOrders = Array.isArray(data.purchaseOrders) ? data.purchaseOrders : [];
  data.logistics = data.logistics && typeof data.logistics === "object" ? data.logistics : {};
  return data;
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveAll() {
  localStorage.setItem(STORAGE_KEYS.erp, JSON.stringify(erpState));
  localStorage.setItem(STORAGE_KEYS.scm, JSON.stringify(scmState));
  localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(ordersState));
}

function formatRp(num) {
  return "Rp " + Math.round(Number(num) || 0).toLocaleString("id-ID");
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(msg) {
  const toast = el("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2800);
}

function recordSync(flow, message) {
  erpState.syncLog.unshift({
    id: "sync-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
    time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
    flow,
    message
  });
  if (erpState.syncLog.length > 30) {
    erpState.syncLog = erpState.syncLog.slice(0, 30);
  }
}

/* Auth & Security */
async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function getActiveHash() {
  const storedHash = localStorage.getItem(STORAGE_KEYS.authHash);
  if (storedHash === "1122") {
    localStorage.setItem(STORAGE_KEYS.authHash, DEFAULT_PASS_HASH);
    return DEFAULT_PASS_HASH;
  }
  return storedHash || DEFAULT_PASS_HASH;
}

function isAuthenticated() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEYS.session);
    if (!raw) return false;
    const sess = JSON.parse(raw);
    return sess && sess.user === DEFAULT_USER && Date.now() < sess.expiresAt;
  } catch {
    return false;
  }
}

function createSession() {
  const expiresAt = Date.now() + SESSION_TTL_MS;
  sessionStorage.setItem(STORAGE_KEYS.session, JSON.stringify({ user: DEFAULT_USER, expiresAt }));
}

function destroySession() {
  sessionStorage.removeItem(STORAGE_KEYS.session);
}

function updateAuthUI() {
  const authed = isAuthenticated();
  el("loginScreen").classList.toggle("hidden", authed);
  el("adminShell").classList.toggle("hidden", !authed);
  if (authed) {
    ordersState = loadJson(STORAGE_KEYS.orders, []);
    reconcileAllOrders(false);
    renderAll();
  }
}

async function handleLogin(e) {
  e.preventDefault();
  const errBox = el("loginError");
  errBox.classList.add("hidden");

  if (Date.now() < lockUntil) {
    const sec = Math.ceil((lockUntil - Date.now()) / 1000);
    errBox.textContent = `Terlalu banyak percobaan gagal. Coba lagi dalam ${sec} detik.`;
    errBox.classList.remove("hidden");
    return;
  }

  const user = el("loginUser").value.trim().toLowerCase();
  const pass = el("loginPass").value;
  const passHash = await sha256Hex(pass);

  if (user === DEFAULT_USER && passHash === getActiveHash()) {
    failedAttempts = 0;
    createSession();
    el("loginForm").reset();
    updateAuthUI();
    showToast("Selamat datang di Portal Admin Ami Decoration!");
  } else {
    failedAttempts += 1;
    if (failedAttempts >= 5) {
      lockUntil = Date.now() + 30000;
      failedAttempts = 0;
      errBox.textContent = "5 kali gagal login. Akses dikunci sementara selama 30 detik.";
    } else {
      errBox.textContent = `Username atau kata sandi salah (percobaan ${failedAttempts}/5).`;
    }
    errBox.classList.remove("hidden");
  }
}

/* =========================================================
   CROSS-MODULE INTEGRATION ENGINE (CRM <-> ERP <-> SCM)
   ========================================================= */
function getOrderBomNeeds(order) {
  const needs = {};
  const items = Array.isArray(order.items) ? order.items : [];
  items.forEach((line) => {
    const qtyMult = Math.max(1, Number(line.qty) || 1);
    if (line.bomNeeds && typeof line.bomNeeds === "object") {
      Object.entries(line.bomNeeds).forEach(([sku, q]) => {
        needs[sku] = (needs[sku] || 0) + (Number(q) || 0) * qtyMult;
      });
      return;
    }
    const key = line.pkgId || line.id || "default";
    const matchedKey = PACKAGE_BOM[key]
      ? key
      : Object.keys(PACKAGE_BOM).find((k) => key.startsWith(k)) || "default";
    PACKAGE_BOM[matchedKey].forEach((b) => {
      needs[b.sku] = (needs[b.sku] || 0) + b.qty * qtyMult;
    });
  });
  return needs;
}

function allocateOrderStock(order) {
  if (order.stockAllocated) return [];
  const needs = getOrderBomNeeds(order);
  const allocated = [];
  const shortages = [];

  Object.entries(needs).forEach(([sku, reqQty]) => {
    const item = erpState.inventory.find((i) => i.sku === sku);
    if (!item) return;
    const available = Number(item.qty) || 0;
    const take = Math.min(available, reqQty);
    if (available < reqQty) {
      shortages.push(`${item.name} (butuh ${reqQty}, tersedia ${available})`);
    }
    if (take > 0) {
      item.qty = available - take;
      const reusable = item.category !== "Consumable";
      if (reusable) {
        item.inUse = (Number(item.inUse) || 0) + take;
      }
      allocated.push({ id: item.id, sku: item.sku, name: item.name, qty: take, reusable });
    }
  });

  order.stockAllocated = true;
  order.stockReturned = false;
  order.allocatedItems = allocated;
  return shortages;
}

function returnOrderStock(order, includeConsumables = false) {
  if (!order.stockAllocated || order.stockReturned) return 0;
  let returnedCount = 0;
  (order.allocatedItems || []).forEach((alloc) => {
    if (!alloc.reusable && !includeConsumables) return;
    const item = erpState.inventory.find((i) => i.id === alloc.id || i.sku === alloc.sku);
    if (!item) return;
    item.qty = (Number(item.qty) || 0) + Number(alloc.qty);
    if (alloc.reusable) {
      item.inUse = Math.max(0, (Number(item.inUse) || 0) - Number(alloc.qty));
    }
    returnedCount += Number(alloc.qty);
  });
  order.stockReturned = true;
  if (includeConsumables) {
    order.stockAllocated = false;
    order.allocatedItems = [];
  }
  return returnedCount;
}

function upsertLedgerEntry(entry) {
  const idx = erpState.ledger.findIndex((t) => t.id === entry.id);
  if (idx >= 0) {
    erpState.ledger[idx] = { ...erpState.ledger[idx], ...entry };
  } else {
    erpState.ledger.unshift(entry);
  }
}

function removeOrderLedgerEntries(invoice) {
  erpState.ledger = erpState.ledger.filter(
    (t) => t.id !== `tx-crm-dp-${invoice}` && t.id !== `tx-crm-lunas-${invoice}`
  );
}

function syncOrderFinance(order) {
  const st = order.status || "Menunggu Konfirmasi DP";
  const today = new Date().toISOString().slice(0, 10);
  const dpAmount = Math.min(Number(order.total) || 0, Number(order.dueNow) || 0);
  const remAmount = Math.max(0, (Number(order.total) || 0) - dpAmount);

  if (st === "Menunggu Konfirmasi DP" || st === "Dibatalkan") {
    removeOrderLedgerEntries(order.invoice);
    return;
  }

  if (dpAmount > 0) {
    const dpAccount = order.dpAccount || order.payMethod || "Transfer";
    const dpDate = order.dpDate || today;
    const dpRef = order.dpRef || order.invoice;
    upsertLedgerEntry({
      id: `tx-crm-dp-${order.invoice}`,
      date: dpDate,
      type: "income",
      account: dpAccount,
      ref: dpRef,
      category: dpAmount >= order.total ? "Pelunasan Acara (CRM)" : "DP Acara (CRM)",
      note: `${order.invoice} — ${order.customerName} (${order.dpAccount || order.payMethod || "Konfirmasi Manual"})`,
      amount: dpAmount,
      sourceOrder: order.invoice
    });
  }

  if ((st === "Lunas" || st === "Selesai") && remAmount > 0) {
    upsertLedgerEntry({
      id: `tx-crm-lunas-${order.invoice}`,
      date: today,
      type: "income",
      account: order.dpAccount || "Transfer",
      ref: order.invoice,
      category: "Pelunasan Acara (CRM)",
      note: `Pelunasan ${order.invoice} — ${order.customerName}`,
      amount: remAmount,
      sourceOrder: order.invoice
    });
  } else {
    erpState.ledger = erpState.ledger.filter((t) => t.id !== `tx-crm-lunas-${order.invoice}`);
  }
}

function syncOrderAcrossModules(order, options = { notifySyncLog: true }) {
  const st = order.status || "Menunggu Konfirmasi DP";

  // 1. Pastikan logistik SCM terdaftar untuk setiap pesanan CRM
  if (!scmState.logistics[order.invoice]) {
    scmState.logistics[order.invoice] = "Persiapan Gudang";
    if (options.notifySyncLog) {
      recordSync("CRM ➔ SCM", `Jadwal logistik gudang dibuat untuk ${order.invoice} (${order.customerName}).`);
    }
  }

  // 2. Sinkronisasi ERP Keuangan
  syncOrderFinance(order);

  // 3. Sinkronisasi ERP Persediaan & SCM Logistik sesuai status
  if (st === "DP Terkonfirmasi" || st === "Terjadwal Pasang" || st === "Lunas") {
    const shortages = allocateOrderStock(order);
    if (st === "Terjadwal Pasang" && scmState.logistics[order.invoice] === "Persiapan Gudang") {
      scmState.logistics[order.invoice] = "Loading H-1";
    }
    if (options.notifySyncLog) {
      recordSync(
        "CRM ➔ ERP & SCM",
        `${order.invoice} (${st}): kas diperbarui & stok gudang dialokasikan.${shortages.length ? " Perlu restock: " + shortages.join(", ") : ""}`
      );
    }
  } else if (st === "Selesai") {
    allocateOrderStock(order);
    const ret = returnOrderStock(order, false);
    scmState.logistics[order.invoice] = "Sudah Return ke Gudang";
    if (options.notifySyncLog) {
      recordSync("CRM ➔ ERP & SCM", `${order.invoice} selesai: pelunasan dicatat & ${ret} properti reusable kembali ke gudang.`);
    }
  } else if (st === "Dibatalkan") {
    const rel = returnOrderStock(order, true);
    scmState.logistics[order.invoice] = "Dibatalkan";
    if (options.notifySyncLog) {
      recordSync("CRM ➔ ERP & SCM", `${order.invoice} dibatalkan: transaksi kas dihapus & ${rel} stok dilepas kembali.`);
    }
  }
}

function reconcileAllOrders(logNew = false) {
  let changed = false;
  ordersState.forEach((o) => {
    if (!o.status) {
      o.status = "Menunggu Konfirmasi DP";
      changed = true;
    }
    if (!scmState.logistics[o.invoice]) {
      scmState.logistics[o.invoice] = "Persiapan Gudang";
      if (logNew) {
        recordSync("CRM ➔ SCM", `Pesanan web baru ${o.invoice} (${o.customerName}) masuk ke antrean logistik gudang.`);
      }
      changed = true;
    }
    if ((o.status === "DP Terkonfirmasi" || o.status === "Terjadwal Pasang" || o.status === "Lunas") && !o.stockAllocated) {
      allocateOrderStock(o);
      if (logNew) {
        recordSync("Sandbox/CRM ➔ ERP", `Stok properti otomatis dialokasikan untuk pembayaran ${o.invoice} (${o.status}).`);
      }
      changed = true;
    }
    syncOrderFinance(o);
  });
  if (changed) saveAll();
}

/* Computed Metrics */
function getOrderPaidAmount(order) {
  const st = order.status || "Menunggu Konfirmasi DP";
  if (st === "Dibatalkan" || st === "Menunggu Konfirmasi DP") return 0;
  if (st === "Lunas" || st === "Selesai") return Number(order.total) || 0;
  return Math.min(Number(order.total) || 0, Number(order.dueNow) || 0);
}

function computeMetrics() {
  const activeOrders = ordersState.filter((o) => o.status !== "Dibatalkan");
  const orderRevenue = activeOrders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
  const orderCashIn = activeOrders.reduce((sum, o) => sum + getOrderPaidAmount(o), 0);
  const receivables = Math.max(0, orderRevenue - orderCashIn);

  const totalCashIn = erpState.ledger
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);
  const totalExpense = erpState.ledger
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);
  const netProfit = totalCashIn - totalExpense;

  const lowStockItems = erpState.inventory.filter((item) => Number(item.qty) <= Number(item.min));
  const activePOs = scmState.purchaseOrders.filter((po) => po.status !== "Diterima");

  return {
    orderRevenue,
    orderCashIn,
    totalCashIn,
    totalExpense,
    netProfit,
    receivables,
    lowStockItems,
    activePOs
  };
}

/* Tab Navigation */
const TAB_TITLES = {
  dashboard: "Dashboard Operasional AD",
  "erp-sales": "ERP — Penjualan & Keuangan",
  "erp-inventory": "ERP — Persediaan & Aset Gudang",
  "scm-suppliers": "SCM — Direktori Pemasok (Supplier)",
  "scm-procurement": "SCM — Pengadaan (PO) & Logistik Acara",
  "crm-orders": "CRM — Pelanggan, Pesanan & Layanan",
  "security-test": "Keamanan API Key, Proteksi PII & Uji Integrasi",
  saas: "Konfigurasi Multi-Tenant & White-Label SaaS",
  settings: "Pengaturan Keamanan & Cadangan Data"
};

function switchTab(tabId) {
  document.querySelectorAll(".tab-panel").forEach((p) => p.classList.add("hidden"));
  const target = el(`tab-${tabId}`);
  if (target) target.classList.remove("hidden");

  document.querySelectorAll(".side-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tabId);
  });
  el("pageHeading").textContent = TAB_TITLES[tabId] || "Admin Portal";
}

/* Rendering */
function renderDashboard() {
  const m = computeMetrics();
  el("dashboardKpis").innerHTML = `
    <div class="kpi-card">
      <small>Total Nilai Penjualan (CRM)</small>
      <strong>${formatRp(m.orderRevenue)}</strong>
      <div class="kpi-sub">${ordersState.length} pesanan tercatat</div>
    </div>
    <div class="kpi-card">
      <small>Kas Masuk (CRM + Buku Kas)</small>
      <strong>${formatRp(m.totalCashIn)}</strong>
      <div class="kpi-sub">Piutang berjalan: ${formatRp(m.receivables)}</div>
    </div>
    <div class="kpi-card">
      <small>Laba Bersih Operasional</small>
      <strong style="color:${m.netProfit >= 0 ? "var(--success)" : "var(--danger)"};">${formatRp(m.netProfit)}</strong>
      <div class="kpi-sub">Total pengeluaran: ${formatRp(m.totalExpense)}</div>
    </div>
    <div class="kpi-card">
      <small>Stok Kritis &amp; PO Aktif</small>
      <strong>${m.lowStockItems.length} Stok / ${m.activePOs.length} PO</strong>
      <div class="kpi-sub">Integrasi ERP ↔ SCM aktif</div>
    </div>
  `;

  const maxBar = Math.max(m.totalCashIn, m.totalExpense, m.receivables, 1);
  el("cashflowChart").innerHTML = `
    <div class="bar-row">
      <span>Kas Masuk</span>
      <div class="bar-track"><div class="bar-fill" style="width:${(m.totalCashIn / maxBar) * 100}%; background:#15803d;"></div></div>
      <strong>${formatRp(m.totalCashIn)}</strong>
    </div>
    <div class="bar-row">
      <span>Pengeluaran</span>
      <div class="bar-track"><div class="bar-fill" style="width:${(m.totalExpense / maxBar) * 100}%; background:#dc2626;"></div></div>
      <strong>${formatRp(m.totalExpense)}</strong>
    </div>
    <div class="bar-row">
      <span>Sisa Piutang</span>
      <div class="bar-track"><div class="bar-fill" style="width:${(m.receivables / maxBar) * 100}%; background:#1c5fad;"></div></div>
      <strong>${formatRp(m.receivables)}</strong>
    </div>
  `;

  const alertItems = [
    ...m.lowStockItems.map(
      (i) => `<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:8px 0; border-bottom:1px solid var(--border); flex-wrap:wrap;">
        <div>
          <strong>${escapeHtml(i.name)}</strong> (${escapeHtml(i.sku)})
          <div><span class="badge badge-bad">Sisa ${i.qty} ${escapeHtml(i.unit)} (Min ${i.min})</span></div>
        </div>
        <button type="button" class="btn btn-amber btn-sm" onclick="createAutoRestockPO('${escapeHtml(i.id)}')">+ Restock PO</button>
      </div>`
    ),
    ...m.activePOs.map(
      (po) => `<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:8px 0; border-bottom:1px solid var(--border);">
        <span>PO <strong>${escapeHtml(po.id)}</strong> — ${escapeHtml(po.itemName)} (${po.qty})</span>
        <span class="badge badge-warn">${escapeHtml(po.status)}</span>
      </div>`
    )
  ];

  el("alertsPanel").innerHTML = alertItems.length
    ? alertItems.join("")
    : `<p style="color:var(--muted); margin:0;">Semua stok gudang aman dan tidak ada PO tertunda.</p>`;

  renderOrdersTable("recentOrdersPreview", ordersState.slice(0, 5), true);

  el("syncLogPanel").innerHTML = erpState.syncLog.length
    ? erpState.syncLog
        .slice(0, 12)
        .map(
          (log) => `<div style="padding:8px 0; border-bottom:1px solid var(--border); font-size:0.84rem;">
            <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:2px;">
              <span class="badge badge-info">${escapeHtml(log.flow)}</span>
              <span style="color:var(--muted); font-size:0.76rem;">${escapeHtml(log.time)}</span>
            </div>
            <div>${escapeHtml(log.message)}</div>
          </div>`
        )
        .join("")
    : `<p style="color:var(--muted); margin:0;">Belum ada aktivitas sinkronisasi. Coba ubah status pesanan CRM, buat PO SCM, atau terima barang untuk melihat pembaruan otomatis antar modul.</p>`;
}

const FINANCE_CATEGORIES = {
  income: [
    "Setoran Modal / Investasi",
    "Pendapatan Lain (Non-Pesanan)",
    "Refund / Cashback Vendor",
    "Bunga / Bagi Hasil Kas",
    "Pelunasan Acara Manual"
  ],
  expense: [
    "Gaji & Fee Kru",
    "Sewa Gudang & Utilitas",
    "Transportasi & BBM",
    "Perawatan & Perbaikan Alat",
    "Pemasaran & Iklan",
    "Pembelian Bahan & Aset",
    "Operasional & Admin Lain"
  ]
};

function updateFinanceCategoryOptions(preferredValue = "") {
  const typeEl = el("finType");
  const catEl = el("finCategory");
  if (!typeEl || !catEl) return;
  const list = FINANCE_CATEGORIES[typeEl.value] || FINANCE_CATEGORIES.expense;
  const options = [...list];
  if (preferredValue && !options.includes(preferredValue)) {
    options.unshift(preferredValue);
  }
  catEl.innerHTML = options
    .map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`)
    .join("");
  if (preferredValue) catEl.value = preferredValue;
}

function getLedgerSource(tx) {
  if (tx.sourceOrder) return "crm";
  if (tx.id && String(tx.id).startsWith("tx-po-")) return "scm";
  return "manual";
}

function getLedgerSourceBadge(source) {
  if (source === "crm") return { label: "Pesanan CRM", cls: "badge-info" };
  if (source === "scm") return { label: "PO SCM", cls: "badge-warn" };
  return { label: "Non-Pesanan", cls: "badge-ok" };
}

function getFilteredLedgerWithBalance() {
  const chronological = erpState.ledger
    .map((tx, idx) => ({ ...tx, _idx: idx, _source: getLedgerSource(tx) }))
    .sort((a, b) => {
      const cmp = (a.date || "").localeCompare(b.date || "");
      return cmp !== 0 ? cmp : b._idx - a._idx;
    });

  let running = 0;
  chronological.forEach((tx) => {
    const amt = Number(tx.amount) || 0;
    running += tx.type === "income" ? amt : -amt;
    tx.runningBalance = running;
  });

  const srcFilter = el("ledgerSourceFilter")?.value || "all";
  const typeFilter = el("ledgerTypeFilter")?.value || "all";
  const q = (el("ledgerSearch")?.value || "").trim().toLowerCase();

  return chronological
    .reverse()
    .filter((tx) => {
      if (srcFilter !== "all" && tx._source !== srcFilter) return false;
      if (typeFilter !== "all" && tx.type !== typeFilter) return false;
      if (q) {
        const hay = `${tx.category || ""} ${tx.note || ""} ${tx.ref || ""} ${tx.account || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
}

function renderFinance() {
  const m = computeMetrics();
  const nonOrderIncome = erpState.ledger
    .filter((t) => t.type === "income" && getLedgerSource(t) === "manual")
    .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);
  const crmIncomeInLedger = erpState.ledger
    .filter((t) => t.type === "income" && getLedgerSource(t) === "crm")
    .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);

  el("financeKpis").innerHTML = `
    <div class="kpi-card">
      <small>Omzet Pesanan Aktif (CRM)</small>
      <strong>${formatRp(m.orderRevenue)}</strong>
      <div class="kpi-sub">Masuk dari CRM: ${formatRp(crmIncomeInLedger)}</div>
    </div>
    <div class="kpi-card">
      <small>Total Kas Masuk (ERP Ledger)</small>
      <strong style="color:var(--success);">${formatRp(m.totalCashIn)}</strong>
      <div class="kpi-sub">Non-Pesanan / Manual: ${formatRp(nonOrderIncome)}</div>
    </div>
    <div class="kpi-card">
      <small>Total Pengeluaran (Ops + PO)</small>
      <strong style="color:var(--danger);">${formatRp(m.totalExpense)}</strong>
      <div class="kpi-sub">Termasuk biaya PO &amp; operasional</div>
    </div>
    <div class="kpi-card">
      <small>Saldo Laba Bersih</small>
      <strong>${formatRp(m.netProfit)}</strong>
      <div class="kpi-sub">Saldo akhir buku kas ERP</div>
    </div>
  `;

  const rows = getFilteredLedgerWithBalance();
  el("ledgerTableWrap").innerHTML = rows.length
    ? `<table>
        <thead><tr><th>Tanggal</th><th>Sumber &amp; Akun</th><th>Kategori</th><th>Keterangan / Ref</th><th>Nominal</th><th>Saldo</th><th>Aksi</th></tr></thead>
        <tbody>
          ${rows
            .map((tx) => {
              const badge = getLedgerSourceBadge(tx._source);
              return `<tr>
                <td style="white-space:nowrap;">${escapeHtml(tx.date)}</td>
                <td>
                  <span class="badge ${badge.cls}">${escapeHtml(badge.label)}</span>
                  <div style="font-size:0.75rem;color:var(--muted);">${escapeHtml(tx.account || "Kas Umum")}</div>
                </td>
                <td><span class="badge ${tx.type === "income" ? "badge-ok" : "badge-bad"}">${escapeHtml(tx.category)}</span></td>
                <td>
                  ${escapeHtml(tx.note)}
                  ${tx.ref ? `<div style="font-size:0.75rem;color:var(--muted);">Ref: ${escapeHtml(tx.ref)}</div>` : ""}
                </td>
                <td style="font-weight:700; white-space:nowrap; color:${tx.type === "income" ? "var(--success)" : "var(--danger)"};">
                  ${tx.type === "income" ? "+" : "-"} ${formatRp(tx.amount)}
                </td>
                <td style="font-weight:700; white-space:nowrap;">${formatRp(tx.runningBalance)}</td>
                <td style="white-space:nowrap;">
                  ${
                    tx._source === "manual"
                      ? `<button type="button" class="btn btn-outline btn-sm" onclick="editLedgerTx('${escapeHtml(tx.id)}')">Edit</button>
                         <button type="button" class="btn btn-danger btn-sm" onclick="deleteLedgerTx('${escapeHtml(tx.id)}')">Hapus</button>`
                      : `<span class="badge badge-info">${tx._source === "crm" ? "Auto CRM" : "Auto SCM"}</span>`
                  }
                </td>
              </tr>`;
            })
            .join("")}
        </tbody>
      </table>`
    : `<p style="color:var(--muted);">Tidak ada transaksi buku kas yang cocok dengan filter.</p>`;
}

function renderInventory() {
  const q = (el("invSearch").value || "").trim().toLowerCase();
  const list = erpState.inventory.filter(
    (i) => !q || i.name.toLowerCase().includes(q) || i.sku.toLowerCase().includes(q) || i.category.toLowerCase().includes(q)
  );

  el("inventoryTableWrap").innerHTML = list.length
    ? `<table>
        <thead><tr><th>SKU</th><th>Barang</th><th>Tersedia</th><th>Dipakai Acara</th><th>Nilai</th><th>Aksi</th></tr></thead>
        <tbody>
          ${list
            .map((item) => {
              const low = Number(item.qty) <= Number(item.min);
              return `<tr>
                <td><strong>${escapeHtml(item.sku)}</strong><div style="font-size:0.75rem;color:var(--muted);">${escapeHtml(item.category)}</div></td>
                <td>${escapeHtml(item.name)}</td>
                <td><span class="badge ${low ? "badge-bad" : "badge-ok"}">${item.qty} ${escapeHtml(item.unit)}</span></td>
                <td><span class="badge badge-info">${item.inUse || 0} ${escapeHtml(item.unit)}</span></td>
                <td>${formatRp(item.cost)}</td>
                <td style="white-space:nowrap;">
                  <button type="button" class="btn btn-outline btn-sm" onclick="adjustStock('${escapeHtml(item.id)}', -1)">-</button>
                  <button type="button" class="btn btn-outline btn-sm" onclick="adjustStock('${escapeHtml(item.id)}', 1)">+</button>
                  ${low ? `<button type="button" class="btn btn-amber btn-sm" onclick="createAutoRestockPO('${escapeHtml(item.id)}')" title="Buat PO ke SCM">PO</button>` : ""}
                  <button type="button" class="btn btn-danger btn-sm" onclick="deleteInventory('${escapeHtml(item.id)}')">✕</button>
                </td>
              </tr>`;
            })
            .join("")}
        </tbody>
      </table>`
    : `<p style="color:var(--muted);">Item tidak ditemukan.</p>`;

  el("poItem").innerHTML = erpState.inventory
    .map((i) => `<option value="${escapeHtml(i.id)}" data-cost="${i.cost}">${escapeHtml(i.sku)} — ${escapeHtml(i.name)}</option>`)
    .join("");
}

function renderSuppliers() {
  el("suppliersTableWrap").innerHTML = scmState.suppliers.length
    ? `<table>
        <thead><tr><th>Vendor</th><th>Spesialisasi</th><th>Kontak</th><th>Lead</th><th>Kota</th><th></th></tr></thead>
        <tbody>
          ${scmState.suppliers
            .map(
              (s) => `<tr>
                <td><strong>${escapeHtml(s.name)}</strong></td>
                <td>${escapeHtml(s.category)}</td>
                <td>${escapeHtml(s.phone)}</td>
                <td>${s.leadDays} hr</td>
                <td>${escapeHtml(s.city)}</td>
                <td><button type="button" class="btn btn-danger btn-sm" onclick="deleteSupplier('${escapeHtml(s.id)}')">Hapus</button></td>
              </tr>`
            )
            .join("")}
        </tbody>
      </table>`
    : `<p style="color:var(--muted);">Belum ada pemasok terdaftar.</p>`;

  el("poSupplier").innerHTML = scmState.suppliers
    .map((s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.name)} (${escapeHtml(s.category)})</option>`)
    .join("");
}

function renderProcurementAndLogistics() {
  el("poTableWrap").innerHTML = scmState.purchaseOrders.length
    ? `<table>
        <thead><tr><th>No. PO</th><th>Vendor &amp; Item</th><th>Qty</th><th>Total</th><th>Status</th><th>Aksi</th></tr></thead>
        <tbody>
          ${scmState.purchaseOrders
            .map((po) => {
              const badge = po.status === "Diterima" ? "badge-ok" : "badge-warn";
              return `<tr>
                <td><strong>${escapeHtml(po.id)}</strong><div style="font-size:0.76rem;color:var(--muted);">${escapeHtml(po.date)}</div></td>
                <td>${escapeHtml(po.itemName)}<div style="font-size:0.78rem;color:var(--muted);">${escapeHtml(po.supplierName)}</div></td>
                <td>${po.qty}</td>
                <td>${formatRp(po.total)}</td>
                <td><span class="badge ${badge}">${escapeHtml(po.status)}</span></td>
                <td>
                  ${
                    po.status !== "Diterima"
                      ? `<button type="button" class="btn btn-primary btn-sm" onclick="receivePO('${escapeHtml(po.id)}')">Terima Barang</button>`
                      : `<span style="font-size:0.78rem; color:var(--success); font-weight:700;">Masuk Stok &amp; Kas</span>`
                  }
                </td>
              </tr>`;
            })
            .join("")}
        </tbody>
      </table>`
    : `<p style="color:var(--muted);">Belum ada Purchase Order.</p>`;

  el("logisticsTableWrap").innerHTML = ordersState.length
    ? `<table>
        <thead><tr><th>Invoice</th><th>Acara &amp; Pelanggan</th><th>Tanggal Acara</th><th>Stok ERP</th><th>Status Logistik Gudang</th></tr></thead>
        <tbody>
          ${ordersState
            .map((o) => {
              const logStatus = scmState.logistics[o.invoice] || "Persiapan Gudang";
              const stockInfo = o.stockReturned
                ? `<span class="badge badge-ok">Sudah Return</span>`
                : o.stockAllocated
                ? `<span class="badge badge-warn">Dialokasikan</span>`
                : `<span class="badge badge-info">Belum Dialokasi</span>`;
              return `<tr>
                <td><strong>${escapeHtml(o.invoice)}</strong></td>
                <td>${escapeHtml(o.customerName)} — ${escapeHtml(o.eventAddress)}</td>
                <td>${escapeHtml(o.eventDate)}</td>
                <td>${stockInfo}</td>
                <td>
                  <select class="input" style="max-width:220px;" onchange="updateLogistics('${escapeHtml(o.invoice)}', this.value)">
                    ${["Persiapan Gudang", "Loading H-1", "Terpasang di Lokasi", "Sudah Return ke Gudang", "Dibatalkan"]
                      .map((opt) => `<option value="${opt}" ${logStatus === opt ? "selected" : ""}>${opt}</option>`)
                      .join("")}
                  </select>
                </td>
              </tr>`;
            })
            .join("")}
        </tbody>
      </table>`
    : `<p style="color:var(--muted);">Belum ada jadwal acara dari pelanggan untuk diproses logistik.</p>`;
}

function renderCrmDirectory() {
  const customerMap = {};
  ordersState.forEach((o) => {
    const key = (o.customerPhone || o.customerName || "unknown").trim();
    if (!customerMap[key]) {
      customerMap[key] = {
        name: o.customerName,
        phone: o.customerPhone,
        ordersCount: 0,
        totalSpent: 0,
        lastEvent: o.eventDate,
        lastStatus: o.status || "Menunggu Konfirmasi DP"
      };
    }
    customerMap[key].ordersCount += 1;
    if (o.status !== "Dibatalkan") {
      customerMap[key].totalSpent += Number(o.total) || 0;
    }
  });

  const customers = Object.values(customerMap);
  const repeatCount = customers.filter((c) => c.ordersCount > 1).length;
  const activeCount = ordersState.filter((o) => o.status !== "Selesai" && o.status !== "Dibatalkan").length;
  const doneCount = ordersState.filter((o) => o.status === "Selesai").length;

  el("crmKpis").innerHTML = `
    <div class="kpi-card"><small>Total Pelanggan Unik</small><strong>${customers.length}</strong></div>
    <div class="kpi-card"><small>Pelanggan Repeat Order</small><strong>${repeatCount}</strong></div>
    <div class="kpi-card"><small>Pesanan Berjalan</small><strong>${activeCount}</strong></div>
    <div class="kpi-card"><small>Layanan Selesai</small><strong style="color:var(--success);">${doneCount}</strong></div>
  `;

  el("crmCustomersTableWrap").innerHTML = customers.length
    ? `<table>
        <thead><tr><th>Pelanggan</th><th>WhatsApp</th><th>Jml Acara</th><th>Total Nilai</th><th>Terakhir</th></tr></thead>
        <tbody>
          ${customers
            .map(
              (c) => `<tr>
                <td><strong>${escapeHtml(c.name)}</strong></td>
                <td>${escapeHtml(formatDisplayPhone(c.phone))}</td>
                <td>${c.ordersCount}x</td>
                <td>${formatRp(c.totalSpent)}</td>
                <td>${escapeHtml(c.lastEvent)}</td>
              </tr>`
            )
            .join("")}
        </tbody>
      </table>`
    : `<p style="color:var(--muted); margin:0;">Belum ada data pelanggan tercatat.</p>`;
}

function renderOrdersTable(containerId, list, compact = false) {
  const wrap = el(containerId);
  if (!list.length) {
    wrap.innerHTML = `<p style="color:var(--muted); margin:0;">Belum ada pesanan masuk dari halaman pelanggan. Coba lakukan checkout di <a href="index.html">halaman publik</a> atau catat pesanan baru di tab CRM.</p>`;
    return;
  }

  wrap.innerHTML = `<table>
    <thead>
      <tr>
        <th>Invoice</th>
        <th>Pelanggan &amp; WA</th>
        <th>Acara &amp; Tema</th>
        <th>Total / Bayar</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      ${list
        .map((o) => {
          const st = o.status || "Menunggu Konfirmasi DP";
          const cls = st === "Selesai" || st === "Lunas" ? "badge-ok" : st === "Dibatalkan" ? "badge-bad" : "badge-warn";
          return `<tr>
            <td><strong>${escapeHtml(o.invoice)}</strong><div style="font-size:0.75rem;color:var(--muted);">${escapeHtml(o.createdAt || "")}</div></td>
            <td>${escapeHtml(o.customerName)}<div style="font-size:0.78rem;color:var(--muted);">${escapeHtml(formatDisplayPhone(o.customerPhone))}</div></td>
            <td>${escapeHtml(o.eventDate)} • ${escapeHtml(o.eventTheme)}<div style="font-size:0.78rem;color:var(--muted);">${escapeHtml(formatDisplayAddress(o.eventAddress))}</div></td>
            <td><strong>${formatRp(o.total)}</strong><div style="font-size:0.78rem;color:var(--muted);">${
              st === "Menunggu Konfirmasi DP"
                ? `Est. DP: ${formatRp(o.dueNow)} • Belum Masuk ERP`
                : `Masuk: ${formatRp(getOrderPaidAmount(o))}`
            }</div></td>
            <td>
              ${
                compact
                  ? `<span class="badge ${cls}">${escapeHtml(st)}</span>`
                  : `${
                      st === "Menunggu Konfirmasi DP"
                        ? `<button type="button" class="btn btn-primary btn-sm" style="margin-bottom:6px; width:100%;" onclick="openDpConfirmModal('${escapeHtml(o.invoice)}')">✓ Konfirmasi DP</button>`
                        : ""
                    }<select class="input" style="min-width:170px;" onchange="updateOrderStatus('${escapeHtml(o.invoice)}', this.value)">
                      ${["Menunggu Konfirmasi DP", "DP Terkonfirmasi", "Terjadwal Pasang", "Lunas", "Selesai", "Dibatalkan"]
                        .map((opt) => `<option value="${opt}" ${st === opt ? "selected" : ""}>${opt}</option>`)
                        .join("")}
                    </select>`
              }
            </td>
          </tr>`;
        })
        .join("")}
    </tbody>
  </table>`;
}

function formatDisplayPhone(phone) {
  if (window.AmiPlatform && AmiPlatform.isPiiMaskedDefault()) {
    return AmiPlatform.maskPhone(phone);
  }
  return phone || "-";
}

function formatDisplayAddress(addr) {
  if (window.AmiPlatform && AmiPlatform.isPiiMaskedDefault()) {
    return AmiPlatform.maskAddress(addr);
  }
  return addr || "-";
}

function renderSecurityAndTests() {
  if (!window.AmiPlatform || !el("piiStatusLabel")) return;
  const masked = AmiPlatform.isPiiMaskedDefault();
  el("piiStatusLabel").textContent = `Mode Samarkan PII: ${masked ? "AKTIF (Aman)" : "NONAKTIF (Terbuka Sementara)"}`;

  const meta = AmiPlatform.getVaultMetadata();
  const unlocked = Boolean(AmiPlatform.getUnlockedApiKey());
  if (el("vaultStatusBadge")) {
    el("vaultStatusBadge").textContent = unlocked
      ? "Vault Terbuka (Session)"
      : meta
      ? "Vault Terkunci (AES-256-GCM)"
      : "0 Hardcoded Key";
  }
  if (el("vaultMetaBox")) {
    el("vaultMetaBox").innerHTML = meta
      ? `Algoritma: <strong>${escapeHtml(meta.alg)}</strong> • Cipher: <code>${escapeHtml(meta.cipherPreview)}</code>`
      : `Belum ada API Key tersimpan di Vault lokal browser.`;
  }

  if (window.AmiTestSuite && el("mitraTrialTableWrap")) {
    el("mitraTrialTableWrap").innerHTML = `<table>
      <thead><tr><th>Iterasi</th><th>Temuan / Masalah Mitra</th><th>Solusi &amp; Perbaikan Sistem</th><th>Status</th></tr></thead>
      <tbody>
        ${AmiTestSuite.MITRA_TRIAL_LOG.map(
          (row) => `<tr>
            <td><strong>${escapeHtml(row.iterasi)}</strong></td>
            <td>${escapeHtml(row.temuan)}</td>
            <td>${escapeHtml(row.perbaikan)}</td>
            <td><span class="badge badge-ok">${escapeHtml(row.status)}</span></td>
          </tr>`
        ).join("")}
      </tbody>
    </table>`;
  }

  renderIntegrationResultsTable();
}

function renderIntegrationResultsTable() {
  if (!window.AmiTestSuite || !el("integrationTestTableWrap")) return;
  const list = AmiTestSuite.getLastResults();
  if (!list.length) {
    el("testSummaryBanner").innerHTML = "";
    el("integrationTestTableWrap").innerHTML = `<p style="color:var(--muted); margin:0;">Klik tombol <strong>"▶ Jalankan 8 Uji Integrasi"</strong> untuk mengeksekusi pengujian otomatis ERP–SCM–CRM &amp; Keamanan lalu mengisi tabel hasil uji di bawah ini.</p>`;
    return;
  }
  const passedCount = list.filter((r) => r.passed).length;
  el("testSummaryBanner").innerHTML = `
    <div style="padding:10px 14px; border-radius:10px; background:${passedCount === list.length ? "var(--success-bg)" : "var(--warn-bg)"}; color:${passedCount === list.length ? "var(--success)" : "var(--warn)"}; font-weight:700; font-size:0.88rem;">
      Hasil Pengujian Otomatis: ${passedCount} / ${list.length} Skenario LULUS (${escapeHtml(list[0]?.timestamp || "")})
    </div>
  `;
  el("integrationTestTableWrap").innerHTML = `<table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Modul</th>
        <th>Skenario &amp; Input Uji</th>
        <th>Hasil Diharapkan</th>
        <th>Hasil Aktual</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      ${list
        .map(
          (r) => `<tr>
            <td><strong>${escapeHtml(r.id)}</strong></td>
            <td><span class="badge badge-info">${escapeHtml(r.modules)}</span></td>
            <td>${escapeHtml(r.scenario)}</td>
            <td>${escapeHtml(r.expected)}</td>
            <td>${escapeHtml(r.actual)}</td>
            <td><span class="badge ${r.passed ? "badge-ok" : "badge-bad"}">${escapeHtml(r.status)}</span></td>
          </tr>`
        )
        .join("")}
    </tbody>
  </table>`;
}

function renderSaasPanel() {
  if (!window.AmiPlatform || !el("saasConfigForm")) return;
  const cfg = AmiPlatform.getTenantConfig();
  el("saasBrandName").value = cfg.brandName || "";
  el("saasShortCode").value = cfg.shortCode || "AD";
  el("saasTagline").value = cfg.tagline || "";
  el("saasWhatsapp").value = cfg.whatsapp || "";
  el("saasPlan").value = cfg.plan || "Pro Business SaaS";
  el("saasPromoCode").value = cfg.promoCode || "AMIBARU10";
  el("saasPromoPct").value = cfg.promoDiscountPct || 10;
  el("saasDpPct").value = cfg.dpPercent || 30;
  el("saasMaxDaily").value = cfg.maxDailyEvents || 3;
  if (el("saasPlanBadge")) el("saasPlanBadge").textContent = cfg.plan || "Pro Business SaaS";
}

function renderAll() {
  renderDashboard();
  renderFinance();
  renderInventory();
  renderSuppliers();
  renderProcurementAndLogistics();
  renderCrmDirectory();
  renderOrdersTable("crmOrdersTableWrap", ordersState, false);
  renderSecurityAndTests();
  renderSaasPanel();
}

/* Mutations */
window.editLedgerTx = (id) => {
  const tx = erpState.ledger.find((t) => t.id === id);
  if (!tx || getLedgerSource(tx) !== "manual") return;
  el("finEditId").value = tx.id;
  el("finType").value = tx.type === "income" ? "income" : "expense";
  updateFinanceCategoryOptions(tx.category);
  if (el("finAccount")) el("finAccount").value = tx.account || "Kas Tunai";
  if (el("finRef")) el("finRef").value = tx.ref || "";
  el("finAmount").value = Number(tx.amount) || 0;
  el("finDate").value = tx.date || new Date().toISOString().slice(0, 10);
  el("finNote").value = tx.note || "";
  if (el("finSubmitBtn")) el("finSubmitBtn").textContent = "Simpan Perubahan";
  if (el("finCancelEditBtn")) el("finCancelEditBtn").classList.remove("hidden");
  el("financeForm")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
};

window.deleteLedgerTx = (id) => {
  erpState.ledger = erpState.ledger.filter((t) => t.id !== id);
  if (el("finEditId") && el("finEditId").value === id) {
    el("finEditId").value = "";
    el("financeForm")?.reset();
    el("finDate").value = new Date().toISOString().slice(0, 10);
    updateFinanceCategoryOptions();
    if (el("finSubmitBtn")) el("finSubmitBtn").textContent = "+ Simpan ke Buku Kas";
    if (el("finCancelEditBtn")) el("finCancelEditBtn").classList.add("hidden");
  }
  recordSync("ERP Kas", "Transaksi buku kas non-pesanan dihapus.");
  saveAll();
  renderAll();
  showToast("Transaksi dihapus dari buku kas.");
};

window.adjustStock = (id, delta) => {
  const item = erpState.inventory.find((i) => i.id === id);
  if (!item) return;
  item.qty = Math.max(0, Number(item.qty) + delta);
  saveAll();
  renderAll();
};

window.deleteInventory = (id) => {
  erpState.inventory = erpState.inventory.filter((i) => i.id !== id);
  saveAll();
  renderAll();
  showToast("Item dihapus dari persediaan.");
};

window.deleteSupplier = (id) => {
  scmState.suppliers = scmState.suppliers.filter((s) => s.id !== id);
  saveAll();
  renderAll();
  showToast("Pemasok dihapus.");
};

window.createAutoRestockPO = (itemId) => {
  const item = erpState.inventory.find((i) => i.id === itemId);
  if (!item || !scmState.suppliers.length) {
    showToast("Tambahkan pemasok SCM terlebih dahulu.");
    return;
  }

  const catLower = (item.category || "").toLowerCase();
  const supplier =
    scmState.suppliers.find((s) => s.category.toLowerCase().includes(catLower)) ||
    scmState.suppliers[0];

  const qty = Math.max(Number(item.min) * 2, 5);
  const unitCost = Number(item.cost) || 100000;
  const po = {
    id: "PO-" + new Date().toISOString().slice(2, 7).replace("-", "") + "-" + Math.floor(10 + Math.random() * 89),
    date: new Date().toISOString().slice(0, 10),
    supplierId: supplier.id,
    supplierName: supplier.name,
    itemId: item.id,
    itemName: item.name,
    qty,
    unitCost,
    total: qty * unitCost,
    status: "Dipesan"
  };

  scmState.purchaseOrders.unshift(po);
  recordSync("ERP ➔ SCM", `Auto-PO ${po.id} diterbitkan untuk restock ${item.name} (${qty} ${item.unit}) ke ${supplier.name}.`);
  saveAll();
  renderAll();
  showToast(`PO Restock ${po.id} otomatis dibuat di SCM!`);
};

window.receivePO = (poId) => {
  const po = scmState.purchaseOrders.find((p) => p.id === poId);
  if (!po || po.status === "Diterima") return;

  po.status = "Diterima";
  const item = erpState.inventory.find((i) => i.id === po.itemId);
  if (item) {
    item.qty = Number(item.qty) + Number(po.qty);
  }
  erpState.ledger.unshift({
    id: "tx-po-" + Date.now(),
    date: new Date().toISOString().slice(0, 10),
    type: "expense",
    category: "Pembelian Bahan",
    note: `Pengadaan ${po.id} (${po.itemName} x${po.qty}) ke ${po.supplierName}`,
    amount: po.total
  });

  recordSync("SCM ➔ ERP", `PO ${po.id} diterima: stok ${po.itemName} +${po.qty}, kas pengeluaran ${formatRp(po.total)}.`);
  saveAll();
  renderAll();
  showToast(`PO ${po.id} diterima! Stok gudang & kas pengeluaran ERP otomatis diperbarui.`);
};

window.updateLogistics = (invoice, val) => {
  scmState.logistics[invoice] = val;
  const ord = ordersState.find((o) => o.invoice === invoice);

  if (ord) {
    if ((val === "Loading H-1" || val === "Terpasang di Lokasi") && ord.status !== "Dibatalkan") {
      if (ord.status === "Menunggu Konfirmasi DP" || ord.status === "DP Terkonfirmasi") {
        ord.status = "Terjadwal Pasang";
      }
      allocateOrderStock(ord);
      syncOrderFinance(ord);
      recordSync("SCM ➔ ERP & CRM", `Logistik ${invoice} (${val}): stok ERP dialokasikan & status CRM diperbarui ke "${ord.status}".`);
    } else if (val === "Sudah Return ke Gudang" && ord.status !== "Dibatalkan") {
      const ret = returnOrderStock(ord, false);
      ord.status = "Selesai";
      syncOrderFinance(ord);
      recordSync("SCM ➔ ERP & CRM", `Return gudang ${invoice}: ${ret} aset dikembalikan ke stok ERP & status CRM menjadi "Selesai".`);
    } else if (val === "Dibatalkan") {
      ord.status = "Dibatalkan";
      returnOrderStock(ord, true);
      syncOrderFinance(ord);
      recordSync("SCM ➔ ERP & CRM", `Logistik ${invoice} dibatalkan: stok dilepas & status CRM menjadi "Dibatalkan".`);
    }
  }

  saveAll();
  renderAll();
  showToast(`Logistik ${invoice} (${val}) disinkronkan ke ERP & CRM.`);
};

window.openDpConfirmModal = (invoice) => {
  const ord = ordersState.find((o) => o.invoice === invoice);
  if (!ord) return;
  const panel = el("dpConfirmPanel");
  if (!panel) return;
  el("dpConfirmInvoice").value = ord.invoice;
  el("dpConfirmInvBadge").textContent = ord.invoice;
  el("dpConfirmCustomerInfo").textContent = `${ord.customerName} • Total ${formatRp(ord.total)} (Est. DP: ${formatRp(ord.dueNow)})`;
  el("dpConfirmAmount").value = ord.dueNow || Math.round((Number(ord.total) || 0) * 0.3);
  el("dpConfirmAccount").value = "Bank BCA";
  el("dpConfirmDate").value = new Date().toISOString().slice(0, 10);
  el("dpConfirmRef").value = "";
  panel.classList.remove("hidden");
  panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  el("dpConfirmAmount").focus();
};

window.updateOrderStatus = (invoice, newStatus) => {
  const ord = ordersState.find((o) => o.invoice === invoice);
  if (!ord) return;
  if ((ord.status || "Menunggu Konfirmasi DP") === "Menunggu Konfirmasi DP" && newStatus === "DP Terkonfirmasi") {
    renderAll();
    window.openDpConfirmModal(invoice);
    showToast("Silakan isi nominal & akun penerima DP pada form Konfirmasi DP.");
    return;
  }
  ord.status = newStatus;
  syncOrderAcrossModules(ord, { notifySyncLog: true });
  saveAll();
  renderAll();
  showToast(`Status ${invoice} -> "${newStatus}" tersinkron ke ERP & SCM.`);
};

function exportBackup() {
  const payload = {
    exportedAt: new Date().toISOString(),
    orders: ordersState,
    erp: erpState,
    scm: scmState
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `ami-decoration-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("Backup JSON berhasil diunduh.");
}

/* Init */
document.addEventListener("DOMContentLoaded", () => {
  el("finDate").value = new Date().toISOString().slice(0, 10);
  updateFinanceCategoryOptions();

  el("finType").onchange = () => updateFinanceCategoryOptions();

  if (el("finCancelEditBtn")) {
    el("finCancelEditBtn").onclick = () => {
      el("finEditId").value = "";
      el("financeForm").reset();
      el("finDate").value = new Date().toISOString().slice(0, 10);
      updateFinanceCategoryOptions();
      el("finSubmitBtn").textContent = "+ Simpan ke Buku Kas";
      el("finCancelEditBtn").classList.add("hidden");
    };
  }

  ["ledgerSourceFilter", "ledgerTypeFilter"].forEach((id) => {
    if (el(id)) el(id).onchange = renderFinance;
  });
  if (el("ledgerSearch")) el("ledgerSearch").oninput = renderFinance;

  if (el("exportLedgerCsvBtn")) {
    el("exportLedgerCsvBtn").onclick = () => {
      const rows = getFilteredLedgerWithBalance();
      const header = ["Tanggal", "Sumber", "Akun", "Jenis", "Kategori", "No Ref", "Keterangan", "Nominal", "Saldo Berjalan"];
      const csvRows = rows.map((tx) =>
        [
          tx.date || "",
          getLedgerSourceBadge(tx._source).label,
          tx.account || "Kas Umum",
          tx.type === "income" ? "Pemasukan" : "Pengeluaran",
          tx.category || "",
          tx.ref || "",
          tx.note || "",
          tx.type === "income" ? Number(tx.amount) || 0 : -(Number(tx.amount) || 0),
          tx.runningBalance || 0
        ]
          .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
          .join(",")
      );
      const blob = new Blob([[header.join(","), ...csvRows].join("\n")], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `buku-kas-ami-decoration-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("CSV Buku Kas berhasil diunduh!");
    };
  }

  if (el("crmEventDate")) {
    el("crmEventDate").value = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  }

  el("togglePassBtn").onclick = () => {
    const inp = el("loginPass");
    const isPwd = inp.type === "password";
    inp.type = isPwd ? "text" : "password";
    el("togglePassBtn").textContent = isPwd ? "Tutup" : "Lihat";
  };

  el("loginForm").onsubmit = handleLogin;
  el("logoutBtn").onclick = () => {
    destroySession();
    updateAuthUI();
    showToast("Anda telah keluar dari Portal Admin.");
  };

  document.querySelectorAll(".side-btn").forEach((btn) => {
    btn.onclick = () => switchTab(btn.dataset.tab);
  });
  document.querySelectorAll("[data-goto]").forEach((btn) => {
    btn.onclick = () => switchTab(btn.dataset.goto);
  });

  el("syncOrdersBtn").onclick = () => {
    ordersState = loadJson(STORAGE_KEYS.orders, []);
    reconcileAllOrders(true);
    renderAll();
    showToast(`Data disinkronkan (${ordersState.length} pesanan aktif di CRM, ERP & SCM).`);
  };

  el("financeForm").onsubmit = (e) => {
    e.preventDefault();
    const editId = el("finEditId")?.value || "";
    const txData = {
      date: el("finDate").value,
      type: el("finType").value,
      category: el("finCategory").value,
      account: el("finAccount") ? el("finAccount").value : "Kas Tunai",
      ref: el("finRef") ? el("finRef").value.trim() : "",
      note: el("finNote").value.trim(),
      amount: Number(el("finAmount").value),
      source: "manual"
    };

    if (editId) {
      const idx = erpState.ledger.findIndex((t) => t.id === editId);
      if (idx >= 0) {
        erpState.ledger[idx] = { ...erpState.ledger[idx], ...txData };
        recordSync("ERP Kas", `Transaksi non-pesanan diperbarui: ${txData.type === "income" ? "+" : "-"}${formatRp(txData.amount)} (${txData.category}).`);
        showToast("Perubahan transaksi buku kas disimpan.");
      }
    } else {
      erpState.ledger.unshift({ id: "tx-man-" + Date.now(), ...txData });
      recordSync("ERP Kas", `Transaksi non-pesanan ${txData.type === "income" ? "pemasukan" : "pengeluaran"} ${formatRp(txData.amount)} dicatat (${txData.category}).`);
      showToast("Transaksi non-pesanan disimpan ke buku kas ERP.");
    }

    saveAll();
    if (el("finEditId")) el("finEditId").value = "";
    e.target.reset();
    el("finDate").value = new Date().toISOString().slice(0, 10);
    updateFinanceCategoryOptions();
    if (el("finSubmitBtn")) el("finSubmitBtn").textContent = "+ Simpan ke Buku Kas";
    if (el("finCancelEditBtn")) el("finCancelEditBtn").classList.add("hidden");
    renderAll();
  };

  el("inventoryForm").onsubmit = (e) => {
    e.preventDefault();
    const newItem = {
      id: "inv-" + Date.now(),
      sku: el("invSku").value.trim().toUpperCase(),
      category: el("invCategory").value,
      name: el("invName").value.trim(),
      qty: Number(el("invQty").value),
      inUse: 0,
      min: Number(el("invMin").value),
      unit: el("invUnit").value.trim(),
      cost: Number(el("invCost").value)
    };
    erpState.inventory.unshift(newItem);
    recordSync("ERP Gudang", `Item persediaan baru ${newItem.sku} — ${newItem.name} (${newItem.qty} ${newItem.unit}) ditambahkan.`);
    saveAll();
    e.target.reset();
    renderAll();
    showToast("Item baru ditambahkan ke persediaan ERP.");
  };

  el("invSearch").oninput = renderInventory;

  el("supplierForm").onsubmit = (e) => {
    e.preventDefault();
    const sup = {
      id: "sup-" + Date.now(),
      name: el("supName").value.trim(),
      category: el("supCat").value,
      phone: el("supPhone").value.trim(),
      leadDays: Number(el("supLead").value),
      city: el("supCity").value.trim()
    };
    scmState.suppliers.unshift(sup);
    recordSync("SCM Vendor", `Pemasok baru "${sup.name}" (${sup.category}) terdaftar.`);
    saveAll();
    e.target.reset();
    renderAll();
    showToast("Pemasok baru ditambahkan ke direktori SCM.");
  };

  el("poItem").onchange = () => {
    const opt = el("poItem").options[el("poItem").selectedIndex];
    if (opt && opt.dataset.cost) el("poUnitCost").value = opt.dataset.cost;
  };

  el("poForm").onsubmit = (e) => {
    e.preventDefault();
    const supId = el("poSupplier").value;
    const itemId = el("poItem").value;
    const sup = scmState.suppliers.find((s) => s.id === supId);
    const item = erpState.inventory.find((i) => i.id === itemId);
    if (!sup || !item) return;

    const qty = Number(el("poQty").value);
    const unitCost = Number(el("poUnitCost").value);
    const po = {
      id: "PO-" + new Date().toISOString().slice(2, 7).replace("-", "") + "-" + Math.floor(10 + Math.random() * 89),
      date: new Date().toISOString().slice(0, 10),
      supplierId: sup.id,
      supplierName: sup.name,
      itemId: item.id,
      itemName: item.name,
      qty,
      unitCost,
      total: qty * unitCost,
      status: "Dipesan"
    };
    scmState.purchaseOrders.unshift(po);
    recordSync("SCM ➔ ERP", `PO ${po.id} diterbitkan ke ${sup.name} untuk ${item.name} (${qty} ${item.unit}).`);
    saveAll();
    renderAll();
    showToast(`Purchase Order ${po.id} diterbitkan.`);
  };

  el("adminOrderForm").onsubmit = (e) => {
    e.preventDefault();
    const pkgOpt = el("crmPkg").options[el("crmPkg").selectedIndex];
    const pkgId = pkgOpt.value;
    const pkgPrice = Number(pkgOpt.dataset.price);
    const pkgName = pkgOpt.dataset.name;
    const status = el("crmStatus").value;
    const dueNow = status === "Lunas" ? pkgPrice : Math.round(pkgPrice * 0.3);
    const isConfirmed = status !== "Menunggu Konfirmasi DP";

    const newOrder = {
      invoice: "AD-" + new Date().toISOString().slice(2, 10).replace(/-/g, "") + "-" + Math.floor(1000 + Math.random() * 9000),
      createdAt: new Date().toLocaleString("id-ID"),
      customerName: el("crmCustName").value.trim(),
      customerPhone: el("crmCustPhone").value.trim(),
      eventDate: el("crmEventDate").value,
      eventTheme: el("crmTheme").value,
      eventAddress: el("crmAddress").value.trim(),
      payScheme: status === "Lunas" ? "Lunas 100%" : "DP 30%",
      payMethod: isConfirmed ? "Input Admin" : "Menunggu Konfirmasi",
      notes: "Dicatat langsung melalui Portal Admin",
      items: [{ id: pkgId, pkgId, name: pkgName, price: pkgPrice, qty: 1 }],
      subtotal: pkgPrice,
      discount: 0,
      total: pkgPrice,
      dueNow,
      dpConfirmed: isConfirmed,
      dpPaidAmount: isConfirmed ? dueNow : 0,
      status
    };

    ordersState.unshift(newOrder);
    syncOrderAcrossModules(newOrder, { notifySyncLog: true });
    saveAll();
    e.target.reset();
    el("crmEventDate").value = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
    renderAll();
    showToast(`Pesanan ${newOrder.invoice} disimpan & disinkronkan ke ERP + SCM!`);
  };

  if (el("dpConfirmForm")) {
    el("dpConfirmForm").onsubmit = (e) => {
      e.preventDefault();
      const invoice = el("dpConfirmInvoice").value;
      const ord = ordersState.find((o) => o.invoice === invoice);
      if (!ord) return;
      const dpAmount = Number(el("dpConfirmAmount").value);
      if (!Number.isFinite(dpAmount) || dpAmount <= 0) {
        showToast("Nominal DP harus lebih dari Rp 0.");
        return;
      }
      const account = el("dpConfirmAccount").value;
      const date = el("dpConfirmDate").value || new Date().toISOString().slice(0, 10);
      const ref = el("dpConfirmRef").value.trim();

      ord.dueNow = dpAmount;
      ord.dpPaidAmount = dpAmount;
      ord.dpConfirmed = true;
      ord.dpAccount = account;
      ord.dpDate = date;
      ord.dpRef = ref || ord.invoice;
      ord.payMethod = account;
      ord.status = dpAmount >= Number(ord.total) ? "Lunas" : "DP Terkonfirmasi";

      syncOrderAcrossModules(ord, { notifySyncLog: true });
      saveAll();
      el("dpConfirmPanel").classList.add("hidden");
      e.target.reset();
      renderAll();
      showToast(`DP ${ord.invoice} (${formatRp(dpAmount)} via ${account}) dikonfirmasi & masuk ke ERP!`);
    };
  }

  if (el("dpConfirmCancelBtn")) {
    el("dpConfirmCancelBtn").onclick = () => {
      el("dpConfirmPanel").classList.add("hidden");
      renderAll();
    };
  }

  el("passwordChangeForm").onsubmit = async (e) => {
    e.preventDefault();
    const oldHash = await sha256Hex(el("oldPass").value);
    if (oldHash !== getActiveHash()) {
      showToast("Kata sandi saat ini tidak cocok.");
      return;
    }
    const newHash = await sha256Hex(el("newPass").value);
    localStorage.setItem(STORAGE_KEYS.authHash, newHash);
    e.target.reset();
    showToast("Kata sandi admin berhasil diperbarui.");
  };

  el("exportBackupBtn").onclick = exportBackup;
  el("exportBackupBtn2").onclick = exportBackup;

  el("importBackupInput").onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (data.erp) erpState = normalizeErp(data.erp);
      if (data.scm) scmState = normalizeScm(data.scm);
      if (data.orders) ordersState = data.orders;
      reconcileAllOrders(false);
      saveAll();
      renderAll();
      showToast("Backup JSON berhasil diimpor.");
    } catch {
      showToast("File JSON tidak valid.");
    }
    e.target.value = "";
  };

  el("resetDemoBtn").onclick = () => {
    erpState = structuredClone(DEFAULT_ERP);
    scmState = structuredClone(DEFAULT_SCM);
    reconcileAllOrders(false);
    saveAll();
    renderAll();
    showToast("Data demo ERP & SCM dikembalikan ke awal.");
  };

  /* Wiring Keamanan, Vault API Key, Uji Integrasi & Multi-Tenant SaaS */
  if (el("togglePiiMaskBtn") && window.AmiPlatform) {
    el("togglePiiMaskBtn").onclick = () => {
      const next = !AmiPlatform.isPiiMaskedDefault();
      AmiPlatform.setPiiMaskedDefault(next);
      recordSync("Audit Privasi", `Mode penyamaran PII pelanggan diubah menjadi ${next ? "AKTIF" : "TERBUKA"} oleh Admin.`);
      saveAll();
      renderAll();
      showToast(`Mode Samarkan PII: ${next ? "AKTIF" : "TERBUKA"}`);
    };
  }

  if (el("apiVaultForm") && window.AmiPlatform) {
    el("apiVaultForm").onsubmit = async (e) => {
      e.preventDefault();
      const apiKey = el("vaultApiKey").value.trim();
      const pass = el("vaultPassphrase").value;
      try {
        if (apiKey) {
          await AmiPlatform.saveEncryptedApiKey(apiKey, pass);
          recordSync("Keamanan API", "API Key dienkripsi (AES-256-GCM) ke Vault & diaktifkan untuk sesi ini.");
          showToast("API Key berhasil dienkripsi & disimpan ke Vault!");
        } else {
          await AmiPlatform.unlockApiKey(pass);
          recordSync("Keamanan API", "Vault API Key berhasil dibuka ke sessionStorage.");
          showToast("Vault API Key terbuka untuk sesi aktif ini!");
        }
        saveAll();
        e.target.reset();
        renderSecurityAndTests();
      } catch (err) {
        showToast("Gagal memproses Vault: " + (err.message || "Passphrase salah"));
      }
    };
  }

  if (el("clearVaultBtn") && window.AmiPlatform) {
    el("clearVaultBtn").onclick = () => {
      AmiPlatform.clearApiVault();
      recordSync("Keamanan API", "Vault API Key dibersihkan dari browser.");
      saveAll();
      renderSecurityAndTests();
      showToast("Vault API Key dihapus.");
    };
  }

  if (el("runTestsBtn") && window.AmiTestSuite) {
    el("runTestsBtn").onclick = async () => {
      const res = await AmiTestSuite.runAllIntegrationTests();
      const passed = res.filter((r) => r.passed).length;
      recordSync("QA Uji Integrasi", `Menjalankan ${res.length} skenario uji integrasi otomatis: ${passed}/${res.length} LULUS.`);
      saveAll();
      renderAll();
      showToast(`Uji Integrasi selesai: ${passed}/${res.length} LULUS!`);
    };
  }

  if (el("downloadTestsCsvBtn") && window.AmiTestSuite) {
    el("downloadTestsCsvBtn").onclick = async () => {
      if (!AmiTestSuite.getLastResults().length) {
        await AmiTestSuite.runAllIntegrationTests();
        renderIntegrationResultsTable();
      }
      const csv = AmiTestSuite.exportTestsToCsv();
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `tabel-uji-integrasi-ami-decoration.csv`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Tabel Uji Integrasi (CSV) berhasil diunduh!");
    };
  }

  if (el("copyTestsBtn") && window.AmiTestSuite) {
    el("copyTestsBtn").onclick = async () => {
      if (!AmiTestSuite.getLastResults().length) {
        await AmiTestSuite.runAllIntegrationTests();
        renderIntegrationResultsTable();
      }
      const rows = AmiTestSuite.getLastResults().map((r) =>
        [r.id, r.modules, r.scenario, r.expected, r.actual, r.status].join("\t")
      );
      const tsv = ["ID\tModul\tSkenario\tHasil Diharapkan\tHasil Aktual\tStatus", ...rows].join("\n");
      try {
        await navigator.clipboard.writeText(tsv);
        showToast("Tabel uji disalin! Tinggal Paste (Ctrl+V) ke Google Sheets / Excel.");
      } catch {
        showToast("Gagal menyalin otomatis, gunakan tombol Unduh CSV.");
      }
    };
  }

  if (el("saasConfigForm") && window.AmiPlatform) {
    el("saasConfigForm").onsubmit = (e) => {
      e.preventDefault();
      const saved = AmiPlatform.saveTenantConfig({
        brandName: el("saasBrandName").value,
        shortCode: el("saasShortCode").value,
        tagline: el("saasTagline").value,
        whatsapp: el("saasWhatsapp").value,
        plan: el("saasPlan").value,
        promoCode: el("saasPromoCode").value,
        promoDiscountPct: Number(el("saasPromoPct").value),
        dpPercent: Number(el("saasDpPct").value),
        maxDailyEvents: Number(el("saasMaxDaily").value)
      });
      recordSync("SaaS Config", `Profil tenant diperbarui ke "${saved.brandName}" (${saved.plan}).`);
      saveAll();
      renderAll();
      showToast(`Konfigurasi SaaS "${saved.brandName}" diterapkan!`);
    };

    document.querySelectorAll("[data-preset-tenant]").forEach((btn) => {
      btn.onclick = () => {
        const key = btn.dataset.presetTenant;
        const preset = AmiPlatform.PRESET_TENANTS[key];
        if (!preset) return;
        AmiPlatform.saveTenantConfig(preset);
        recordSync("SaaS Multi-Tenant", `Tenant aktif dialihkan ke preset "${preset.brandName}".`);
        saveAll();
        renderAll();
        showToast(`Tenant "${preset.brandName}" diaktifkan!`);
      };
    });
  }

  /* Sinkronisasi real-time lintas tab browser (index.html <-> admin.html) */
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEYS.orders && isAuthenticated()) {
      ordersState = loadJson(STORAGE_KEYS.orders, []);
      reconcileAllOrders(true);
      renderAll();
      showToast("Pesanan baru dari halaman pelanggan otomatis masuk ke CRM, ERP & SCM!");
    }
  });

  updateAuthUI();
});
