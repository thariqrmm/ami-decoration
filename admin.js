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

const DEFAULT_ERP = {
  inventory: [
    { id: "inv-1", sku: "AD-BDR-01", name: "Backdrop Arch Modular 3m (Biru/Putih)", category: "Backdrop", qty: 4, min: 2, unit: "set", cost: 1850000 },
    { id: "inv-2", sku: "AD-BDR-02", name: "Backdrop Pelaminan 6m + Panggung", category: "Backdrop", qty: 2, min: 1, unit: "set", cost: 4500000 },
    { id: "inv-3", sku: "AD-FLW-01", name: "Set Bunga Artificial Premium (Putih/Gold)", category: "Bunga", qty: 8, min: 3, unit: "paket", cost: 420000 },
    { id: "inv-4", sku: "AD-FRN-01", name: "Kursi Tiffany Gold + Bantalan", category: "Furnitur", qty: 18, min: 10, unit: "unit", cost: 260000 },
    { id: "inv-5", sku: "AD-LGT-01", name: "Lampu Sorot Warm White LED 50W", category: "Lighting", qty: 10, min: 4, unit: "unit", cost: 190000 },
    { id: "inv-6", sku: "AD-BLN-01", name: "Paket Balon Organik Pastel & Cobalt", category: "Consumable", qty: 2, min: 4, unit: "pak", cost: 95000 }
  ],
  ledger: [
    { id: "tx-1", date: "2026-11-28", type: "income", category: "Pelunasan Acara", note: "Pelunasan Lamaran Bpk. Hendra", amount: 1450000 },
    { id: "tx-2", date: "2026-11-29", type: "expense", category: "Kru & Pemasangan", note: "Fee 3 kru pemasangan & bongkar", amount: 450000 },
    { id: "tx-3", date: "2026-11-30", type: "expense", category: "Transportasi", note: "Sewa pickup & BBM pengiriman", amount: 180000 }
  ]
};

const DEFAULT_SCM = {
  suppliers: [
    { id: "sup-1", name: "Florist Segar Nusantara", category: "Bunga Segar & Artificial", phone: "081288901122", leadDays: 1, city: "Bandung" },
    { id: "sup-2", name: "Kreasi Acrylic & Print AD", category: "Percetakan Acrylic & Banner", phone: "081344556677", leadDays: 2, city: "Jakarta" },
    { id: "sup-3", name: "Sentral Pesta & Balon", category: "Balon & Party Supplies", phone: "085711223344", leadDays: 2, city: "Tangerang" }
  ],
  purchaseOrders: [
    { id: "PO-2611-01", date: "2026-11-29", supplierId: "sup-3", supplierName: "Sentral Pesta & Balon", itemId: "inv-6", itemName: "Paket Balon Organik Pastel & Cobalt", qty: 5, unitCost: 95000, total: 475000, status: "Dipesan" }
  ],
  logistics: {}
};

let erpState = loadJson(STORAGE_KEYS.erp, structuredClone(DEFAULT_ERP));
let scmState = loadJson(STORAGE_KEYS.scm, structuredClone(DEFAULT_SCM));
let ordersState = loadJson(STORAGE_KEYS.orders, []);
let failedAttempts = 0;
let lockUntil = 0;

const el = (id) => document.getElementById(id);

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
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2600);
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

  // Migrasi otomatis dari versi lama yang menyimpan password default
  // sebagai teks biasa ("1122"), bukan SHA-256.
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

/* Computed Metrics */
function computeMetrics() {
  const orderRevenue = ordersState.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
  const orderCashIn = ordersState.reduce((sum, o) => {
    if (o.status === "Lunas" || o.status === "Selesai") return sum + (Number(o.total) || 0);
    return sum + (Number(o.dueNow) || 0);
  }, 0);

  const manualIncome = erpState.ledger
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);
  const totalExpense = erpState.ledger
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);

  const totalCashIn = orderCashIn + manualIncome;
  const netProfit = totalCashIn - totalExpense;
  const receivables = Math.max(0, orderRevenue - orderCashIn);

  const lowStockItems = erpState.inventory.filter((item) => Number(item.qty) <= Number(item.min));
  const activePOs = scmState.purchaseOrders.filter((po) => po.status !== "Diterima");

  return {
    orderRevenue,
    orderCashIn,
    manualIncome,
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
  "crm-orders": "CRM — Sinkronisasi Pelanggan & Pesanan",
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
      <div class="kpi-sub">${ordersState.length} pesanan masuk dari web</div>
    </div>
    <div class="kpi-card">
      <small>Kas Masuk &amp; DP Diterima</small>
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
      <div class="kpi-sub">Item di bawah batas minimum</div>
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
      (i) => `<div style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid var(--border);">
        <span><strong>${escapeHtml(i.name)}</strong> (${escapeHtml(i.sku)})</span>
        <span class="badge badge-bad">Sisa ${i.qty} ${escapeHtml(i.unit)} (Min ${i.min})</span>
      </div>`
    ),
    ...m.activePOs.map(
      (po) => `<div style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid var(--border);">
        <span>PO <strong>${escapeHtml(po.id)}</strong> — ${escapeHtml(po.itemName)} (${po.qty})</span>
        <span class="badge badge-warn">${escapeHtml(po.status)}</span>
      </div>`
    )
  ];

  el("alertsPanel").innerHTML = alertItems.length
    ? alertItems.join("")
    : `<p style="color:var(--muted); margin:0;">Semua stok gudang aman dan tidak ada PO tertunda.</p>`;

  renderOrdersTable("recentOrdersPreview", ordersState.slice(0, 5), true);
}

function renderFinance() {
  const m = computeMetrics();
  el("financeKpis").innerHTML = `
    <div class="kpi-card">
      <small>Omzet Booking Pelanggan</small>
      <strong>${formatRp(m.orderRevenue)}</strong>
    </div>
    <div class="kpi-card">
      <small>Total Pemasukan Kas</small>
      <strong style="color:var(--success);">${formatRp(m.totalCashIn)}</strong>
    </div>
    <div class="kpi-card">
      <small>Total Pengeluaran (Ops + PO)</small>
      <strong style="color:var(--danger);">${formatRp(m.totalExpense)}</strong>
    </div>
    <div class="kpi-card">
      <small>Saldo Laba Bersih</small>
      <strong>${formatRp(m.netProfit)}</strong>
    </div>
  `;

  const rows = [...erpState.ledger].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  el("ledgerTableWrap").innerHTML = rows.length
    ? `<table>
        <thead><tr><th>Tanggal</th><th>Kategori</th><th>Keterangan</th><th>Nominal</th><th></th></tr></thead>
        <tbody>
          ${rows
            .map(
              (tx) => `<tr>
                <td>${escapeHtml(tx.date)}</td>
                <td><span class="badge ${tx.type === "income" ? "badge-ok" : "badge-bad"}">${escapeHtml(tx.category)}</span></td>
                <td>${escapeHtml(tx.note)}</td>
                <td style="font-weight:700; color:${tx.type === "income" ? "var(--success)" : "var(--danger)"};">
                  ${tx.type === "income" ? "+" : "-"} ${formatRp(tx.amount)}
                </td>
                <td><button type="button" class="btn btn-danger btn-sm" onclick="deleteLedgerTx('${escapeHtml(tx.id)}')">Hapus</button></td>
              </tr>`
            )
            .join("")}
        </tbody>
      </table>`
    : `<p style="color:var(--muted);">Belum ada transaksi buku kas.</p>`;
}

function renderInventory() {
  const q = (el("invSearch").value || "").trim().toLowerCase();
  const list = erpState.inventory.filter(
    (i) => !q || i.name.toLowerCase().includes(q) || i.sku.toLowerCase().includes(q) || i.category.toLowerCase().includes(q)
  );

  el("inventoryTableWrap").innerHTML = list.length
    ? `<table>
        <thead><tr><th>SKU</th><th>Barang</th><th>Kategori</th><th>Stok</th><th>Nilai</th><th>Aksi</th></tr></thead>
        <tbody>
          ${list
            .map((item) => {
              const low = Number(item.qty) <= Number(item.min);
              return `<tr>
                <td><strong>${escapeHtml(item.sku)}</strong></td>
                <td>${escapeHtml(item.name)}</td>
                <td>${escapeHtml(item.category)}</td>
                <td>
                  <span class="badge ${low ? "badge-bad" : "badge-ok"}">${item.qty} ${escapeHtml(item.unit)}</span>
                </td>
                <td>${formatRp(item.cost)}</td>
                <td style="white-space:nowrap;">
                  <button type="button" class="btn btn-outline btn-sm" onclick="adjustStock('${escapeHtml(item.id)}', -1)">-</button>
                  <button type="button" class="btn btn-outline btn-sm" onclick="adjustStock('${escapeHtml(item.id)}', 1)">+</button>
                  <button type="button" class="btn btn-danger btn-sm" onclick="deleteInventory('${escapeHtml(item.id)}')">✕</button>
                </td>
              </tr>`;
            })
            .join("")}
        </tbody>
      </table>`
    : `<p style="color:var(--muted);">Item tidak ditemukan.</p>`;

  // Sync PO item dropdown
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
        <thead><tr><th>Invoice</th><th>Acara &amp; Pelanggan</th><th>Tanggal Acara</th><th>Status Logistik Gudang</th></tr></thead>
        <tbody>
          ${ordersState
            .map((o) => {
              const logStatus = scmState.logistics[o.invoice] || "Persiapan Gudang";
              return `<tr>
                <td><strong>${escapeHtml(o.invoice)}</strong></td>
                <td>${escapeHtml(o.customerName)} — ${escapeHtml(o.eventAddress)}</td>
                <td>${escapeHtml(o.eventDate)}</td>
                <td>
                  <select class="input" style="max-width:220px;" onchange="updateLogistics('${escapeHtml(o.invoice)}', this.value)">
                    ${["Persiapan Gudang", "Loading H-1", "Terpasang di Lokasi", "Sudah Return ke Gudang"]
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

function renderOrdersTable(containerId, list, compact = false) {
  const wrap = el(containerId);
  if (!list.length) {
    wrap.innerHTML = `<p style="color:var(--muted); margin:0;">Belum ada pesanan masuk dari halaman pelanggan. Coba lakukan checkout di <a href="index.html">halaman publik</a> lalu klik Sinkron Pesanan Web.</p>`;
    return;
  }

  wrap.innerHTML = `<table>
    <thead>
      <tr>
        <th>Invoice</th>
        <th>Pelanggan &amp; WA</th>
        <th>Acara &amp; Tema</th>
        <th>Total / Bayar Awal</th>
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
            <td>${escapeHtml(o.customerName)}<div style="font-size:0.78rem;color:var(--muted);">${escapeHtml(o.customerPhone)}</div></td>
            <td>${escapeHtml(o.eventDate)} • ${escapeHtml(o.eventTheme)}<div style="font-size:0.78rem;color:var(--muted);">${escapeHtml(o.eventAddress)}</div></td>
            <td><strong>${formatRp(o.total)}</strong><div style="font-size:0.78rem;color:var(--muted);">${escapeHtml(o.payScheme)}: ${formatRp(o.dueNow)}</div></td>
            <td>
              ${
                compact
                  ? `<span class="badge ${cls}">${escapeHtml(st)}</span>`
                  : `<select class="input" style="min-width:170px;" onchange="updateOrderStatus('${escapeHtml(o.invoice)}', this.value)">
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

function renderAll() {
  renderDashboard();
  renderFinance();
  renderInventory();
  renderSuppliers();
  renderProcurementAndLogistics();
  renderOrdersTable("crmOrdersTableWrap", ordersState, false);
}

/* Mutations */
window.deleteLedgerTx = (id) => {
  erpState.ledger = erpState.ledger.filter((t) => t.id !== id);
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

  saveAll();
  renderAll();
  showToast(`PO ${po.id} diterima! Stok gudang & kas pengeluaran ERP otomatis diperbarui.`);
};

window.updateLogistics = (invoice, val) => {
  scmState.logistics[invoice] = val;
  saveAll();
  showToast(`Logistik ${invoice}: ${val}`);
};

window.updateOrderStatus = (invoice, newStatus) => {
  const ord = ordersState.find((o) => o.invoice === invoice);
  if (!ord) return;
  ord.status = newStatus;
  saveAll();
  renderAll();
  showToast(`Status pesanan ${invoice} diubah ke "${newStatus}".`);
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
    renderAll();
    showToast(`Data disinkronkan (${ordersState.length} pesanan ditemukan).`);
  };

  el("financeForm").onsubmit = (e) => {
    e.preventDefault();
    erpState.ledger.unshift({
      id: "tx-" + Date.now(),
      date: el("finDate").value,
      type: el("finType").value,
      category: el("finCategory").value,
      note: el("finNote").value.trim(),
      amount: Number(el("finAmount").value)
    });
    saveAll();
    e.target.reset();
    el("finDate").value = new Date().toISOString().slice(0, 10);
    renderAll();
    showToast("Transaksi disimpan ke buku kas ERP.");
  };

  el("inventoryForm").onsubmit = (e) => {
    e.preventDefault();
    erpState.inventory.unshift({
      id: "inv-" + Date.now(),
      sku: el("invSku").value.trim().toUpperCase(),
      category: el("invCategory").value,
      name: el("invName").value.trim(),
      qty: Number(el("invQty").value),
      min: Number(el("invMin").value),
      unit: el("invUnit").value.trim(),
      cost: Number(el("invCost").value)
    });
    saveAll();
    e.target.reset();
    renderAll();
    showToast("Item baru ditambahkan ke persediaan ERP.");
  };

  el("invSearch").oninput = renderInventory;

  el("supplierForm").onsubmit = (e) => {
    e.preventDefault();
    scmState.suppliers.unshift({
      id: "sup-" + Date.now(),
      name: el("supName").value.trim(),
      category: el("supCat").value,
      phone: el("supPhone").value.trim(),
      leadDays: Number(el("supLead").value),
      city: el("supCity").value.trim()
    });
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
    saveAll();
    renderAll();
    showToast(`Purchase Order ${po.id} diterbitkan.`);
  };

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
      if (data.erp) erpState = data.erp;
      if (data.scm) scmState = data.scm;
      if (data.orders) ordersState = data.orders;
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
    saveAll();
    renderAll();
    showToast("Data demo ERP & SCM dikembalikan ke awal.");
  };

  updateAuthUI();
});
