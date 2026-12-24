/* Konfigurasi aplikasi Niaga: penjualan, distribusi, akuntansi (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, awalan localStorage, kop cetak, profil bawaan (script.js, beranda.js, cetak/).
   appModul = halaman daftar (crud.js): tb, judul, sub, cols ("#nama" = appHitung), alur (tombol Lanjut), anak (tab rincian).
   appHitung = kolom hitung (hitung.js): kali | kurang | jumlah | n.
   appCetak = dokumen cetak (cetak/cetak.js). appLaporan = laporan (laporan.js). appBeranda = landing dan dashboard (beranda.js, notif.js).
   menuData = menu dan rute (menu.js). Skema tabel ada di niaga.data.js. */
var appInfo = {
  "nama": "Niaga",
  "organisasi": "Usaha Niaga Contoh",
  "deskripsi": "Transaksi jual (dengan pilihan distribusi) dan beli, pembayaran, kasir untuk penjualan tunai di tempat (Tunai atau QRIS), distribusi barang keluar dan masuk, stok per gudang dan toko, dan jurnal akuntansi. Jurnal diisi manual; stok belum berkurang otomatis.",
  "prefix": "niaga",
  "qris": "",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": ["Jl. Contoh No. 1, Bandung", "Telp 022-0000-0000 | niaga@example.com"]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Admin Penjualan",
    "peran": "Administrator",
    "unit": "Usaha Niaga Contoh",
    "email": "niaga@example.com",
    "telepon": "0812-0000-0000",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
   "kartu": {"berkas": "berkas", "teks": "keterangan", "kelompok": "jenis", "kelola": ["admin"]},
  "m_jenisdiskon": {"tb":"jenis_diskon","judul":"Diskon","sub":"Macam-macam diskon. Tarif adalah acuan; rupiah diskon diisi di tab diskon pada faktur atau pembelian","cols":["kode","nama","kelompok","tipe","nilai","status","#n_diskon_jual_jenis","#n_diskon_beli_jenis"]},
  "m_kontak": {"tb":"kontak","judul":"Kontak","sub":"Buku alamat pelanggan, pemasok, karyawan, bank, dan pihak lain; chip memilih kategori. Klik kontak lalu Detail Produk untuk melihat produknya","cols":["kode","nama","kategori","telepon","kota","status","#n_penjualan_kontak","#n_pembelian_kontak","#n_detail_kontak"],"taut":[{"t":"Detail Produk","modul":"m_produkdetail","kolom":"kontak_id"}]},
  "m_kategori": {"tb":"kategori","judul":"Kategori","sub":"Kelompok produk"},
  "m_produk": {"tb":"produk","judul":"Produk","sub":"Produk, harga jual, dan stok di gudang dan toko. Klik produk lalu Detail untuk melihat kontak dan lokasinya","cols":["kode","nama","kategori_id","satuan","harga","#stok_gudang_produk","#stok_toko_produk","#n_detail_produk","status"],"taut":[{"t":"Detail","modul":"m_produkdetail","kolom":"produk_id"}]},
  "m_produkdetail": {"tb":"produk_detail","judul":"Detail Produk","sub":"Kontak dan lokasi (gudang atau toko) tiap produk; disaring dari drawer Produk atau Kontak","cols":["produk_id","kontak_id","gudang_id","toko_id"]},
  "m_kasir": {"tb":"kasir","judul":"Kegiatan Kasir","sub":"Semua kegiatan dari keranjang kasir: kasir, jual, beli, keluar, masuk, retur, dan mutasi. Kegiatan Kasir (penjualan tunai di tempat) punya rincian item; kegiatan lain tercatat dengan nomor dokumen dan ringkasan, rinciannya di menu masing-masing","cols":["nomor","tgl","kegiatan","metode","ringkasan","#total_ks","bayar","status"],"alur":["Draft","Dibayar","Selesai"],"anak":[{"tb":"kasir_item","cols":["produk_id","jumlah","harga","#jml_ks"]}]},
  "m_pembayaran": {"tb":"pembayaran","judul":"Pembayaran","sub":"Semua pembayaran faktur penjualan, boleh dicicil. Total, dibayar, dan piutang per faktur ada di Jual","cols":["penjualan_id","tgl","metode","jumlah"]},
  "m_gudang": {"tb":"gudang","judul":"Gudang","sub":"Klik gudang untuk melihat barang dan stoknya","cols":["kode","nama","kota","status","#n_stok_gudang","#total_stok_gudang"],"anak":[{"tb":"stok_gudang","cols":["produk_id","stok"]}]},
  "m_toko": {"tb":"toko","judul":"Toko","sub":"Klik toko untuk melihat barang dan stoknya","cols":["kode","nama","kota","status","#n_stok_toko","#total_stok_toko"],"anak":[{"tb":"stok_toko","cols":["produk_id","stok"]}]},
  "m_armada": {"tb":"armada","judul":"Armada","sub":"Kendaraan dan sopir pengiriman","cols":["kode","nama","sopir","status","#n_pengiriman_armada"]},
  "m_akun": {"tb":"akun","judul":"Akun","sub":"Bagan akun, mutasi, dan saldo (debit - kredit); klik akun untuk melihat baris jurnalnya. Catat transaksi lewat Jurnal, bukan di tab ini","cols":["kode","nama","jenis","status","#debit_akun","#kredit_akun","#saldo_akun"],"anak":[{"tb":"jurnal_item","cols":["jurnal_id","debit","kredit"]}]},
  "m_penjualan": {"tb":"penjualan","judul":"Penjualan","sub":"Jual: faktur penjualan dan pesanan; status Draft = keranjang. Rincian, diskon, dan pembayaran ada di tab","cols":["nomor","tgl","pelanggan_id","gudang_id","distribusi","alamat","#diskon_jual_total","#total","#dibayar","#piutang","status"],"alur":["Draft","Faktur","Lunas"],"anak":[{"tb":"penjualan_item","cols":["produk_id","jumlah","harga","#jml"]},{"tb":"diskon_jual","cols":["jenis_diskon_id","jumlah"]},{"tb":"pembayaran","cols":["tgl","metode","jumlah"]}]},
  "m_pembelian": {"tb":"pembelian","judul":"Pembelian","sub":"Pembelian dari pemasok; rincian dan pelunasan ada di tab","cols":["nomor","tgl","pemasok_id","gudang_id","#diskon_beli_total","#total_beli","#dibayar_beli","#utang","status"],"alur":["Draft","Dipesan","Lunas"],"anak":[{"tb":"pembelian_item","cols":["produk_id","jumlah","harga","#jml_beli"]},{"tb":"diskon_beli","cols":["jenis_diskon_id","jumlah"]},{"tb":"pelunasan","cols":["tgl","metode","jumlah"]}]},
  "m_pengiriman": {"tb":"pengiriman","judul":"Barang Keluar","sub":"Surat jalan dari penjualan; klik untuk melihat barang yang dikirim","cols":["nomor","tgl","penjualan_id","armada_id","tujuan","status"],"alur":["Disiapkan","Dikirim","Tiba"],"anak":[{"tb":"pengiriman_item","cols":["produk_id","jumlah"]}]},
  "m_penerimaan": {"tb":"penerimaan","judul":"Barang Masuk","sub":"Penerimaan barang dari pembelian; klik untuk melihat barang yang diterima","cols":["nomor","tgl","pembelian_id","gudang_id","status"],"alur":["Dalam Perjalanan","Diterima"],"anak":[{"tb":"penerimaan_item","cols":["produk_id","jumlah"]}]},
  "m_retur": {"tb":"retur","judul":"Retur","sub":"Retur jual (dari pelanggan) dan retur beli (ke pemasok); klik untuk melihat barang yang diretur. Stok belum berubah otomatis","cols":["nomor","tgl","jenis","rujukan","gudang_id","#total_retur","status"],"alur":["Draft","Diproses","Selesai"],"anak":[{"tb":"retur_item","cols":["produk_id","jumlah","harga","#jml_retur"]}]},
  "m_mutasi": {"tb":"mutasi","judul":"Mutasi","sub":"Perpindahan barang dari gudang ke gudang lain atau ke toko; klik untuk melihat barang yang dipindah. Stok belum berubah otomatis","cols":["nomor","tgl","dari_id","ke_gudang_id","ke_toko_id","status"],"alur":["Draft","Dikirim","Diterima"],"anak":[{"tb":"mutasi_item","cols":["produk_id","jumlah"]}]},
  "m_jurnal": {"tb":"jurnal","judul":"Jurnal","sub":"Catatan jurnal debit dan kredit","cols":["nomor","tgl","nama","#debit","#kredit","#selisih","status"],"alur":["Draft","Posting"],"anak":[{"tb":"jurnal_item","cols":["akun_id","debit","kredit"]}]}
};

var appHitung = {
  "jml": {"tb":"penjualan_item","t":"Subtotal","kali":["jumlah","harga"]},
  "subtotal": {"tb":"penjualan","t":"Subtotal","jumlah":{"tb":"penjualan_item","kol":"#jml"}},
  "diskon_jual_total": {"tb":"penjualan","t":"Diskon","jumlah":{"tb":"diskon_jual","kol":"jumlah"}},
  "total": {"tb":"penjualan","t":"Total","kurang":["#subtotal","#diskon_jual_total"]},
  "dibayar": {"tb":"penjualan","t":"Dibayar","jumlah":{"tb":"pembayaran","kol":"jumlah"}},
  "piutang": {"tb":"penjualan","t":"Piutang","kurang":["#total","#dibayar"]},
  "jml_beli": {"tb":"pembelian_item","t":"Subtotal","kali":["jumlah","harga"]},
  "subtotal_beli": {"tb":"pembelian","t":"Subtotal","jumlah":{"tb":"pembelian_item","kol":"#jml_beli"}},
  "diskon_beli_total": {"tb":"pembelian","t":"Diskon","jumlah":{"tb":"diskon_beli","kol":"jumlah"}},
  "total_beli": {"tb":"pembelian","t":"Total","kurang":["#subtotal_beli","#diskon_beli_total"]},
  "dibayar_beli": {"tb":"pembelian","t":"Dibayar","jumlah":{"tb":"pelunasan","kol":"jumlah"}},
  "utang": {"tb":"pembelian","t":"Utang","kurang":["#total_beli","#dibayar_beli"]},
  "n_pembelian_kontak": {"tb":"kontak","t":"Pembelian","fmt":"angka","n":"pembelian"},
  "debit": {"tb":"jurnal","t":"Debit","jumlah":{"tb":"jurnal_item","kol":"debit"}},
  "kredit": {"tb":"jurnal","t":"Kredit","jumlah":{"tb":"jurnal_item","kol":"kredit"}},
  "selisih": {"tb":"jurnal","t":"Selisih","kurang":["#debit","#kredit"]},
  "n_penjualan_kontak": {"tb":"kontak","t":"Faktur","fmt":"angka","n":"penjualan"},
  "n_detail_kontak": {"tb":"kontak","t":"Detail produk","fmt":"angka","n":"produk_detail"},
  "n_detail_produk": {"tb":"produk","t":"Detail","fmt":"angka","n":"produk_detail"},
  "n_stok_gudang": {"tb":"gudang","t":"Jenis barang","fmt":"angka","n":"stok_gudang"},
  "total_stok_gudang": {"tb":"gudang","t":"Total stok","fmt":"angka","jumlah":{"tb":"stok_gudang","kol":"stok"}},
  "n_stok_toko": {"tb":"toko","t":"Jenis barang","fmt":"angka","n":"stok_toko"},
  "total_stok_toko": {"tb":"toko","t":"Total stok","fmt":"angka","jumlah":{"tb":"stok_toko","kol":"stok"}},
  "n_pengiriman_armada": {"tb":"armada","t":"Pengiriman","fmt":"angka","n":"pengiriman"},
  "debit_akun": {"tb":"akun","t":"Debit","jumlah":{"tb":"jurnal_item","kol":"debit"}},
  "kredit_akun": {"tb":"akun","t":"Kredit","jumlah":{"tb":"jurnal_item","kol":"kredit"}},
  "saldo_akun": {"tb":"akun","t":"Saldo","kurang":["#debit_akun","#kredit_akun"]},
  "jml_retur": {"tb":"retur_item","t":"Subtotal","kali":["jumlah","harga"]},
  "total_retur": {"tb":"retur","t":"Total","jumlah":{"tb":"retur_item","kol":"#jml_retur"}},
  "jml_ks": {"tb":"kasir_item","t":"Subtotal","kali":["jumlah","harga"]},
  "total_ks": {"tb":"kasir","t":"Total","jumlah":{"tb":"kasir_item","kol":"#jml_ks"}},
  "kembali_ks": {"tb":"kasir","t":"Kembalian","kurang":["bayar","#total_ks"]},
  "stok_gudang_produk": {"tb":"produk","t":"Stok gudang","fmt":"angka","jumlah":{"tb":"stok_gudang","kol":"stok"}},
  "stok_toko_produk": {"tb":"produk","t":"Stok toko","fmt":"angka","jumlah":{"tb":"stok_toko","kol":"stok"}},
  "n_diskon_jual_jenis": {"tb":"jenis_diskon","t":"Dipakai (jual)","fmt":"angka","n":"diskon_jual"},
  "n_diskon_beli_jenis": {"tb":"jenis_diskon","t":"Dipakai (beli)","fmt":"angka","n":"diskon_beli"},
  "n_jurnal_item_akun": {"tb":"akun","t":"Baris jurnal","fmt":"angka","n":"jurnal_item"}
};

var appCetak = {
  "faktur": {"judul":"Faktur Penjualan","tb":"penjualan","nomor":"nomor","tanggal":"tgl","meta":["pelanggan_id","gudang_id","distribusi","alamat","status"],"anak":{"tb":"penjualan_item","cols":["produk_id","jumlah","harga","#jml"]},"ringkas":["#subtotal","#diskon_jual_total","#total","#dibayar","#piutang"],"terbilang":"#total","ttd":[["Pelanggan","",""],["Hormat Kami","Nama Petugas","Admin Penjualan"]],"catatan":["Pembayaran dilakukan sesuai kesepakatan. Ongkos kirim, bila ada, tercantum sebagai barang pada daftar di atas. Simpan faktur ini sebagai bukti."]},
  "suratjalan": {"judul":"Surat Jalan","tb":"pengiriman","nomor":"nomor","tanggal":"tgl","meta":["penjualan_id","armada_id","tujuan","status"],"catatan":["Periksa barang saat diterima. Keluhan kerusakan dicatat pada surat jalan ini."],"anak":{"tb":"pengiriman_item","cols":["produk_id","jumlah"]},"ttd":[["Penerima","",""],["Sopir","",""]]},
  "po": {"judul":"Pesanan Pembelian","tb":"pembelian","nomor":"nomor","tanggal":"tgl","meta":["pemasok_id","gudang_id","status"],"anak":{"tb":"pembelian_item","cols":["produk_id","jumlah","harga","#jml_beli"]},"ringkas":["#subtotal_beli","#diskon_beli_total","#total_beli","#dibayar_beli","#utang"],"terbilang":"#total_beli","ttd":[["Pemasok","",""],["Hormat Kami","Nama Petugas","Admin Penjualan"]],"catatan":["Barang dikirim ke gudang tujuan sesuai pesanan ini."]},
  "terima": {"judul":"Bukti Penerimaan Barang","tb":"penerimaan","nomor":"nomor","tanggal":"tgl","meta":["pembelian_id","gudang_id","status"],"anak":{"tb":"penerimaan_item","cols":["produk_id","jumlah"]},"ttd":[["Pengirim","",""],["Penerima","",""]],"catatan":["Periksa jumlah dan kondisi barang saat diterima."]},
  "retur": {"judul":"Bukti Retur","tb":"retur","nomor":"nomor","tanggal":"tgl","meta":["jenis","rujukan","gudang_id","alasan","status"],"anak":{"tb":"retur_item","cols":["produk_id","jumlah","harga","#jml_retur"]},"ringkas":["#total_retur"],"ttd":[["Pihak yang Mengembalikan","",""],["Penerima","Nama Petugas","Admin Penjualan"]],"catatan":["Barang retur diperiksa sebelum diproses."]},
  "mutasi": {"judul":"Bukti Mutasi Barang","tb":"mutasi","nomor":"nomor","tanggal":"tgl","meta":["dari_id","ke_gudang_id","ke_toko_id","status"],"anak":{"tb":"mutasi_item","cols":["produk_id","jumlah"]},"ttd":[["Pengirim","",""],["Penerima","",""]],"catatan":["Periksa jumlah barang saat diterima di lokasi tujuan."]},
  "strukkasir": {"judul":"Struk Kasir","kop":"ringkas","tb":"kasir","nomor":"nomor","tanggal":"tgl","meta":["metode","nama"],"anak":{"tb":"kasir_item","cols":["produk_id","jumlah","#jml_ks"]},"ringkas":["#total_ks","bayar","#kembali_ks"],"catatan":["Terima kasih atas kunjungan Anda."]},
  "bukti": {"judul":"Bukti Jurnal","tb":"jurnal","nomor":"nomor","tanggal":"tgl","meta":["nama"],"anak":{"tb":"jurnal_item","cols":["akun_id","debit","kredit"]},"ttd":[["Petugas","",""],["Mengetahui","",""]],"catatan":["Dokumen ini dicetak dari aplikasi Niaga."]}
};

var appLaporan = {
  "bulanan": {"judul":"Penjualan per Bulan","sub":"Faktur, total, dan piutang per bulan; chip memilih status","tb":"penjualan","per":"tgl","pJudul":"Bulan","kolom":[["Faktur"],["Total","#total"],["Piutang","#piutang"]],"chip":"status"},
  "pembelian": {"judul":"Pembelian per Pemasok","sub":"Pembelian, total, dibayar, dan utang per pemasok","tb":"pembelian","per":"pemasok_id","kolom":[["Pembelian"],["Total","#total_beli"],["Dibayar","#dibayar_beli"],["Utang","#utang"]],"chip":"status"},
  "pelanggan": {"judul":"Penjualan per Pelanggan","sub":"Faktur, total, dibayar, dan piutang per pelanggan","tb":"penjualan","per":"pelanggan_id","kolom":[["Faktur"],["Total","#total"],["Dibayar","#dibayar"],["Piutang","#piutang"]],"chip":"status"},
  "diskonjual": {"judul":"Diskon Penjualan per Jenis","sub":"Jumlah pemakaian dan total rupiah diskon per jenis diskon penjualan","tb":"diskon_jual","per":"jenis_diskon_id","kolom":[["Pemakaian"],["Diskon","jumlah"]]},
  "diskonbeli": {"judul":"Diskon Pembelian per Jenis","sub":"Jumlah pemakaian dan total rupiah diskon per jenis diskon pembelian","tb":"diskon_beli","per":"jenis_diskon_id","kolom":[["Pemakaian"],["Diskon","jumlah"]]},
  "distribusi": {"judul":"Penjualan per Distribusi","sub":"Jumlah faktur, total, dibayar, dan piutang per pilihan distribusi; chip memilih status","tb":"penjualan","per":"distribusi","pJudul":"Distribusi","kolom":[["Faktur"],["Total","#total"],["Dibayar","#dibayar"],["Piutang","#piutang"]],"chip":"status"},
  "kasirbulan": {"judul":"Kegiatan Kasir per Bulan","sub":"Jumlah kegiatan kasir per bulan; chip memilih kegiatan. Total hanya terisi untuk kegiatan Kasir (omzet penjualan tunai)","tb":"kasir","per":"tgl","pJudul":"Bulan","kolom":[["Kegiatan"],["Total","#total_ks"]],"chip":"kegiatan"},
  "metodebayar": {"judul":"Pembayaran per Metode","sub":"Jumlah pembayaran dan total rupiah per metode bayar faktur penjualan","tb":"pembayaran","per":"metode","pJudul":"Metode","kolom":[["Pembayaran"],["Jumlah","jumlah"]]},
  "stok": {"judul":"Stok per Gudang","sub":"Jenis barang dan jumlah stok per gudang","tb":"stok_gudang","per":"gudang_id","kolom":[["Jenis barang"],["Stok","stok"]]},
  "jurnal": {"judul":"Jurnal per Status","sub":"Jumlah jurnal dan total debit per status","tb":"jurnal","per":"status","pJudul":"Status","kolom":[["Jumlah"],["Total","#debit"]]},
  "nersal": {"judul":"Neraca Saldo","sub":"Debit, kredit, dan saldo tiap akun; chip memilih jenis akun (Pendapatan dan Beban = bahan laba rugi, Aset, Kewajiban, dan Modal = bahan neraca)","tb":"akun","per":"kode","pJudul":"Kode akun","kolom":[["Baris jurnal","#n_jurnal_item_akun"],["Debit","#debit_akun"],["Kredit","#kredit_akun"],["Saldo","#saldo_akun"]],"chip":"jenis"},
  "jenisakun": {"judul":"Ringkasan per Jenis Akun","sub":"Jumlah akun, debit, kredit, dan saldo per jenis. Laba = saldo Pendapatan dan Beban digabung; neraca seimbang bila Aset = Kewajiban + Modal + Laba","tb":"akun","per":"jenis","pJudul":"Jenis","kolom":[["Akun"],["Debit","#debit_akun"],["Kredit","#kredit_akun"],["Saldo","#saldo_akun"]]}
};

/* appKatalog = Katalog Kasir (katalog.js): kartu produk, keranjang di drawer, dan kolom Kegiatan di keranjang. Kasir memilih kegiatan, isi keranjang disimpan ke tabel kegiatan itu.
   Kasir = penjualan tunai di tempat (Tunai atau QRIS, tabel kasir). Jual = faktur (Draft), Beli = pembelian (Draft, harga bisa diubah), Keluar = surat jalan, Masuk = penerimaan, Retur = retur jual atau beli, Mutasi = gudang ke gudang atau toko.
   Format kegiatan: lihat kepala katalog.js. catat = kolom di tabel keranjang.induk (kasir) tempat tiap kegiatan dicatat (kolom kegiatan dan ringkasan). Stok tidak diperiksa dan tidak berkurang otomatis (produk Niaga tidak punya kolom stok; stok ada di gudang dan toko). Keranjang hanya di memori. Gambar QRIS: isi appInfo.qris. */
var appKatalog = {
  "judul": "Kasir", "sub": "Klik produk untuk menambah ke keranjang, lalu pilih kegiatan di keranjang",
  "tb": "produk", "harga": "harga", "chip": "kategori_id", "ikon": {"*":"cart"},
  "catat": {"kegiatan":"kegiatan","ringkasan":"ringkasan"},
  "keranjang": {"induk":"kasir","item":"kasir_item","metode":["Tunai","QRIS"],"status":"Selesai","awalan":"KS-","nama":"Pelanggan umum","cetak":"strukkasir"},
  "kegiatan": [
    {"nama":"Kasir","bayar":true,"modul":"m_kasir"},
    {"nama":"Jual","induk":"penjualan","item":"penjualan_item","awalan":"FK-","status":"Draft","harga":true,"isi":{"distribusi":"Ambil di Toko"},"form":["pelanggan_id","gudang_id","distribusi","alamat"],"saring":{"pelanggan_id":{"kategori":"Pelanggan"}},"modul":"m_penjualan","cetak":"faktur"},
    {"nama":"Beli","induk":"pembelian","item":"pembelian_item","awalan":"PB-","status":"Draft","harga":"edit","form":["pemasok_id","gudang_id"],"saring":{"pemasok_id":{"kategori":"Pemasok"}},"modul":"m_pembelian","cetak":"po"},
    {"nama":"Keluar","induk":"pengiriman","item":"pengiriman_item","awalan":"SJ-","status":"Disiapkan","harga":false,"form":["penjualan_id","armada_id","tujuan"],"modul":"m_pengiriman","cetak":"suratjalan"},
    {"nama":"Masuk","induk":"penerimaan","item":"penerimaan_item","awalan":"TM-","status":"Dalam Perjalanan","harga":false,"form":["pembelian_id","gudang_id"],"modul":"m_penerimaan","cetak":"terima"},
    {"nama":"Retur","induk":"retur","item":"retur_item","awalan":"RT-","status":"Draft","harga":"edit","form":["jenis","rujukan","gudang_id","alasan"],"modul":"m_retur","cetak":"retur"},
    {"nama":"Mutasi","induk":"mutasi","item":"mutasi_item","awalan":"MT-","status":"Draft","harga":false,"form":["dari_id","ke_gudang_id","ke_toko_id"],"opsional":["ke_gudang_id","ke_toko_id"],"satu":["ke_gudang_id","ke_toko_id"],"modul":"m_mutasi","cetak":"mutasi"}
  ]
};

var appBeranda = {
  "istilah": "Faktur",
  "tunggu": "Draft",
  "tungguTeks": "belum difakturkan",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = niaga). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "niaga/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {"kelas":"v0","gen":"niaga/1/scene","art":"cart","judul":"Niaga","teks":"Jual, kirim, dan catat pembukuan dari satu aplikasi.","tombol":[["Buka Dashboard","dashboard"],["Jual","m_penjualan-m_penjualan"],["Beli","m_pembelian-m_pembelian"]]},
    {"kelas":"v1","gen":"niaga/2/scene","art":"process","pill":"Distribusi","judul":"Dari faktur sampai barang tiba","teks":"Barang keluar lewat surat jalan, barang masuk lewat penerimaan. Saat ini {tunggu} faktur belum difakturkan.","tombol":[["Keluar","m_pengiriman-m_pengiriman"],["Masuk","m_penerimaan-m_penerimaan"]]},
    {"kelas":"v2","gen":"niaga/3/scene","art":"laporan","pill":"Akuntansi","judul":"Pembukuan yang rapi","teks":"{akun} akun dan {jurnal} jurnal. Piutang dan laporan dibaca dari data yang sama.","tombol":[["Jurnal","m_jurnal-m_jurnal"],["Penjualan per Pelanggan","lap-pelanggan"]]}
  ],
  "kpi": [
    {"nama":"Jumlah Pelanggan","icon":"person","tb":"kontak","saring":{"kategori":"Pelanggan"}},
    {"nama":"Omzet Kasir","icon":"database","tb":"kasir","jumlah":"#total_ks"},
    {"nama":"Jumlah Faktur","icon":"struk","tb":"penjualan"},
    {"nama":"Total Penjualan","icon":"koin","tb":"penjualan","jumlah":"#total"}
  ],
  "kpi2": [
    {"nama":"Belum Difakturkan","icon":"bel","tunggu":1},
    {"nama":"Piutang Berjalan","icon":"uang","tb":"penjualan","jumlah":"#piutang","saring":{"status":"Faktur"}},
    {"nama":"Utang Berjalan","icon":"dompet","tb":"pembelian","jumlah":"#utang","saring":{"status":"Dipesan"}},
    {"nama":"Sedang Dikirim","icon":"process","tb":"pengiriman","saring":{"status":"Dikirim"}}
  ],
  "bar": {"judul":"Penjualan per Pelanggan (Rp ribu)","tb":"penjualan","per":"pelanggan_id","jumlah":"#total","bagi":1000,"satuan":"ribu"},
  "terbaru": {"tb":"penjualan","tgl":"tgl","kolom":["tgl","nomor","pelanggan_id","#total"]},
  "alur": {"judul":"Satu alur dari transaksi ke pembukuan","teks":"Setiap transaksi dicatat sekali, lalu dipakai oleh surat jalan, penerimaan, laporan, dan dashboard.","langkah":[["Master dan Lokasi","Pelanggan, pemasok, produk, serta gudang dan toko beserta stoknya."],["Transaksi","Jual (termasuk pesanan dan distribusi), beli, dan pembayaran. Kasir untuk penjualan tunai di tempat."],["Distribusi","Keluar lewat surat jalan, masuk lewat penerimaan barang."],["Akuntansi","Jurnal debit dan kredit serta laporan."]]}
};

// Warna aksen per palet. laut = aksen asli aksen.js (navy, biru, emas, langit, hijau, indigo), maka kosong.
// Palet lain: biru dan navy ikut tema (--pColor, --pDarkColor) agar benda ilustrasi hero senada; emas, langit, hijau, indigo dipilih selaras dengan palet.
var appAksenPalet = {
  laut: {},
  hutan:  { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f2c14e", langit: "#4fb3bf", hijau: "#9bd36a", indigo: "#5b6fc9" },
  senja:  { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#fcd34d", langit: "#38a3c4", hijau: "#5aa469", indigo: "#7c5cbf" },
  anggur: { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f4c95d", langit: "#5bb5d9", hijau: "#58b28a", indigo: "#6366d1" },
  batu:   { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f2b544", langit: "#4fa3d1", hijau: "#4fa57a", indigo: "#6b73c9" },
  mawar:  { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f6c453", langit: "#4fb0c6", hijau: "#58b08a", indigo: "#7c6bd6" },
  emas:   { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f7d58b", langit: "#5fb3c9", hijau: "#6a9e5b", indigo: "#6b5b95" }
};
var appAksen = {
  // lapisan: false = tanpa lapisan gelap transparan di atas hero; bulat: false = tanpa bulatan transparan besar.
  // warna dasar hero mengikuti tema (appBeranda.tema.palet): --pColor ke --pDarkColor.
  ilustrasi: { benda: "aksen", latar: ["var(--pColor)", "var(--pDarkColor)"], lapisan: false, bulat: false, kilau: true },
  // latar dari gen.js: pada = "body" atau selector; gen = "b-xxx" (prop) atau "slug/varian/mode" (scene); daftar = bergilir per elemen
  latar: [
    // body: donut chart besar berputar pelan di kanan atas, dan satu kecil di kanan bawah
    { pada: "body", gen: "b-don", ukuran: 380, posisi: { kanan: -120, atas: -120 }, opasitas: 0.14, putar: 160 },
    { pada: "body", gen: "b-don", ukuran: 120, posisi: { kanan: "6%", bawah: "8%" }, opasitas: 0.14 },
    // hero: cincin donut chart di sudut kanan atas (depan: tampil di atas slide)
    { pada: ".lp-slider", gen: "b-don", ukuran: 230, posisi: { kanan: -70, atas: -70 }, opasitas: 0.4, depan: true },
    // kartu angka: bentuk bergilir per kartu
    { pada: ".card.aksen", gen: ["b-gra", "b-don", "b-pie"], ukuran: 40, posisi: { kanan: 14, bawah: 8 }, opasitas: 0.55 }
  ]
};
// pilih warna aksen sesuai palet aktif; palet tidak dikenal = aksen asli
appAksen.warna = appAksenPalet[appBeranda.tema.palet] || {};

var menuData = {
  "rute": { "beranda": "beranda/beranda/1", "dashboard": "beranda/dashboard/1", "profil": "beranda/profil/1", "m_kontak-m_kontak": "m_kontak/m_kontak/1", "m_jenisdiskon-m_jenisdiskon": "m_jenisdiskon/m_jenisdiskon/1", "katalog-katalog": "katalog/katalog/1", "m_kasir-m_kasir": "m_kasir/m_kasir/1", "m_kategori-m_kategori": "m_kategori/m_kategori/1", "m_pembayaran-m_pembayaran": "m_pembayaran/m_pembayaran/1", "m_produk-m_produk": "m_produk/m_produk/1", "m_produkdetail-m_produkdetail": "m_produkdetail/m_produkdetail/1", "m_armada-m_armada": "m_armada/m_armada/1", "m_akun-m_akun": "m_akun/m_akun/1", "m_gudang-m_gudang": "m_gudang/m_gudang/1", "m_toko-m_toko": "m_toko/m_toko/1", "m_penjualan-m_penjualan": "m_penjualan/m_penjualan/1", "m_pembelian-m_pembelian": "m_pembelian/m_pembelian/1", "m_pengiriman-m_pengiriman": "m_pengiriman/m_pengiriman/1", "m_penerimaan-m_penerimaan": "m_penerimaan/m_penerimaan/1", "m_retur-m_retur": "m_retur/m_retur/1", "m_mutasi-m_mutasi": "m_mutasi/m_mutasi/1", "m_jurnal-m_jurnal": "m_jurnal/m_jurnal/1", "lap-bulanan": "lap/bulanan/semua", "lap-pelanggan": "lap/pelanggan/semua", "lap-pembelian": "lap/pembelian/semua", "lap-stok": "lap/stok/1", "lap-jurnal": "lap/jurnal/1", "lap-nersal": "lap/nersal/semua", "lap-jenisakun": "lap/jenisakun/1", "lap-diskonjual": "lap/diskonjual/1", "lap-diskonbeli": "lap/diskonbeli/1", "lap-metodebayar": "lap/metodebayar/1", "lap-distribusi": "lap/distribusi/semua", "lap-kasirbulan": "lap/kasirbulan/semua" },
  "nav": [
    {"id":1,"parent_id":0,"slot":1,"nama":"Beranda","singkat":"Beranda","deskripsi":"","url":"beranda","ikon":"house"},
    {"id":2,"parent_id":0,"slot":2,"nama":"Dashboard","singkat":"Dashboard","deskripsi":"Ringkasan data","url":"dashboard","ikon":"menu"},
    {"id":3,"parent_id":0,"slot":4,"nama":"Data Master","singkat":"Master","deskripsi":"","url":"","ikon":"database"},
    {"id":42,"parent_id":3,"nama":"Kategori","singkat":"Kategori","deskripsi":"Kelompok produk","url":"m_kategori-m_kategori","ikon":""},
    {"id":31,"parent_id":3,"nama":"Diskon","singkat":"Diskon","deskripsi":"Macam-macam diskon","url":"m_jenisdiskon-m_jenisdiskon","ikon":""},
    {"id":7,"parent_id":3,"nama":"Armada","singkat":"Armada","deskripsi":"Kendaraan dan sopir","url":"m_armada-m_armada","ikon":""},
    {"id":30,"parent_id":3,"nama":"Kontak","singkat":"Kontak","deskripsi":"Pelanggan, pemasok, karyawan, bank, dan lainnya","url":"m_kontak-m_kontak","ikon":""},
    {"id":9,"parent_id":0,"slot":4,"nama":"Lokasi","singkat":"Lokasi","deskripsi":"","url":"","ikon":"house"},
    {"id":10,"parent_id":9,"nama":"Gudang","singkat":"Gudang","deskripsi":"Gudang, barang, dan stok","url":"m_gudang-m_gudang","ikon":""},
    {"id":11,"parent_id":9,"nama":"Toko","singkat":"Toko","deskripsi":"Toko, barang, dan stok","url":"m_toko-m_toko","ikon":""},
    {"id":6,"parent_id":9,"nama":"Produk","singkat":"Produk","deskripsi":"Produk, harga jual, stok, dan detail","url":"m_produk-m_produk","ikon":""},
    {"id":46,"parent_id":9,"nama":"Detail Produk","singkat":"Detail","deskripsi":"Kontak dan lokasi tiap produk","url":"m_produkdetail-m_produkdetail","ikon":""},
    {"id":12,"parent_id":0,"slot":4,"nama":"Transaksi","singkat":"Transaksi","deskripsi":"","url":"","ikon":"cart"},
    {"id":13,"parent_id":12,"nama":"Jual","singkat":"Jual","deskripsi":"Faktur, pesanan, distribusi, dan piutang","url":"m_penjualan-m_penjualan","ikon":""},
    {"id":14,"parent_id":12,"nama":"Beli","singkat":"Beli","deskripsi":"Pembelian dari pemasok dan utang","url":"m_pembelian-m_pembelian","ikon":""},
    {"id":44,"parent_id":12,"nama":"Retur","singkat":"Retur","deskripsi":"Retur jual dan retur beli","url":"m_retur-m_retur","ikon":""},
    {"id":36,"parent_id":12,"nama":"Pembayaran","singkat":"Bayar","deskripsi":"Semua pembayaran faktur","url":"m_pembayaran-m_pembayaran","ikon":""},
    {"id":39,"parent_id":0,"slot":3,"nama":"Kasir","singkat":"Kasir","deskripsi":"","url":"","ikon":"cart"},
    {"id":40,"parent_id":39,"nama":"Katalog Kasir","singkat":"Katalog","deskripsi":"Pilih produk, keranjang, dan bayar","url":"katalog-katalog","ikon":""},
    {"id":41,"parent_id":39,"nama":"Kegiatan Kasir","singkat":"Kegiatan","deskripsi":"Kegiatan kasir, jual, beli, keluar, masuk, retur, mutasi","url":"m_kasir-m_kasir","ikon":""},
    {"id":15,"parent_id":0,"slot":4,"nama":"Distribusi","singkat":"Distribusi","deskripsi":"","url":"","ikon":"process"},
    {"id":16,"parent_id":15,"nama":"Keluar","singkat":"Keluar","deskripsi":"Surat jalan dan barang yang dikirim","url":"m_pengiriman-m_pengiriman","ikon":""},
    {"id":17,"parent_id":15,"nama":"Masuk","singkat":"Masuk","deskripsi":"Penerimaan dan barang yang diterima","url":"m_penerimaan-m_penerimaan","ikon":""},
    {"id":45,"parent_id":15,"nama":"Mutasi","singkat":"Mutasi","deskripsi":"Perpindahan barang antar gudang dan toko","url":"m_mutasi-m_mutasi","ikon":""},
    {"id":18,"parent_id":0,"slot":4,"nama":"Akuntansi","singkat":"Akuntansi","deskripsi":"","url":"","ikon":"buku"},
    {"id":8,"parent_id":18,"nama":"Akun","singkat":"Akun","deskripsi":"Bagan akun, mutasi, dan saldo","url":"m_akun-m_akun","ikon":""},
    {"id":19,"parent_id":18,"nama":"Jurnal","singkat":"Jurnal","deskripsi":"Jurnal debit dan kredit","url":"m_jurnal-m_jurnal","ikon":""},
    {"id":25,"parent_id":18,"nama":"Jurnal per Status","singkat":"Per Status","deskripsi":"Draft dan posting","url":"lap-jurnal","ikon":""},
    {"id":28,"parent_id":18,"nama":"Neraca Saldo","singkat":"Neraca Saldo","deskripsi":"Debit, kredit, dan saldo per akun","url":"lap-nersal","ikon":""},
    {"id":29,"parent_id":18,"nama":"Ringkasan per Jenis Akun","singkat":"Per Jenis","deskripsi":"Bahan laba rugi dan neraca","url":"lap-jenisakun","ikon":""},
    {"id":20,"parent_id":0,"slot":4,"nama":"Laporan","singkat":"Laporan","deskripsi":"","url":"","ikon":"chart"},
    {"id":21,"parent_id":20,"nama":"Penjualan per Bulan","singkat":"Per Bulan","deskripsi":"Faktur dan piutang per bulan","url":"lap-bulanan","ikon":""},
    {"id":22,"parent_id":20,"nama":"Penjualan per Pelanggan","singkat":"Pelanggan","deskripsi":"Total, dibayar, dan piutang","url":"lap-pelanggan","ikon":""},
    {"id":23,"parent_id":20,"nama":"Pembelian per Pemasok","singkat":"Pemasok","deskripsi":"Total, dibayar, dan utang","url":"lap-pembelian","ikon":""},
    {"id":32,"parent_id":20,"nama":"Diskon Penjualan per Jenis","singkat":"Diskon Jual","deskripsi":"Pemakaian dan total diskon penjualan","url":"lap-diskonjual","ikon":""},
    {"id":33,"parent_id":20,"nama":"Diskon Pembelian per Jenis","singkat":"Diskon Beli","deskripsi":"Pemakaian dan total diskon pembelian","url":"lap-diskonbeli","ikon":""},
    {"id":37,"parent_id":20,"nama":"Penjualan per Distribusi","singkat":"Distribusi","deskripsi":"Total, dibayar, dan piutang per distribusi","url":"lap-distribusi","ikon":""},
    {"id":38,"parent_id":20,"nama":"Pembayaran per Metode","singkat":"Metode Bayar","deskripsi":"Total pembayaran per metode","url":"lap-metodebayar","ikon":""},
    {"id":43,"parent_id":20,"nama":"Kegiatan Kasir per Bulan","singkat":"Kasir","deskripsi":"Kegiatan dan omzet kasir per bulan","url":"lap-kasirbulan","ikon":""},
    {"id":24,"parent_id":20,"nama":"Stok per Gudang","singkat":"Stok","deskripsi":"Stok tiap gudang","url":"lap-stok","ikon":""},
    {"id":26,"parent_id":0,"slot":5,"nama":"Profil","singkat":"Profil","deskripsi":"Akun dan hak akses","url":"profil","ikon":"person"}
  ]
};
