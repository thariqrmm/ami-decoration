# Arsitektur Sistem ERP, SCM, dan CRM — Ami Decoration (AD)

Dokumen ini merangkum perancangan tiga modul inti bisnis jasa dekorasi **Ami Decoration (AD)** beserta alur transaksi dua arah yang saling memperbarui secara otomatis.

## 1. Alur Transaksi Terintegrasi (CRM ↔ ERP ↔ SCM)
1. **Checkout Web / Input Pesanan Admin (`CRM`) ➔ `SCM` & `ERP`:**
   - Pesanan masuk otomatis terdaftar di antrean **SCM Logistik Gudang** (`Persiapan Gudang`).
   - Saat status menjadi **`DP Terkonfirmasi`** atau **`Terjadwal Pasang`**:
     - **ERP Keuangan** otomatis mencatat transaksi pemasukan DP pada buku kas (`tx-crm-dp-<invoice>`).
     - **ERP Persediaan** otomatis mengalokasikan stok rangka backdrop, bunga, kursi Tiffany, lampu sorot, dan balon sesuai *Bill of Materials* (`PACKAGE_BOM`), serta memindahkan properti pakai-ulang ke status **`Dipakai Acara`**.
     - Jika ada stok turun di bawah batas minimum, tombol **`+ Restock PO`** langsung menerbitkan Purchase Order ke **SCM**.
   - Saat status menjadi **`Lunas`** atau **`Selesai`**:
     - **ERP Keuangan** otomatis mencatat sisa pelunasan (`tx-crm-lunas-<invoice>`).
     - Saat **`Selesai`**, properti pakai-ulang otomatis dikembalikan ke stok tersedia gudang, sedangkan barang habis pakai (balon) tetap berkurang.
   - Saat **`Dibatalkan`**:
     - Transaksi kas CRM pada buku kas dibatalkan dan alokasi stok dilepaskan kembali ke gudang.

2. **Logistik Acara (`SCM`) ➔ `ERP` & `CRM`:**
   - Mengubah status logistik menjadi **`Loading H-1`** atau **`Terpasang di Lokasi`** otomatis mengalokasikan stok **ERP** dan memperbarui status pesanan **CRM** menjadi **`Terjadwal Pasang`**.
   - Mengubah status logistik menjadi **`Sudah Return ke Gudang`** otomatis mengembalikan aset pakai-ulang ke **ERP Persediaan**, melunasi tagihan di **ERP Keuangan**, dan mengubah status **CRM** menjadi **`Selesai`**.

3. **Pengadaan / Purchase Order (`SCM`) ➔ `ERP`:**
   - Menekan **`Terima Barang`** pada Purchase Order di **SCM** otomatis menambah stok item di **ERP Persediaan** dan mencatat biaya pembelian di **ERP Keuangan**.

4. **Sinkronisasi Lintas Tab Real-Time:**
   - `index.html` (`app.js`) dan `admin.html` (`admin.js`) mendengarkan event `storage` pada `localStorage` sehingga pemesanan di tab pelanggan maupun pembaruan status di tab admin langsung saling terlihat.

## 2. Pemisahan Akses & Keamanan Login
- **Halaman Pelanggan (`index.html`):** Terbuka untuk publik (katalog, simulasi biaya, keranjang, checkout, riwayat booking).
- **Portal Admin (`admin.html`):** Terpisah untuk pengelola dengan login hash `SHA-256` (Web Crypto API), penguncian sementara setelah 5x gagal login, dan sesi `sessionStorage`.
