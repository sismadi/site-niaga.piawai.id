// niaga.data.js - skema dan data contoh aplikasi Niaga: penjualan, distribusi, akuntansi (helper _T ada di dataset.js kit).
// MODE DEVELOP: data contoh minimal per tabel. Naikkan datasetVersi bila skema berubah.
// Relasi: pelanggan dan pemasok = kontak (kategori). penjualan -> kontak (pelanggan_id), gudang. penjualan <- penjualan_item, diskon_jual, pembayaran (rincian anak). Pesanan dengan pilihan distribusi juga dicatat di penjualan (status Draft = keranjang).
//         pengiriman -> penjualan, armada. jurnal <- jurnal_item (-> akun).
//         pembelian -> kontak (pemasok_id), gudang. produk <- produk_detail (-> kontak, gudang, toko). pembelian <- pembelian_item, pelunasan (rincian anak).
//         distribusi: pengiriman (keluar) <- pengiriman_item; penerimaan (masuk) -> pembelian, gudang, <- penerimaan_item.
//         retur: retur (jual atau beli) <- retur_item. mutasi: perpindahan barang dari gudang ke gudang atau toko <- mutasi_item.
//         lokasi: gudang <- stok_gudang (-> produk), toko <- stok_toko (-> produk); stok tampil sebagai tab di halaman gudang dan toko.
var datasetVersi = "2026-12-20p";

var dataset = {
  // master
  // macam-macam diskon (acuan): Persen = tarif dalam persen, Nominal = potongan rupiah. Nilai rupiah yang dipakai diisi di tab diskon pada faktur atau pembelian.
  jenis_diskon: _T("kode|nama|kelompok:option:Penjualan,Pembelian|tipe:option:Persen,Nominal|nilai:number|keterangan|status:option:Aktif,Nonaktif", [
    ["DSK1", "Diskon Pelanggan Tetap", "Penjualan", "Persen", 5, "Untuk pelanggan langganan", "Aktif"],
    ["DSK2", "Diskon Volume", "Penjualan", "Persen", 3, "Pembelian dalam jumlah besar", "Aktif"],
    ["DSK3", "Diskon Promo Musiman", "Penjualan", "Persen", 10, "Promo hari besar atau musiman", "Aktif"],
    ["DSK4", "Diskon Tunai", "Penjualan", "Persen", 2, "Pelunasan lebih cepat dari jatuh tempo", "Aktif"],
    ["DSK5", "Potongan Harga", "Penjualan", "Nominal", 10000, "Potongan tetap per faktur", "Aktif"],
    ["DSK6", "Diskon Pemasok", "Pembelian", "Persen", 5, "Potongan harga dari pemasok", "Aktif"],
    ["DSK7", "Diskon Tunai Pembelian", "Pembelian", "Persen", 2, "Bayar lebih cepat dari jatuh tempo", "Aktif"]]),
  // kontak: satu buku alamat untuk pelanggan, pemasok, karyawan, bank, dan pihak lain (kategori). Sopir ada di armada.
  kontak: _T("kode|nama|kategori:option:Pelanggan,Pemasok,Karyawan,Bank,Lainnya|telepon|email|kota|status:option:Aktif,Nonaktif", [
    ["PLG1", "Toko Makmur", "Pelanggan", "0812-0000-2001", "", "Bandung", "Aktif"],
    ["PLG2", "CV Sinar Jaya", "Pelanggan", "0812-0000-2002", "", "Cimahi", "Aktif"],
    ["PMS1", "PT Sumber Pangan", "Pemasok", "0812-0000-3001", "", "Bandung", "Aktif"],
    ["PMS2", "CV Tani Makmur", "Pemasok", "0812-0000-3002", "", "Garut", "Aktif"],
    ["KTK1", "Nama Petugas", "Karyawan", "0812-0000-1001", "niaga@example.com", "Bandung", "Aktif"],
    ["KTK2", "Bank Contoh", "Bank", "022-0000-5001", "cs@bankcontoh.example.com", "Bandung", "Aktif"]]),
  // kategori produk: dipakai chip di katalog kasir dan kolom kategori produk
  kategori: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["K01", "Sembako", "Aktif"], ["K02", "Minuman", "Aktif"], ["K03", "Makanan", "Aktif"],
    ["K04", "Kebutuhan Rumah", "Aktif"], ["K05", "Jasa", "Aktif"]]),
  // produk: "Jasa" (JSA1) untuk ongkos kirim yang dimasukkan sebagai barang di rincian penjualan
  produk: _T("kode|nama|kategori_id:ref:kategori|satuan|harga:rp|status:option:Aktif,Nonaktif", [
    ["PRD1", "Beras 5 kg", 1, "karung", 68000, "Aktif"],
    ["PRD2", "Minyak Goreng 2 L", 1, "botol", 38000, "Aktif"],
    ["PRD3", "Gula Pasir 1 kg", 1, "kg", 16000, "Aktif"],
    ["PRD4", "Teh Celup 25 pcs", 2, "kotak", 9500, "Aktif"],
    ["JSA1", "Ongkos Kirim", 5, "kali", 15000, "Aktif"]]),
  // detail produk: kontak (pemasok atau pihak lain) dan lokasi (gudang atau toko; 0 = kosong) tiap produk. Dibuka dari drawer Produk (Detail) atau drawer Kontak (Detail Produk).
  produk_detail: _T("produk_id:ref:produk|kontak_id:ref:kontak|gudang_id:ref:gudang|toko_id:ref:toko", [
    [1, 3, 1, 0], [2, 4, 2, 1]], "Detail produk"),
  gudang: _T("kode|nama|kota|status:option:Aktif,Nonaktif", [
    ["GDG1", "Gudang Pusat", "Bandung", "Aktif"],
    ["GDG2", "Gudang Cabang", "Cimahi", "Aktif"]]),
  toko: _T("kode|nama|kota|status:option:Aktif,Nonaktif", [
    ["TKO1", "Toko Pusat", "Bandung", "Aktif"],
    ["TKO2", "Toko Cimahi", "Cimahi", "Aktif"]]),
  armada: _T("kode|nama|sopir|status:option:Aktif,Nonaktif", [
    ["ARM1", "D 1234 AB", "Asep", "Aktif"],
    ["ARM2", "D 5678 CD", "Deni", "Aktif"]]),
  akun: _T("kode|nama|jenis:option:Aset,Kewajiban,Modal,Pendapatan,Beban|status:option:Aktif,Nonaktif", [
    ["1-100", "Kas", "Aset", "Aktif"],
    ["1-200", "Piutang Usaha", "Aset", "Aktif"],
    ["4-100", "Penjualan", "Pendapatan", "Aktif"],
    ["1-300", "Persediaan", "Aset", "Aktif"],
    ["2-100", "Utang Usaha", "Kewajiban", "Aktif"],
    ["3-100", "Modal Pemilik", "Modal", "Aktif"],
    ["5-100", "Beban Gaji", "Beban", "Aktif"],
    ["4-200", "Diskon Penjualan", "Pendapatan", "Aktif"]]),

  // stok per lokasi (diisi manual; belum berkurang otomatis dari penjualan). Rincian anak: tampil sebagai tab di gudang dan toko.
  stok_gudang: _T("gudang_id:ref:gudang|produk_id:ref:produk|stok:number", [
    [1, 1, 120], [1, 2, 60], [2, 2, 80]], "Stok gudang"),
  stok_toko: _T("toko_id:ref:toko|produk_id:ref:produk|stok:number", [
    [1, 1, 25], [1, 2, 18], [2, 1, 10]], "Stok toko"),

  // penjualan: alur Draft > Faktur > Lunas; rincian dan pembayaran di tabel anak.
  // Draft berfungsi sebagai keranjang pesanan. distribusi dan alamat mencatat cara barang sampai ke pelanggan (pengiriman nyata dibuat di Distribusi > Keluar).
  penjualan: _T("nomor|tgl:date|pelanggan_id:ref:kontak|gudang_id:ref:gudang|distribusi:option:Ambil di Toko,Ambil di Gudang,Kirim Armada Sendiri,Kirim Ekspedisi|alamat|status:option:Draft,Faktur,Lunas", [
    ["FK-001/2026", "2026-12-01", 1, 1, "Kirim Armada Sendiri", "Jl. Merdeka No. 1, Bandung", "Lunas"],
    ["FK-002/2026", "2026-12-10", 2, 2, "Kirim Armada Sendiri", "Jl. Raya Cimahi No. 5, Cimahi", "Faktur"],
    ["FK-003/2026", "2026-12-17", 1, 1, "Ambil di Gudang", "", "Lunas"],
    ["FK-004/2026", "2026-12-18", 2, 2, "Kirim Armada Sendiri", "Jl. Contoh No. 8, Cimahi", "Faktur"],
    ["FK-005/2026", "2026-12-20", 1, 1, "Ambil di Toko", "", "Draft"]]),
  // ongkos kirim dimasukkan sebagai barang jasa (JSA1)
  penjualan_item: _T("penjualan_id:ref:penjualan|produk_id:ref:produk|jumlah:number|harga:rp", [
    [1, 1, 10, 68000], [2, 2, 5, 38000],
    [3, 1, 4, 68000], [3, 2, 2, 38000],
    [4, 1, 10, 68000], [4, 3, 5, 16000], [4, 5, 1, 15000],
    [5, 4, 6, 9500]], "Rincian penjualan"),
  pembayaran: _T("penjualan_id:ref:penjualan|tgl:date|metode:option:Tunai,Transfer,QRIS,Kartu Debit,E-Wallet|jumlah:rp", [
    [1, "2026-12-03", "Transfer", 680000], [2, "2026-12-12", "Tunai", 50000],
    [3, "2026-12-17", "Tunai", 348000], [4, "2026-12-18", "Transfer", 300000]], "Pembayaran penjualan"),
  // diskon per faktur: jenis diskon dan jumlah rupiahnya (tab diskon di halaman penjualan)
  diskon_jual: _T("penjualan_id:ref:penjualan|jenis_diskon_id:ref:jenis_diskon|jumlah:rp", [
    [2, 5, 10000]], "Diskon penjualan"),

  // kegiatan kasir: catatan semua kegiatan dari keranjang Katalog Kasir (katalog.js). Kegiatan Kasir = penjualan eceran (rincian di kasir_item); kegiatan lain (Jual, Beli, Keluar, Masuk, Retur, Mutasi) tercatat satu baris berisi nomor dokumen dan ringkasan, rinciannya ada di tabel kegiatannya. Induk wajib punya nomor, tgl, nama, metode, bayar, status; alur Draft > Dibayar > Selesai
  kasir: _T("nomor|tgl:date|kegiatan:option:Kasir,Jual,Beli,Keluar,Masuk,Retur,Mutasi|nama|metode:option:Tunai,QRIS,Transfer|bayar:rp|status:option:Draft,Dibayar,Selesai|ringkasan", [
    ["KS-001/2026", "2026-12-19", "Kasir", "Pelanggan umum", "Tunai", 100000, "Selesai", "3 barang, Rp 100.000"],
    ["KS-002/2026", "2026-12-20", "Kasir", "Pelanggan umum", "QRIS", 57000, "Selesai", "3 barang, Rp 57.000"]]),
  kasir_item: _T("kasir_id:ref:kasir|produk_id:ref:produk|jumlah:number|harga:rp", [
    [1, 1, 1, 68000], [1, 3, 2, 16000], [2, 4, 2, 9500], [2, 2, 1, 38000]], "Rincian kasir"),

  // pembelian: alur Draft > Dipesan > Lunas; rincian dan pelunasan di tabel anak
  pembelian: _T("nomor|tgl:date|pemasok_id:ref:kontak|gudang_id:ref:gudang|status:option:Draft,Dipesan,Lunas", [
    ["PB-001/2026", "2026-12-04", 3, 1, "Lunas"],
    ["PB-002/2026", "2026-12-13", 4, 2, "Dipesan"]]),
  pembelian_item: _T("pembelian_id:ref:pembelian|produk_id:ref:produk|jumlah:number|harga:rp", [
    [1, 1, 100, 60000], [2, 2, 60, 32000]], "Rincian pembelian"),
  pelunasan: _T("pembelian_id:ref:pembelian|tgl:date|metode:option:Tunai,Transfer|jumlah:rp", [
    [1, "2026-12-05", "Transfer", 6000000], [2, "2026-12-14", "Transfer", 500000]], "Pelunasan pembelian"),
  // diskon per pembelian: potongan dari pemasok (tab diskon di halaman pembelian)
  diskon_beli: _T("pembelian_id:ref:pembelian|jenis_diskon_id:ref:jenis_diskon|jumlah:rp", [
    [2, 7, 20000]], "Diskon pembelian"),

  // distribusi keluar: surat jalan dari penjualan, alur Disiapkan > Dikirim > Tiba; barang yang dikirim di tab anak
  pengiriman: _T("nomor|tgl:date|penjualan_id:ref:penjualan|armada_id:ref:armada|tujuan|status:option:Disiapkan,Dikirim,Tiba", [
    ["SJ-001/2026", "2026-12-02", 1, 1, "Jl. Merdeka No. 1, Bandung", "Tiba"],
    ["SJ-002/2026", "2026-12-11", 2, 2, "Jl. Raya Cimahi No. 5, Cimahi", "Dikirim"]]),
  pengiriman_item: _T("pengiriman_id:ref:pengiriman|produk_id:ref:produk|jumlah:number", [
    [1, 1, 10], [2, 2, 5]], "Barang keluar"),

  // distribusi masuk: penerimaan barang dari pembelian, alur Dalam Perjalanan > Diterima; barang yang diterima di tab anak
  penerimaan: _T("nomor|tgl:date|pembelian_id:ref:pembelian|gudang_id:ref:gudang|status:option:Dalam Perjalanan,Diterima", [
    ["TM-001/2026", "2026-12-06", 1, 1, "Diterima"],
    ["TM-002/2026", "2026-12-15", 2, 2, "Dalam Perjalanan"]]),
  penerimaan_item: _T("penerimaan_id:ref:penerimaan|produk_id:ref:produk|jumlah:number", [
    [1, 1, 100], [2, 2, 60]], "Barang masuk"),

  // retur: barang dikembalikan; jenis Retur Jual (dari pelanggan) atau Retur Beli (ke pemasok); rujukan = nomor faktur atau pembelian asal. Alur Draft > Diproses > Selesai
  retur: _T("nomor|tgl:date|jenis:option:Retur Jual,Retur Beli|rujukan|gudang_id:ref:gudang|alasan|status:option:Draft,Diproses,Selesai", [
    ["RT-001/2026", "2026-12-14", "Retur Jual", "FK-001/2026", 1, "Kemasan rusak", "Selesai"],
    ["RT-002/2026", "2026-12-16", "Retur Beli", "PB-001/2026", 1, "Barang tidak sesuai pesanan", "Diproses"]]),
  retur_item: _T("retur_id:ref:retur|produk_id:ref:produk|jumlah:number|harga:rp", [
    [1, 1, 1, 68000], [2, 1, 5, 60000]], "Barang retur"),

  // mutasi: perpindahan barang dari gudang asal ke gudang lain atau ke toko (isi salah satu tujuan; 0 = kosong). Alur Draft > Dikirim > Diterima
  mutasi: _T("nomor|tgl:date|dari_id:ref:gudang|ke_gudang_id:ref:gudang|ke_toko_id:ref:toko|status:option:Draft,Dikirim,Diterima", [
    ["MT-001/2026", "2026-12-08", 1, 2, 0, "Diterima"],
    ["MT-002/2026", "2026-12-19", 1, 0, 1, "Dikirim"]]),
  mutasi_item: _T("mutasi_id:ref:mutasi|produk_id:ref:produk|jumlah:number", [
    [1, 2, 20], [2, 1, 10]], "Barang mutasi"),

  // akuntansi: jurnal berpasangan debit dan kredit
  jurnal: _T("nomor|tgl:date|nama|status:option:Draft,Posting", [
    ["JU-001/2026", "2026-12-03", "Pelunasan FK-001/2026", "Posting"],
    ["JU-002/2026", "2026-12-10", "Faktur FK-002/2026", "Draft"],
    ["JU-003/2026", "2026-12-06", "Pembelian PB-002/2026 (belum dibayar, setelah diskon)", "Posting"],
    ["JU-004/2026", "2026-12-01", "Setoran modal pemilik", "Posting"],
    ["JU-005/2026", "2026-12-20", "Beban gaji Desember", "Posting"]]),
  jurnal_item: _T("jurnal_id:ref:jurnal|akun_id:ref:akun|debit:rp|kredit:rp", [
    [1, 1, 680000, 0], [1, 2, 0, 680000], [2, 2, 180000, 0], [2, 3, 0, 190000], [2, 8, 10000, 0],
    [3, 4, 1900000, 0], [3, 5, 0, 1900000],
    [4, 1, 5000000, 0], [4, 6, 0, 5000000],
    [5, 7, 400000, 0], [5, 1, 0, 400000]], "Baris jurnal")
};
