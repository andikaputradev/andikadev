# Data Gap

Berkas ini mencatat kebutuhan data, asumsi operasional, atau informasi yang belum tersedia secara lengkap di `docs/fakta-resmi.md`. Sesuai aturan proyek andikadev.com, dilarang keras mengarang atau mengasumsikan klien, testimoni, angka statistik, tahun pengalaman, sertifikasi, penghargaan, daftar harga, durasi pengerjaan, atau jaminan hasil. Jika ada bagian situs yang membutuhkan data yang belum tercantum, bagian tersebut disederhanakan atau ditiadakan, dan kebutuhannya didokumentasikan di sini untuk diverifikasi oleh pemilik.

## Status Konfirmasi Data Resmi

- Nama merek: "Andika Putra Dev" telah dikonfirmasi langsung oleh pemilik.
- Proyek resmi: 13 proyek (Akademi Crypto, Atlas Super Club, Tub Daniswara, PLD Learn, Fake GPS, Media Pembelajaran Jarkom, Modern Javanese Digital Wedding Platform, ChainSec Auditor, Atlas Library, FlowVault, PhantomDrop, AXA Social House, Wedding Invitation Platform) telah diberikan oleh pemilik dan dicatat di `docs/fakta-resmi.md`.
- Stack teknologi: 6 rumpun teknologi (Protocol dan sistem, Smart contract dan Web3, Rekayasa keamanan, Infrastruktur, Lapisan aplikasi, Riset dan analitik) telah dicatat di `docs/fakta-resmi.md`.

## Asumsi Operasional dan Klaim yang Memerlukan Verifikasi Pemilik

- **[Asumsi] Cakupan pelanggan seluruh Indonesia**: Posisi geografis resmi pengembang adalah Wonosobo dan Semarang, Jawa Tengah. Penyebutan kemampuan melayani klien dari seluruh wilayah Indonesia berstatus `[Asumsi]` sampai dikonfirmasi langsung oleh pemilik secara tertulis.
- **[Asumsi] Empat langkah cara kerja**: Empat tahapan kerja yang ditampilkan di beranda (1. Konsultasi kebutuhan, 2. Penawaran dan ruang lingkup, 3. Pengerjaan bertahap dengan tinjauan, 4. Serah terima dan dukungan) dirumuskan berdasarkan praktik rekayasa perangkat lunak umum. Pemilik perlu meninjau dan mengonfirmasi apakah alur ini sudah mencerminkan alur kerja operasional yang sebenarnya.
- **[Klaim Verifikasi] H1 Jasa upload aplikasi ke Play Store tanpa closed testing 14 hari**: H1 varian A ini wajib diverifikasi oleh pemilik mengenai metode teknis pelaksanaan (misalnya apakah memanfaatkan akun konsol organisasi, akun sebelum regulasi November 2023, atau mekanisme pengujian terkelola) agar tetap mematuhi Google Play Developer Policy.
- **[Klaim Verifikasi] Metodologi tinjauan keamanan siber berbasis OWASP ASVS**: Pemilik perlu memverifikasi kesiapan checklist instrumen dan batasan level verifikasi ASVS (Level 1, 2, atau 3) yang dapat disediakan untuk klien.
- **[Klaim Verifikasi] Pengujian smart contract Web3 (Fuzz dan Invariant testing)**: Pemilik perlu memverifikasi kakas yang digunakan dalam alur kerja (misalnya Foundry, Slither, Echidna) saat menerima pesanan klien.
- **[Formulasi Netral Stack Teknologi Halaman Layanan]**: Seluruh halaman layanan menggunakan frasa netral ("teknologi dipilih sesuai kebutuhan proyek") dan tidak menyebut stack teknologi di luar yang tercantum di `docs/fakta-resmi.md`.

## Catatan Kebutuhan Data Tambahan

1. **Pengalaman kerja dan riwayat karier formal**: Belum ada data riwayat perusahaan, posisi formal, atau tahun pengalaman di `docs/fakta-resmi.md`. Bagian pengalaman di halaman `/tentang` disajikan berbasis keahlian teknologi dan proyek nyata tanpa mengarang riwayat karier formal.
2. **Riwayat pendidikan formal**: Belum ada data pendidikan formal (sekolah atau perguruan tinggi) di fakta resmi. Dilarang mencantumkan gelar sarjana atau sertifikasi apa pun.
3. **Nilai kerja dan metodologi spesifik**: Dibutuhkan arahan prinsip atau etos kerja personal dari pemilik jika ingin menampilkan kutipan nilai kerja khusus.
4. **Tautan repositori dan live demo proyek**: Perlu verifikasi tautan publik GitHub (apakah repositori bersifat publik atau privat) serta URL aplikasi live untuk masing-masing dari 13 proyek sebelum ditampilkan sebagai tautan yang dapat diklik pengunjung.
5. **Daftar harga dan estimasi durasi**: Situs tidak menampilkan angka tarif, paket harga, atau estimasi waktu pengerjaan karena belum ada ketentuan baku dari pemilik. Semua penawaran diarahkan melalui konsultasi langsung.
6. **Verifikasi tautan profil media sosial**: URL media sosial selain yang ditulis lengkap dibentuk dari handle (misalnya https://instagram.com/andikaputradev). Pemilik perlu memverifikasi tiap URL sebelum dimasukkan ke dalam properti sameAs JSON-LD.
7. **HW POS: lisensi, harga, dan syarat pemakaian**: Halaman `/hwpos` tidak menyebut harga, lisensi, atau apakah aplikasi gratis, karena belum ada ketentuan dari pemilik. Pemilik perlu menetapkan syarat pemakaian sebelum tautan unduhan disebarkan luas.
8. **HW POS: tawaran bantuan pemasangan**: Tombol "Tanya pemasangan lewat WhatsApp" hanya membuka percakapan untuk bertanya. Halaman tidak menjanjikan layanan pemasangan berbayar atau gratis. Pemilik perlu memverifikasi apakah layanan pemasangan server ke toko ingin ditawarkan secara terbuka.
9. **HW POS: paket server dan APK Android**: Paket server (`release-hwpos-1.0.0.tar.gz`) sengaja tidak dipublikasikan karena berisi source map yang memuat kode sumber API. APK Android sengaja tidak dipublikasikan karena alamat servernya masih `http://127.0.0.1:3000`. Keduanya baru dibagikan atas keputusan pemilik.
10. **HW POS: tanda tangan digital Windows**: Pemasang belum bertanda tangan, sehingga SmartScreen menampilkan peringatan. Menghilangkannya membutuhkan sertifikat tanda tangan kode berbayar.
