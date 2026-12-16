export const hwposRilis = {
  nama: 'HW POS',
  namaLengkap: 'HolyWings POS',
  versi: '1.0.0',
  tanggal: '2026-12-16',
  tanggalLabel: '16 Desember 2026',
} as const

export const unduhanWindows = {
  berkas: 'HWPOS-Setup-1.0.0.exe',
  href: '/hwpos/unduhan/HWPOS-Setup-1.0.0.exe',
  ukuranByte: 16801792,
  ukuranLabel: '16 MB',
  sha256: 'c99f2aa3086d9cb87bddae09fbc97c55216eb1a863e5d5f0dda28c70081fbd55',
} as const

export const tangkapanLayar = [
  {
    src: '/hwpos/hwpos-jual.webp',
    alt: 'Layar kasir HW POS tema Emas gelap: kartu barang dengan harga per satuan, stok toko dan gudang, kolom pesanan, dan subtotal',
    caption: 'Layar kasir: barang dicari lewat kode, nama, atau pemindai barcode.',
  },
  {
    src: '/hwpos/hwpos-masuk.webp',
    alt: 'Layar masuk HW POS: daftar pengguna, keypad PIN, dan gambar tablet kasir HW',
    caption: 'Layar masuk: pilih pengguna, lalu isi PIN.',
  },
  {
    src: '/hwpos/hwpos-menu-samping.webp',
    alt: 'Menu samping HW POS berisi Pesanan Baru, Open Bill, Riwayat Penjualan, Biaya, Pelanggan, Karyawan, dan Status Sinkronisasi',
    caption: 'Menu samping kasir, lengkap dengan Cek Harga dan Selesai Shift.',
  },
  {
    src: '/hwpos/hwpos-backoffice.webp',
    alt: 'Back Office HW POS menampilkan Daftar Item dengan kolom kode, barcode, nama, jenis, merek, dan harga',
    caption: 'Back Office: daftar item dengan filter, ekspor, dan kartu stok.',
  },
  {
    src: '/hwpos/hwpos-tema.webp',
    alt: 'Pengaturan HW POS dengan sembilan pilihan tema warna, mode tampilan, dan tampilan katalog',
    caption: 'Sembilan tema warna. Bawaannya Emas dengan mode Gelap.',
  },
  {
    src: '/hwpos/hwpos-terang.webp',
    alt: 'Pengaturan HW POS dalam mode Terang dengan tema Emas',
    caption: 'Mode Terang untuk toko dengan cahaya ruangan yang kuat.',
  },
] as const
