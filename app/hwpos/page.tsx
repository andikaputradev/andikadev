import type { Metadata } from 'next'
import Image from 'next/image'
import {
  ArrowRight,
  DatabaseBackup,
  Download,
  KeyRound,
  Layers,
  Palette,
  ScanBarcode,
  Server,
  Smartphone,
  Store,
  TriangleAlert,
  WifiOff,
} from 'lucide-react'
import { PageHero } from '@/components/page/hero'
import { HeroImage } from '@/components/page/hero-image'
import { CtaBand } from '@/components/page/cta-band'
import { Faq } from '@/components/page/faq'
import { JsonLd } from '@/components/seo/json-ld'
import { CopyButton } from '@/components/copy-button'
import { buildPageGraph, buildPageMetadata, productionAbsoluteUrl, schemaIds, type FaqItem } from '@/lib/seo'
import { contactHref, buildWhatsAppUrl } from '@/lib/contact-services'
import { hwposRilis, tangkapanLayar, unduhanWindows } from '@/lib/hwpos'

export const revalidate = 86400

const path = '/hwpos'
const pageTitle = 'HW POS, aplikasi kasir untuk toko'
const pageDescription =
  'Unduh HW POS 1.0.0 untuk Windows: aplikasi kasir dan back office dengan panduan pemasangan, tangkapan layar, dan sidik jari berkas.'

const faqs: FaqItem[] = [
  {
    question: 'Apakah HW POS bisa dipakai tanpa server?',
    answer:
      'Belum. Setelah dipasang, perangkat harus terdaftar dan disetujui di server HW POS sebelum pengguna bisa masuk. Sesudah itu, penjualan tetap dicatat di perangkat saat internet putus dan dikirim otomatis ketika sambungan kembali.',
  },
  {
    question: 'Kenapa Windows menampilkan peringatan saat pemasang dibuka?',
    answer:
      'Pemasang belum bertanda tangan digital, jadi SmartScreen menampilkan Windows protected your PC. Cocokkan dulu sidik jari SHA-256 berkas dengan yang tertulis di halaman ini. Kalau cocok, pilih More info lalu Run anyway. Tanda tangan digital butuh sertifikat berbayar, dan versi 1.0.0 belum memakainya.',
  },
  {
    question: 'Apakah data kasir hilang kalau saya memasang versi baru?',
    answer:
      'Tidak. Data kasir disimpan di folder data pengguna Windows, terpisah dari folder aplikasi, jadi memasang ulang atau memperbarui aplikasi tidak menghapusnya.',
  },
  {
    question: 'Apakah ada versi Android?',
    answer:
      'APK sudah saya bangun dan ditandatangani, tetapi belum saya bagikan. Android hanya menerima server dengan alamat https, dan HW POS belum punya alamat server publik. APK itu juga belum saya pasang di perangkat Android sungguhan. Versi Android baru saya bagikan setelah alamat server https tersedia.',
  },
  {
    question: 'Printer struk apa yang bisa dipakai?',
    answer:
      'HW POS mencetak lewat printer Windows (mode mentah), printer jaringan dengan alamat IP dan port 9100, dan printer USB di Android. Printer Epson TM-T88IV dan Blueprint BP-R80WD belum saya uji pada alat sungguhan.',
  },
]

export const metadata: Metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path,
  image: '/hwpos/hwpos-og.png',
  keywords: [
    'HW POS',
    'HolyWings POS',
    'Aplikasi Kasir Windows',
    'Aplikasi Kasir Toko',
    'Back Office Toko',
    'Unduh HW POS',
  ],
})

const pageUrl = productionAbsoluteUrl(path)
const baseGraph = buildPageGraph({
  path,
  name: pageTitle,
  description: pageDescription,
  breadcrumbs: [{ name: 'HW POS', path }],
  faqs,
})

const structuredData = {
  ...baseGraph,
  '@graph': [
    { ...baseGraph['@graph'][0], mainEntity: { '@id': `${pageUrl}#software` } },
    ...baseGraph['@graph'].slice(1),
    {
      '@type': 'SoftwareApplication',
      '@id': `${pageUrl}#software`,
      name: hwposRilis.nama,
      alternateName: hwposRilis.namaLengkap,
      description: pageDescription,
      url: pageUrl,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Windows 10, Windows 11',
      softwareVersion: hwposRilis.versi,
      datePublished: hwposRilis.tanggal,
      inLanguage: 'id',
      downloadUrl: productionAbsoluteUrl(unduhanWindows.href),
      image: productionAbsoluteUrl('/hwpos/hwpos-og.png'),
      author: { '@id': schemaIds.person },
    },
  ],
}

const fitur = [
  {
    icon: ScanBarcode,
    title: 'Kasir dengan banyak satuan',
    description:
      'Cari barang lewat kode, nama, atau pemindai barcode. Satu barang bisa dijual dalam beberapa satuan, misalnya kg dan sak, dan stok toko, gudang, serta nomor rak terlihat di kartu barang.',
  },
  {
    icon: Layers,
    title: 'Back Office untuk operasional toko',
    description:
      'Master data, pembelian, penjualan, persediaan, konsinyasi, akuntansi, proses data, laporan, dan pengaturan tersedia dari satu menu Back Office.',
  },
  {
    icon: WifiOff,
    title: 'Tetap jalan saat internet putus',
    description:
      'Penjualan dicatat di perangkat lebih dulu, lalu dikirim ke server lewat antrean sinkronisasi ketika sambungan kembali. Layar Status Sinkronisasi menampilkan antreannya.',
  },
  {
    icon: KeyRound,
    title: 'Pengguna, PIN, dan perangkat terdaftar',
    description:
      'Setiap pengguna masuk dengan PIN dan punya peran: owner, supervisor, kasir, atau frontliner. Hak akses diatur di menu Hak Akses, dan perangkat baru harus disetujui di server dulu.',
  },
  {
    icon: DatabaseBackup,
    title: 'Cadangan dan pemulihan',
    description:
      'Menu Backup dan Restore membuat berkas cadangan berekstensi .hwpos yang dienkripsi dengan kata sandi. Kata sandi yang hilang tidak bisa dipulihkan.',
  },
  {
    icon: Palette,
    title: 'Sembilan tema, tiga mode',
    description:
      'Emas, Oranye, Terakota, Teal, Biru, Hijau, Ungu, Merah, dan Kuning, dengan mode Terang, Gelap, atau Otomatis. Katalog barang bisa tampil sebagai kartu atau daftar.',
  },
]

const configJson = `{
  "apiUrl": "https://alamat-server-anda"
}`

const hashCommand = `Get-FileHash .\\${unduhanWindows.berkas} -Algorithm SHA256`

const batas = [
  'Pemasang belum bertanda tangan digital, jadi Windows menampilkan peringatan SmartScreen.',
  'Pemasang hanya membawa aplikasi kasir. Server API dan database PostgreSQL dipasang terpisah, dan paket server siap pakai belum saya bagikan di halaman ini.',
  'Pemasangan penuh di komputer yang masih bersih belum saya uji. Yang sudah saya jalankan: isi pemasang diekstrak, lalu aplikasi hasil build dibuka untuk masuk, menjual, ganti tema, dan membuka Back Office.',
  'Sambungan dari PC kasir kedua lewat jaringan toko belum saya uji, karena baru satu PC yang tersedia.',
  'Printer Epson TM-T88IV dan Blueprint BP-R80WD belum diuji pada alat sungguhan.',
  'Versi Android belum tersedia.',
]

const galeri = tangkapanLayar.slice(1)

export default function HwposPage() {
  const whatsappUrl = buildWhatsAppUrl(
    'Halo Wahyu Andika Putra, saya ingin bertanya soal pemasangan HW POS untuk toko saya.'
  )

  return (
    <>
      <JsonLd data={structuredData} />

      <PageHero
        eyebrow={{ icon: <Store className="w-4 h-4 text-orange-500" />, label: 'Aplikasi kasir' }}
        title="HW POS"
        accent="Aplikasi kasir dan back office untuk toko"
        actions={
          <>
            <a
              href={unduhanWindows.href}
              download
              className="btn-primary hover:scale-[1.02] transition-all inline-flex group shadow-zinc-900/10 hover:shadow-2xl hover:shadow-zinc-900/20 hover:-translate-y-0.5 text-sm font-medium text-zinc-900 rounded-full py-3 px-6 gap-3 items-center"
            >
              <span className="text-sm font-medium tracking-tight">
                Unduh pemasang Windows ({unduhanWindows.ukuranLabel})
              </span>
              <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </a>
            <a
              href="#panduan"
              className="btn-secondary hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all inline-flex text-sm font-medium rounded-full py-3 px-6 gap-2 items-center text-zinc-700 dark:text-zinc-100"
            >
              <span className="text-sm font-medium tracking-tight">Baca panduan pemasangan</span>
              <ArrowRight className="w-4 h-4 text-zinc-500 dark:text-zinc-300" />
            </a>
          </>
        }
      >
        <p>
          HW POS (HolyWings POS) adalah aplikasi kasir yang saya bangun untuk toko. Versi {hwposRilis.versi} sudah bisa
          diunduh untuk Windows 10 dan 11, lengkap dengan panduan pemasangan di halaman ini.
        </p>
      </PageHero>

      <HeroImage src={tangkapanLayar[0].src} alt={tangkapanLayar[0].alt} />

      <section className="mb-16">
        <div className="max-w-2xl mb-8">
          <h2 className="text-2xl md:text-3xl font-medium text-zinc-900 tracking-tighter mb-3">
            Yang bisa dikerjakan HW POS
          </h2>
          <p className="text-zinc-600 leading-relaxed">
            Semua yang tertulis di sini ada di versi {hwposRilis.versi} dan terlihat pada tangkapan layar di bawah.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {fitur.map((item) => (
            <div
              key={item.title}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-zinc-200/60 shadow-sm"
            >
              <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-500 flex items-center justify-center mb-4">
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 mb-2">{item.title}</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-16">
        <div className="max-w-2xl mb-8">
          <h2 className="text-2xl md:text-3xl font-medium text-zinc-900 tracking-tighter mb-3">Tampilan aplikasi</h2>
          <p className="text-zinc-600 leading-relaxed">
            Tangkapan layar diambil dari aplikasi yang berjalan di Windows. Nama barang dan harga adalah data contoh.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {galeri.map((item, index) => (
            <figure key={item.src} className={index === 2 ? 'md:col-span-2' : undefined}>
              <div className="overflow-hidden rounded-2xl bg-zinc-100 shadow-lg shadow-zinc-900/10 ring-1 ring-white/60">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={1692}
                  height={952}
                  sizes={index === 2 ? '(min-width: 1100px) 1024px, 100vw' : '(min-width: 1100px) 512px, (min-width: 768px) 50vw, 100vw'}
                  className="w-full h-auto"
                />
              </div>
              <figcaption className="mt-3 text-sm text-zinc-600 leading-relaxed">{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="unduh" className="mb-16 scroll-mt-24">
        <div className="max-w-2xl mb-8">
          <h2 className="text-2xl md:text-3xl font-medium text-zinc-900 tracking-tighter mb-3">Unduh HW POS</h2>
          <p className="text-zinc-600 leading-relaxed">
            Versi {hwposRilis.versi}, dirilis {hwposRilis.tanggalLabel}. Saat ini yang tersedia untuk diunduh adalah
            pemasang aplikasi kasir Windows.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-zinc-200/60 shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <Image
                src="/hwpos/hwpos-ikon.webp"
                alt="Ikon aplikasi HW POS"
                width={64}
                height={64}
                className="w-16 h-16 rounded-2xl shadow-md shadow-zinc-900/20"
              />
              <div>
                <h3 className="text-xl font-semibold text-zinc-900">HW POS untuk Windows</h3>
                <p className="text-sm text-zinc-600">Versi {hwposRilis.versi}</p>
              </div>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm mb-6">
              <div>
                <dt className="font-semibold text-zinc-900">Sistem</dt>
                <dd className="text-zinc-600">Windows 10 atau 11, 64-bit</dd>
              </div>
              <div>
                <dt className="font-semibold text-zinc-900">Ukuran</dt>
                <dd className="text-zinc-600">{unduhanWindows.ukuranLabel}</dd>
              </div>
              <div>
                <dt className="font-semibold text-zinc-900">Hak admin</dt>
                <dd className="text-zinc-600">Tidak perlu, terpasang di folder pengguna</dd>
              </div>
              <div>
                <dt className="font-semibold text-zinc-900">Isi</dt>
                <dd className="text-zinc-600">Aplikasi kasir saja, server dipasang terpisah</dd>
              </div>
            </dl>

            <a
              href={unduhanWindows.href}
              download
              className="btn-primary hover:scale-[1.02] transition-all inline-flex group shadow-zinc-900/10 hover:shadow-2xl hover:shadow-zinc-900/20 hover:-translate-y-0.5 text-sm font-medium text-zinc-900 rounded-full py-3 px-6 gap-3 items-center"
            >
              <span className="text-sm font-medium tracking-tight">Unduh {unduhanWindows.berkas}</span>
              <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </a>

            <div className="mt-8 rounded-xl bg-zinc-50 border border-zinc-200/60 p-4">
              <p className="text-sm font-semibold text-zinc-900 mb-2">Sidik jari SHA-256</p>
              <code className="block break-all text-xs text-zinc-700 mb-3">{unduhanWindows.sha256}</code>
              <CopyButton text={unduhanWindows.sha256} label="Salin sidik jari" copiedLabel="Tersalin" />
            </div>
            <p className="mt-4 text-sm text-zinc-600 leading-relaxed">
              Untuk memeriksanya, jalankan perintah ini di PowerShell dari folder tempat berkas tersimpan, lalu
              bandingkan hasilnya dengan sidik jari di atas.
            </p>
            <pre className="mt-3 overflow-x-auto rounded-xl bg-zinc-900 p-4 text-xs text-zinc-100">
              <code>{hashCommand}</code>
            </pre>
          </div>

          <div className="flex flex-col gap-6">
            <div className="bg-zinc-50 rounded-2xl p-6 border border-zinc-200/60">
              <div className="w-10 h-10 rounded-xl bg-zinc-200 text-zinc-700 flex items-center justify-center mb-4">
                <Smartphone className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 mb-2">Android: belum tersedia</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                APK sudah dibangun, tetapi Android hanya menerima server beralamat https dan alamat itu belum ada.
                Saya belum membagikannya supaya Anda tidak mengunduh aplikasi yang tidak bisa tersambung.
              </p>
            </div>
            <div className="bg-zinc-50 rounded-2xl p-6 border border-zinc-200/60">
              <div className="w-10 h-10 rounded-xl bg-zinc-200 text-zinc-700 flex items-center justify-center mb-4">
                <Server className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 mb-2">Paket server: belum dibagikan</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Server dan database dipasang terpisah dari aplikasi kasir. Tanyakan ke saya lewat WhatsApp kalau Anda
                ingin mencoba HW POS di toko Anda.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="panduan" className="mb-16 scroll-mt-24">
        <div className="max-w-2xl mb-8">
          <h2 className="text-2xl md:text-3xl font-medium text-zinc-900 tracking-tighter mb-3">
            Panduan pemasangan di Windows
          </h2>
          <p className="text-zinc-600 leading-relaxed">
            Empat langkah dari berkas unduhan sampai kasir bisa masuk.
          </p>
        </div>

        <ol className="space-y-4 max-w-4xl">
          <li className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-zinc-200/60 shadow-sm">
            <span className="text-xs font-mono font-semibold text-zinc-400 block mb-2">01</span>
            <h3 className="text-lg font-semibold text-zinc-900 mb-2">Pasang aplikasinya</h3>
            <p className="text-sm text-zinc-600 leading-relaxed mb-3">
              Jalankan {unduhanWindows.berkas}. Kalau Windows menampilkan <strong>Windows protected your PC</strong>,
              itu karena pemasang belum bertanda tangan digital. Cocokkan sidik jari berkasnya dulu, lalu pilih{' '}
              <strong>More info</strong> dan <strong>Run anyway</strong>.
            </p>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Pemasang tidak meminta hak admin. Aplikasi terpasang di folder pengguna Anda, dan pintasan HW POS dibuat
              di Desktop dan Start Menu.
            </p>
          </li>

          <li className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-zinc-200/60 shadow-sm">
            <span className="text-xs font-mono font-semibold text-zinc-400 block mb-2">02</span>
            <h3 className="text-lg font-semibold text-zinc-900 mb-2">Arahkan ke server HW POS</h3>
            <p className="text-sm text-zinc-600 leading-relaxed mb-3">
              HW POS memerlukan server HW POS (API dan database PostgreSQL). Tanpa pengaturan tambahan, aplikasi mencari
              server di PC yang sama, yaitu http://127.0.0.1:3000. Kalau server ada di PC lain atau di internet, buat
              berkas <strong>hwpos.config.json</strong> di folder aplikasi, tepat di samping HWPOS.exe:
            </p>
            <pre className="overflow-x-auto rounded-xl bg-zinc-900 p-4 text-xs text-zinc-100 mb-3">
              <code>{configJson}</code>
            </pre>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Isinya hanya alamat server, tanpa jalur tambahan. Alamat http tidak dienkripsi, jadi PIN yang dikirim
              lewat jaringan bisa disadap orang di jaringan yang sama. Pakai https untuk server di internet, dan http
              hanya di jaringan toko Anda sendiri.
            </p>
          </li>

          <li className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-zinc-200/60 shadow-sm">
            <span className="text-xs font-mono font-semibold text-zinc-400 block mb-2">03</span>
            <h3 className="text-lg font-semibold text-zinc-900 mb-2">Daftarkan perangkat</h3>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Buka HW POS lewat pintasan. Layar masuk menampilkan kode perangkat berbentuk XXXX-XXXX dan status
              menunggu persetujuan. Pemilik server menyetujui kode itu di server, lalu Anda menekan{' '}
              <strong>Muat Ulang</strong> di aplikasi.
            </p>
          </li>

          <li className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-zinc-200/60 shadow-sm">
            <span className="text-xs font-mono font-semibold text-zinc-400 block mb-2">04</span>
            <h3 className="text-lg font-semibold text-zinc-900 mb-2">Masuk dan atur toko</h3>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Pilih pengguna, isi PIN, lalu mulai shift. Ganti PIN awal di menu Pengaturan, atur printer di
              Pengaturan lalu Printer, dan pilih tema di Pengaturan Lainnya. Buat cadangan secara rutin lewat Back
              Office, menu Pengaturan, Backup dan Restore, dan simpan salinannya di tempat lain.
            </p>
          </li>
        </ol>
      </section>

      <section className="mb-16">
        <div className="bg-zinc-50 rounded-2xl p-8 border border-zinc-200/60 max-w-4xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-zinc-200 text-zinc-700 flex items-center justify-center">
              <TriangleAlert className="w-4 h-4" />
            </div>
            <h2 className="text-xl font-semibold text-zinc-900">Batas yang perlu Anda tahu sebelum memasang</h2>
          </div>
          <p className="text-sm text-zinc-600 mb-6 leading-relaxed">
            Ini keadaan versi {hwposRilis.versi} per {hwposRilis.tanggalLabel}, termasuk yang belum saya uji.
          </p>
          <ul className="space-y-3">
            {batas.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-zinc-700">
                <TriangleAlert className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Faq id="faq-hwpos" title="Pertanyaan seputar HW POS" faqs={faqs} />

      <CtaBand
        title="Ingin memasang HW POS di toko Anda?"
        body="Ceritakan jenis toko dan jumlah PC kasirnya. Saya jawab apa yang sudah bisa dipakai sekarang dan apa yang belum."
        primary={{
          href: whatsappUrl,
          label: 'Tanya pemasangan lewat WhatsApp',
        }}
        secondary={{
          href: contactHref('aplikasi'),
          label: 'Kirim kebutuhan lewat formulir',
        }}
      />
    </>
  )
}
