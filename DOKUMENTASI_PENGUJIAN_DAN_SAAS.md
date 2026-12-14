# Dokumentasi Keamanan, Uji Integrasi, Evaluasi Mitra & Deployment SaaS
**Proyek Akhir Sistem Terintegrasi ERP–SCM–CRM — Ami Decoration (AD)**

---

## 1. Diagram Alur Integrasi ERP – SCM – CRM

```mermaid
flowchart TD
  Client["Pelanggan / Klien"] -->|"Pilih Paket, AI Advisor & Checkout"| CRM["Modul CRM (Pesanan & Pelanggan)"]
  CRM -->|"1. Buat Antrean Acara"| SCMLog["Modul SCM (Logistik Gudang)"]
  CRM -->|"2. Konfirmasi DP / Sandbox Pay"| ERPKas["Modul ERP (Buku Kas Keuangan)"]
  CRM -->|"3. Alokasi BOM Properti"| ERPStok["Modul ERP (Persediaan & Aset)"]
  ERPStok -->|"4. Stok <= Batas Minimum"| SCMPO["Modul SCM (Auto Purchase Order)"]
  SCMPO -->|"5. Terima Barang dari Pemasok"| ERPStok
  SCMPO -->|"6. Catat Biaya Pembelian"| ERPKas
  SCMLog -->|"7. Return Gudang Pasca Acara"| ERPStok
  SCMLog -->|"8. Pelunasan & Tutup Jadwal"| CRM
```

---

## 2. Pengamanan API Key & Data Sensitif Pelanggan (Poin 22)

1. **Zero Hardcoded API Key di Repository:**
   - Tidak ada API key yang ditulis di dalam kode sumber (`index.html`, `app.js`, `admin.js`, `security-saas.js`).
   - File `.gitignore` memblokir `.env`, `*.key`, `*.pem`, dan `secrets.json`, disertai template `.env.example`.
2. **Enkripsi Vault API Key (`AES-256-GCM` + `PBKDF2-SHA256`):**
   - Kunci API eksternal (misal Gemini AI) dienkripsi menggunakan Web Crypto API (`PBKDF2` 100.000 iterasi dengan *salt* acak 16-byte dan IV 12-byte pada `AES-256-GCM`).
   - Kunci yang dibuka hanya disimpan sementara di `sessionStorage` dan otomatis hilang saat tab browser ditutup.
3. **Isolasi Pesanan Pelanggan & Penyamaran Data Pribadi (PII Masking):**
   - Halaman publik **tidak menampilkan daftar riwayat pesanan terbuka**; pelanggan wajib memasukkan kombinasi **Nomor Invoice + Nomor WhatsApp** yang cocok (`verifyOrderLookup`) untuk membuka pesanannya sendiri.
   - Nomor WhatsApp (`0821••••319`) dan detail alamat (`Jl. Mawar •••• (Bandung)`) disamarkan otomatis pada tampilan hasil lacak maupun tabel Admin secara default.
   - Setiap perubahan status penyamaran PII oleh Admin dicatat ke dalam *Audit Sync Log*.
4. **Keamanan Aplikasi & Autentikasi Admin:**
   - Password Admin disimpan sebagai hash satu arah `SHA-256` dengan proteksi *brute-force lockout* (5x gagal kunci 30 detik) dan *session timeout* 2 jam.
   - Header `Content-Security-Policy` (CSP) serta fungsi `sanitizeText()` dan `escapeHtml()` melindungi dari serangan *Cross-Site Scripting* (XSS).

---

## 3. Tabel Uji Integrasi Sistem (Poin 23 — Siap Disalin ke Lembar Tugas)

| ID Uji | Modul Terlibat | Skenario & Input Pengujian | Hasil yang Diharapkan | Hasil Aktual Sistem | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | `CRM ➔ SCM` | Pelanggan melakukan checkout *Paket Lamaran AD Signature* (`Rp 1.450.000`, status `Menunggu Konfirmasi DP`) | Pesanan tersimpan di CRM dan otomatis membuat jadwal logistik `Persiapan Gudang` di SCM; kas ERP belum bertambah | Logistik SCM otomatis `Persiapan Gudang`, entri kas ERP `0` sampai DP dikonfirmasi | **LULUS** |
| **TC-02** | `CRM ➔ ERP (Kas & Stok)` | Pembayaran DP 30% (`Rp 435.000`) via Sandbox / konfirmasi Admin (`DP Terkonfirmasi`) | Buku Kas ERP mencatat pemasukan `+Rp 435.000`; stok BOM otomatis berkurang di gudang & masuk kolom `Dipakai Acara` | Kas ERP `+Rp 435.000`; Backdrop `4 ➔ 3` (`Dipakai: 1`), Kursi `18 ➔ 16` (`Dipakai: 2`) | **LULUS** |
| **TC-03** | `ERP ➔ SCM (Auto-PO)` | Stok *Paket Balon Organik* menyentuh batas kritis (`sisa 2 <= min 4`) lalu klik `+ Restock PO` | Sistem otomatis menerbitkan Purchase Order ke vendor SCM (*Sentral Pesta & Balon*) sejumlah `8 pak` (`Rp 760.000`) | PO baru terbit otomatis ke *Sentral Pesta & Balon* (`8 pak`, `Rp 760.000`, status `Dipesan`) | **LULUS** |
| **TC-04** | `SCM ➔ ERP (Stok & Kas)` | Admin menekan `Terima Barang` pada PO di modul SCM | Status PO menjadi `Diterima`, stok gudang ERP bertambah `+8 pak`, dan Buku Kas ERP mencatat pengeluaran `-Rp 760.000` | Status PO `Diterima`, stok Balon `2 ➔ 10 pak`, pengeluaran kas `-Rp 760.000` tercatat otomatis | **LULUS** |
| **TC-05** | `SCM ➔ ERP & CRM` | Kru mengubah status logistik acara menjadi `Sudah Return ke Gudang` | Properti pakai-ulang kembali ke stok tersedia ERP, sisa pelunasan `70%` (`Rp 1.015.000`) masuk kas, status CRM menjadi `Selesai` | Backdrop kembali `4` (`Dipakai: 0`), total kas acara genap `Rp 1.450.000`, status CRM `Selesai` | **LULUS** |
| **TC-06** | `CRM ➔ ERP & SCM` | Pesanan berstatus DP diubah menjadi `Dibatalkan` | Pemasukan DP pada Buku Kas ERP di-*rollback*, stok properti dilepas kembali ke gudang, logistik SCM `Dibatalkan` | Entri kas terhapus bersih, stok properti kembali utuh ke gudang, logistik `Dibatalkan` | **LULUS** |
| **TC-07** | `Isolasi Pesanan & Privasi PII` | Uji buka Invoice Pelanggan A memakai WA Pelanggan B vs WA asli, input `<script>`, & masking PII | WA orang lain ditolak; WA pemilik berhasil; tag `<script>` bersih; WA & alamat tampil tersamar (`••••`) | Akses silang ditolak, pemilik valid, WA tampil `0821••••319`, script bersih | **LULUS** |
| **TC-08** | `Keamanan API Key` | Simpan API Key ke Vault (`AES-256-GCM`) lalu uji buka dengan passphrase salah & benar | Tersimpan sebagai *ciphertext* acak; passphrase salah ditolak; passphrase benar berhasil memulihkan key ke `sessionStorage` | Ciphertext terenkripsi `AES-256-GCM`, passphrase salah gagal dekripsi, passphrase benar sukses | **LULUS** |

---

## 4. Evaluasi Trial & Error Bersama Mitra & Perbaikan (Poin 24)

| Iterasi | Masukan / Kendala Trial bersama Mitra (Ami Decoration) | Tindak Lanjut & Perbaikan Sistem | Status |
| :--- | :--- | :--- | :--- |
| **Iterasi 1** | Risiko jadwal bentrok (*double-booking*) bila beberapa klien memesan tanggal cantik yang sama melebihi kapasitas tim pasang harian. | Menambahkan pengecekan kuota tanggal real-time (`checkDateCapacity`) di formulir Checkout beserta indikator sisa slot tim. | **Selesai** |
| **Iterasi 2** | Daftar riwayat pesanan terbuka berisiko memperlihatkan data pesanan pelanggan lain pada browser/perangkat yang sama. | Mengubah riwayat terbuka menjadi fitur **Cek Status Pesanan Privat** (`Nomor Invoice + Nomor WA`) disertai *PII Masking* otomatis. | **Selesai** |
| **Iterasi 3** | Pencatatan stok keluar saat pemasangan dan stok kembali seusai pembongkaran sebelumnya masih dihitung manual. | Menghubungkan *Bill of Materials* (`PACKAGE_BOM`) antara status CRM, stok `Dipakai Acara` di ERP, dan status `Sudah Return` di SCM. | **Selesai** |
| **Iterasi 4** | Calon klien sering bingung menyesuaikan paket dengan budget, serta butuh uji coba pembayaran instan selain konfirmasi manual WA. | Menambahkan **Asisten Konsultasi AI Dekorasi** dan fitur **Payment Gateway Sandbox (QRIS / Virtual Account)** yang langsung meng-update ERP & SCM. | **Selesai** |
| **Iterasi 5** | Tampilan awal berbasis blok warna dinilai kurang premium untuk vendor pernikahan dan belum fleksibel untuk dijual sebagai produk SaaS. | Merombak UI dengan fotografi wedding ber-overlay gelap, tipografi *Playfair Display*, serta mesin **White-Label Multi-Tenant SaaS**. | **Selesai** |

---

## 5. Deployment Website sebagai Platform SaaS (Poin 14 & Poin 25)

- **URL Produksi (Pelanggan / Storefront SaaS):** `https://thariqrmm.github.io/ami-decoration/`
- **URL Portal Admin (ERP, SCM, CRM, QA & Konfigurasi SaaS):** `https://thariqrmm.github.io/ami-decoration/admin.html`
- **Simulasi Multi-Tenant White-Label via URL:**
  - Tenant Utama (*Ami Decoration*): `https://thariqrmm.github.io/ami-decoration/?tenant=ami-decoration`
  - Contoh Mitra 2 (*Kirana Wedding Decor*): `https://thariqrmm.github.io/ami-decoration/?tenant=kirana-wedding`
  - Contoh Mitra 3 (*Nusa Event & Backdrop*): `https://thariqrmm.github.io/ami-decoration/?tenant=nusa-event`
- **Model Monetisasi SaaS:**
  - **Starter SaaS (`Rp 149.000/bln`):** Katalog publik, checkout WhatsApp, kuota 50 pesanan/bulan.
  - **Pro Business SaaS (`Rp 349.000/bln`):** Modul penuh ERP + SCM + CRM otomatis, Payment Gateway, Asisten AI.
  - **Enterprise SaaS (`Rp 799.000/bln`):** Multi-cabang gudang, custom domain penuh, dukungan API prioritas.
