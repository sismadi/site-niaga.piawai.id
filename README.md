# Niaga

Aplikasi transaksi jual dan beli, distribusi barang keluar dan masuk, serta akuntansi dalam satu alur, dibangun dengan DonatJS (mode dataset, tanpa server). Satu transaksi dicatat sekali, lalu dipakai ulang oleh surat jalan, penerimaan, laporan piutang dan utang, serta dashboard.

## Isi folder

| Berkas | Fungsi |
|---|---|
| `index.html` | Kerangka halaman. Memuat semua komponen bersama dari `https://kit.donat.id/` (termasuk `crud`, `katalog`, `beranda`, `landing`, `gen`, `aksen`) dan dua berkas data aplikasi di bawah. |
| `config.js` | Data konfigurasi saja, tanpa kode: identitas, halaman daftar, kolom hitung, cetak, laporan, beranda, aksen, menu, dan rute. |
| `niaga.data.js` | Skema tabel dan data contoh. |
| `INSTRUKSI.md` | Cara memakai dan cara mengembangkan. |

Nama folder = slug = alamat demo (`app.donat.id/niaga`). Slug yang sama dipakai sebagai niche ilustrasi `gen.js` (`niaga/0/scene` dan seterusnya).

## Menu dan fitur

| Menu | Submenu | Isi |
|---|---|---|
| Data Master | Kontak, Kategori, Diskon, Armada | Data acuan. Kontak: satu buku alamat pelanggan, pemasok, karyawan, bank, dan lainnya (chip kategori; drawer punya tombol Detail Produk). Diskon: macam-macam diskon (Diskon Pelanggan Tetap, Volume, Promo Musiman, Tunai, Potongan Harga, Diskon Pemasok, dan lainnya) dengan tarif acuan. |
| Lokasi | Gudang, Toko, **Produk**, **Detail Produk** | Produk: harga jual dan stok; drawer produk punya tombol **Detail** yang membuka Detail Produk (kontak dan lokasi) tersaring pada produk itu. Klik satu lokasi untuk membuka detailnya, dengan tab daftar barang dan jumlah stok di lokasi itu. Daftar menampilkan jenis barang dan total stok. |
| Transaksi | **Jual**, **Beli**, **Retur**, **Pembayaran** | Jual: faktur dan pesanan `Draft → Faktur → Lunas` dengan pilihan distribusi (Ambil di Toko, Ambil di Gudang, Kirim Armada Sendiri, Kirim Ekspedisi) dan alamat tujuan; status `Draft` berfungsi sebagai keranjang. Tab rincian, diskon, dan pembayaran; total = subtotal − diskon, piutang otomatis; ongkos kirim dimasukkan sebagai barang jasa (`JSA1`). Beli: pembelian `Draft → Dipesan → Lunas` dengan tab rincian, diskon, dan pelunasan; total = subtotal − diskon, utang otomatis. Pembayaran: daftar semua pembayaran faktur penjualan (tanggal, metode, jumlah). |
| Kasir | **Katalog Kasir**, **Kegiatan Kasir** | Penjualan tunai di tempat (eceran), terpisah dari faktur (modul `katalog.js` kit). Keranjang punya kolom **Kegiatan** (Kasir, Jual, Beli, Keluar, Masuk, Retur, Mutasi); isinya disimpan ke tabel kegiatan yang dipilih: kartu produk dengan chip kategori dan pencarian, keranjang di drawer, bayar **Tunai** (uang diterima, kembalian) atau **QRIS**, lalu cetak **Struk Kasir**. Transaksi tersimpan di Kegiatan Kasir `Draft → Dibayar → Selesai`, item di tab. |
| Distribusi | **Keluar**, **Masuk**, **Mutasi** | Mutasi: perpindahan barang dari gudang ke gudang lain atau ke toko `Draft → Dikirim → Diterima`, tab barang yang dipindah. Keluar: surat jalan dari penjualan `Disiapkan → Dikirim → Tiba`, tab barang yang dikirim. Masuk: penerimaan dari pembelian `Dalam Perjalanan → Diterima`, tab barang yang diterima. |
| Akuntansi | Akun, Jurnal, Jurnal per Status, Neraca Saldo, Ringkasan per Jenis Akun | Akun: bagan akun beserta debit, kredit, dan saldo per akun; klik akun untuk melihat baris jurnalnya. Jurnal: debit dan kredit `Draft → Posting`, dengan selisih per jurnal. Jurnal per Status: jumlah jurnal dan total debit untuk Draft dan Posting. Neraca Saldo: debit, kredit, saldo per akun, chip memilih jenis akun. Ringkasan: total per jenis akun (bahan laba rugi dan neraca). |
| Laporan | Penjualan per Bulan, Penjualan per Pelanggan, Pembelian per Pemasok, Diskon Penjualan per Jenis, Diskon Pembelian per Jenis, Penjualan per Distribusi, Pembayaran per Metode, Kegiatan Kasir per Bulan, Stok per Gudang | Rekap dari data yang sama. Laporan akuntansi (Jurnal per Status, Neraca Saldo, Ringkasan per Jenis Akun) ada di menu Akuntansi. |

Dokumen cetak: Struk Kasir, Bukti Retur, Bukti Mutasi Barang, Faktur Penjualan, Pesanan Pembelian, Surat Jalan, Bukti Penerimaan Barang, Bukti Jurnal. Beranda dan dashboard menampilkan KPI (total penjualan, omzet kasir, piutang berjalan, utang berjalan, pengiriman berjalan), grafik penjualan per pelanggan, dan faktur terbaru.

## Model data

```
kontak ─────┐   (kategori Pelanggan)
gudang ────┼─< penjualan ─┬─< penjualan_item >─ produk
           │              ├─< pembayaran
           │              └─< pengiriman ─┬─< pengiriman_item >─ produk
armada ────────────────────────────────────┘
kontak ─────┬─< pembelian   (kategori Pemasok) ─┬─< pembelian_item >─ produk
gudang ────┘              ├─< pelunasan
                          └─< penerimaan ─< penerimaan_item >─ produk   (juga -> gudang)
penjualan ─< diskon_jual >─ jenis_diskon
pembelian ─< diskon_beli >─ jenis_diskon
kategori ─< produk
produk ─< produk_detail >─ kontak, gudang, toko
kasir ─< kasir_item >─ produk
gudang ─< stok_gudang >─ produk
toko ───< stok_toko ───> produk
jurnal ─< jurnal_item >─ akun
```

`<` = satu ke banyak. Tabel anak (`*_item`, `pembayaran`, `pelunasan`, `diskon_*`) selalu memakai kolom `<induk>_id`. `pengiriman` juga mengacu ke `armada`.

Kolom hitung (`appHitung`):

- Jual (termasuk pesanan): `jml` (jumlah × harga), `subtotal`, `diskon_jual_total`, `total` = `subtotal` − `diskon_jual_total`, `dibayar`, `piutang` = `total` − `dibayar`
- Beli: `jml_beli`, `subtotal_beli`, `diskon_beli_total`, `total_beli` = `subtotal_beli` − `diskon_beli_total`, `dibayar_beli`, `utang` = `total_beli` − `dibayar_beli`
- Jurnal: `debit`, `kredit`, `selisih`
- Kasir: `jml_ks` (jumlah × harga), `total_ks`, `kembali_ks` = `bayar` − `total_ks`
- Produk: `stok_gudang_produk`, `stok_toko_produk`
- Akun: `debit_akun`, `kredit_akun`, `saldo_akun` (debit − kredit, semua baris jurnal), tampil di halaman Akun dan Neraca Saldo
- Lokasi: `n_stok_gudang`, `n_stok_toko` (jenis barang), `total_stok_gudang`, `total_stok_toko` (jumlah seluruh stok)
- Hitung baris relasi: `n_diskon_jual_jenis`, `n_diskon_beli_jenis`, `n_penjualan_kontak`, `n_pembelian_kontak`, `n_detail_kontak`, `n_detail_produk`, `n_pengiriman_armada`, `n_jurnal_item_akun`

## Menjalankan

Berkas dibaca lewat `fetch`, jadi buka lewat server, bukan `file://`:

```bash
python3 -m http.server 8000
# buka http://localhost:8000/niaga/
```

Perlu koneksi internet, karena kit dimuat dari `kit.donat.id`.

## Mengubah tampilan dan identitas

Semua di `config.js`:

- **Identitas dan kop cetak:** `appInfo` (`nama`, `organisasi`, `kop.alamat`, `profil`).
- **Palet warna:** `appBeranda.tema.palet`. Pilihan: `laut` (bawaan), `hutan`, `senja`, `anggur`, `batu`, `mawar`, `emas`. Warna aksen ikut otomatis lewat `appAksenPalet`.
- **Latar dekoratif (donat, grafik):** `appAksen.latar`.
- **Ilustrasi hero dan slide:** `appBeranda.hero.gen` dan `slides[].gen`, format `slug/varian/mode`.
- **Mematikan aksen:** hapus baris `aksen.js` di `index.html`, atau buka dengan `?polos`.

## Batasan saat ini

- Jurnal diisi manual, belum dibuat otomatis dari transaksi.
- Stok gudang dan toko diisi manual (lewat tab di halaman lokasi); jumlahnya tampil di halaman Produk. Stok belum berubah otomatis oleh penjualan, pembelian, barang keluar, atau barang masuk.
- Barang di tab Keluar dan Masuk diisi terpisah dari rincian faktur dan pembelian, belum disalin otomatis.
- Belum ada mutasi stok antar lokasi, retur, atau pajak (PPN). Faktur penjualan dan pembelian mengacu ke gudang, belum ke toko.
- Belum ada laporan keuangan formal (neraca, laba rugi, perubahan ekuitas, arus kas). Bahan hitungnya tersedia di Neraca Saldo dan Ringkasan per Jenis Akun.
- Halaman Akun, Neraca Saldo, dan Ringkasan menghitung semua baris jurnal, termasuk yang masih `Draft`, karena baris jurnal tidak memuat status jurnal induknya.
- Saldo dihitung debit − kredit tanpa memperhatikan saldo normal akun (akun Kewajiban, Modal, dan Pendapatan tampil negatif bila saldonya kredit).
- Pelanggan dan pemasok digabung ke tabel `kontak` (kategori). Pilihan pelanggan atau pemasok di form dan filter standar menampilkan semua kontak; hanya keranjang kasir yang menyaring menurut kategori (`saring`). Detail Produk memakai dua kolom lokasi (`gudang_id`, `toko_id`; 0 = kosong).
- Retur dan Mutasi hanya mencatat: stok gudang dan toko belum berubah otomatis dan belum masuk jurnal. Retur jual dan retur beli memakai satu tabel (`retur`, kolom `jenis`); rujukan ke faktur atau pembelian asal berupa teks nomor, bukan relasi.
- Kasir adalah penjualan tunai di tempat dan memakai tabel sendiri (`kasir`, `kasir_item`), terpisah dari faktur penjualan: tidak membuat piutang, surat jalan, atau jurnal, dan tidak mengurangi stok. Omzetnya tampil sebagai KPI "Omzet Kasir" di dashboard, terpisah dari Total Penjualan faktur. Stok tidak diperiksa saat menambah ke keranjang karena produk tidak punya kolom stok (stok ada per gudang dan toko). Keranjang kasir hanya di memori dan hilang saat halaman dimuat ulang. QRIS dikonfirmasi manual oleh kasir; isi `appInfo.qris` (config.js) dengan berkas gambar QRIS toko.
- Pesanan memakai faktur penjualan (`Draft` = keranjang): pilihan distribusi hanya dicatat, belum membuat surat jalan, belum mengurangi stok, dan belum masuk jurnal. Pengiriman nyata tetap dibuat di Distribusi → Keluar. Harga di rincian diisi manual (acuan: harga di halaman Produk), dan ongkos kirim diisi sebagai barang `Ongkos Kirim`. Tahap lama `Checkout` dan `Selesai` pada keranjang tidak ada lagi: `Checkout` sama dengan `Faktur`, `Selesai` sama dengan `Lunas`.
- Diskon dicatat sebagai rupiah per faktur atau pembelian (tab diskon). Tarif persen di master Diskon hanya acuan: mesin hitung kit belum punya pembagian, jadi persen belum dihitung otomatis. Pilihan jenis diskon di tab belum disaring menurut kelompok (Penjualan atau Pembelian).
- Diskon belum per baris barang, belum bertingkat, dan belum otomatis masuk jurnal. Jurnal diskon dicatat manual (contoh: akun Diskon Penjualan).
- Kontak berdiri sendiri dan hanya untuk Karyawan, Bank, dan Lainnya; belum terhubung ke tabel atau transaksi lain.
- Data contoh hanya beberapa baris per tabel (mode develop).

## Menaikkan versi

Setelah skema di `niaga.data.js` berubah, naikkan `datasetVersi` di berkas itu. Setelah `config.js` atau `niaga.data.js` berubah, naikkan juga `?v=` pada tag `<script>` keduanya di `index.html` agar tidak tertahan cache browser. Versi saat ini: `datasetVersi` `2026-12-20j`, `config.js?v=` `2026-12-20k`.
