# Arsitektur Sistem ERP, SCM, dan CRM — Ami Decoration (AD)

Dokumen ini merangkum perancangan tiga modul inti bisnis jasa dekorasi **Ami Decoration (AD)** beserta integrasi antar-modulnya.

## 1. Modul CRM (Customer Relationship Management) — Halaman Publik & Kontrol Admin
Berfokus pada pengalaman calon klien hingga riwayat layanan acara:
- **Katalog & Kustomisasi Paket:** Pemilihan paket (*Lamaran, Akad & Wedding, Ulang Tahun, Aqiqah, Add-on*) dan kalkulator ukuran backdrop/bunga custom.
- **Manajemen Pesanan & Checkout:** Pembuatan invoice otomatis (`AD-YYMMDD-XXXX`), kode promo (`AMIBARU10`), pilihan skema DP 30% atau Lunas 100%, serta ringkasan kirim ke WhatsApp.
- **Pelanggan & Riwayat Layanan:** Penyimpanan data klien (nama, WhatsApp, tanggal acara, tema warna, alamat lokasi) yang tersinkronisasi ke Portal Admin untuk pembaruan status (`Menunggu Konfirmasi DP` -> `DP Terkonfirmasi` -> `Terjadwal Pasang` -> `Lunas` -> `Selesai`).

## 2. Modul ERP (Enterprise Resource Planning) — Khusus Admin
Mengelola sumber daya internal perusahaan secara terpusat:
- **Sub-modul Penjualan & Piutang:** Membaca pesanan masuk dari CRM, menghitung omzet total, kas DP yang sudah masuk, dan sisa piutang acara yang belum dilunasi.
- **Sub-modul Persediaan & Aset Properti:** Pelacakan stok rangka backdrop, set bunga artificial, kursi Tiffany, lampu sorot, dan bahan habis pakai (balon) lengkap dengan kode SKU dan *alert* otomatis saat stok berada di batas minimum.
- **Sub-modul Keuangan & Arus Kas (Ledger):** Pencatatan pemasukan pelunasan maupun pengeluaran operasional (fee kru pemasangan, transportasi/BBM, dan biaya pembelian bahan dari SCM) untuk menghitung **Laba Bersih** secara real-time.

## 3. Modul SCM (Supply Chain Management) — Khusus Admin
Mengelola rantai pasok dari vendor luar hingga logistik lapangan:
- **Sub-modul Pemasok (Supplier):** Direktori vendor bunga segar/artificial, percetakan acrylic, dan perlengkapan balon beserta spesialisasi, nomor WhatsApp, kota, dan estimasi *lead time*.
- **Sub-modul Pengadaan (Purchase Order / PO):** Pembuatan PO ke vendor terpilih untuk item gudang. Saat status PO diubah menjadi **`Diterima`**, sistem otomatis:
  1. Menambah jumlah stok item terkait di **ERP Persediaan**.
  2. Mencatat biaya pengadaan sebagai pengeluaran di **ERP Keuangan**.
- **Sub-modul Gudang & Logistik Acara:** Pemantauan status persiapan barang untuk setiap invoice acara (`Persiapan Gudang` -> `Loading H-1` -> `Terpasang di Lokasi` -> `Sudah Return ke Gudang`).

## 4. Pemisahan Akses & Keamanan Login
- **Halaman Pelanggan (`index.html`):** Terbuka untuk publik (fokus katalog, simulasi, keranjang, checkout).
- **Portal Admin (`admin.html`):** Terpisah dari alur pelanggan dan dilindungi gerbang login berbasis hash `SHA-256` (Web Crypto API), pembatasan percobaan gagal (5x gagal -> kunci 30 detik), serta masa aktif sesi `sessionStorage`.
- **Catatan Arsitektur Static Hosting:** Karena di-host di GitHub Pages (tanpa server backend), data disimpan per-browser pada `localStorage`. Untuk sinkronisasi multi-perangkat dan otentikasi tingkat server di tahap produksi berikutnya, penyimpanan dapat dihubungkan ke backend seperti Supabase atau Firebase.
