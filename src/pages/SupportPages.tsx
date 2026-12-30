import { ArrowLeft, Mail, ShieldCheck } from 'lucide-react';
import { CONTACT_INFO, RELEASE_INFO } from '../config/release';

export type AppRoute =
  | '/'
  | '/privacy-policy'
  | '/disclaimer'
  | '/terms'
  | '/about';

export function normalizeRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  switch (clean) {
    case '/privacy-policy':
    case '/disclaimer':
    case '/terms':
    case '/about':
      return clean;
    default:
      return '/';
  }
}

interface SupportPagesProps {
  route: Exclude<AppRoute, '/'>;
  onNavigate: (path: AppRoute) => void;
  onOpenContact: () => void;
}

const SUB_NAV: { label: string; path: Exclude<AppRoute, '/'> }[] = [
  { label: 'Tentang', path: '/about' },
  { label: 'Kebijakan Privasi', path: '/privacy-policy' },
  { label: 'Sanggahan', path: '/disclaimer' },
  { label: 'Syarat & Ketentuan', path: '/terms' },
];

interface SectionBlock {
  number: string;
  title: string;
  paragraphs: string[];
}

interface PageData {
  badge: string;
  title: string;
  summary?: string[];
  sections: SectionBlock[];
}

const PAGES: Record<Exclude<AppRoute, '/'>, PageData> = {
  '/privacy-policy': {
    badge: 'Privasi & Perlindungan Data',
    title: 'Kebijakan Privasi',
    summary: [
      'Seluruh catatan keuangan di aplikasi Android Niteni disimpan 100% lokal di perangkatmu tanpa login, tanpa akun, dan tanpa unggahan ke server.',
      'Situs niteni.tinulung.id tidak menggunakan cookie pelacak iklan maupun layanan analitik pihak ketiga.',
      'Dukungan sukarela melalui fitur Traktir Cilok menghasilkan kode QRIS secara lokal langsung di peramban.',
    ],
    sections: [
      {
        number: '01',
        title: 'Prinsip Utama Privasi di Niteni',
        paragraphs: [
          'Niteni dibangun dengan pendekatan Privacy-by-Design yang selaras dengan semangat Undang-Undang Pelindungan Data Pribadi (UU PDP). Kami percaya catatan pemasukan, pengeluaran, dan saldo pribadi sepenuhnya adalah milikmu.',
          'Karena itu, kami merancang aplikasi agar dapat bekerja penuh secara offline tanpa meminta akses ke akun email, nomor telepon, maupun penyimpanan cloud eksternal.',
        ],
      },
      {
        number: '02',
        title: 'Penyimpanan Lokal di Perangkat Android',
        paragraphs: [
          'Semua data transaksi, kategori, catatan harian, dan preferensi tampilan tersimpan langsung di penyimpanan internal perangkat Android milikmu. Tim Tinulung tidak memiliki akses untuk membaca, menyalin, atau memulihkan isi catatan tersebut.',
          'Apabila kamu menghapus data aplikasi atau mencopot pemasangan Niteni, seluruh data lokal tersebut juga akan terhapus dari perangkat.',
        ],
      },
      {
        number: '03',
        title: 'Situs Web & Tanpa Pelacak Iklan',
        paragraphs: [
          'Halaman resmi niteni.tinulung.id tidak menanamkan iklan, piksel pemasaran, atau cookie pelacak lintas situs. Kamu dapat membaca informasi aplikasi dan mengunduh file instalasi tanpa profil pelacakan.',
        ],
      },
      {
        number: '04',
        title: 'Dukungan Sukarela (Traktir Cilok / QRIS)',
        paragraphs: [
          'Nominal yang kamu pilih pada jendela Traktir Cilok hanya digunakan di dalam peramban untuk membentuk string QRIS dinamis secara lokal. Kami tidak menyimpan riwayat nominal pilihanmu di situs ini.',
          'Transaksi pembayaran diproses langsung oleh aplikasi bank atau dompet digital pilihanmu sesuai kebijakan privasi penyedia pembayaran terkait.',
        ],
      },
      {
        number: '05',
        title: 'Hak Pengguna & Pertanyaan Privasi',
        paragraphs: [
          'Karena Niteni tidak mengumpulkan data pribadi ke server kami, kendali penuh atas data berada di perangkatmu sendiri. Jika kamu memiliki pertanyaan mengenai kebijakan ini, silakan hubungi kami melalui jendela Kontak & Masukan.',
        ],
      },
    ],
  },
  '/disclaimer': {
    badge: 'Pemberitahuan Hukum',
    title: 'Sanggahan (Disclaimer)',
    summary: [
      'Niteni adalah alat bantu pencatatan keuangan pribadi untuk memudahkan pengamatan arus kas harian dan bulanan.',
      'Aplikasi ini bukan pengganti nasihat keuangan, pajak, audit, akuntansi, maupun konsultasi hukum profesional.',
      'Pastikan selalu mengunduh file instalasi APK hanya dari situs resmi niteni.tinulung.id atau repositori GitHub resmi (github.com/KholifAl/niteni-releases).',
    ],
    sections: [
      {
        number: '01',
        title: 'Akurasi Catatan & Verifikasi Mandiri',
        paragraphs: [
          'Ringkasan saldo, proporsi kategori, dan rata-rata harian dihitung otomatis berdasarkan data yang kamu masukkan sendiri. Pastikan untuk selalu memverifikasi nominal penting sebelum mengambil keputusan keuangan atau bisnis.',
        ],
      },
      {
        number: '02',
        title: 'Bukan Nasihat Keuangan atau Profesional',
        paragraphs: [
          'Seluruh informasi, tampilan analisis, dan konten pada aplikasi maupun situs Niteni bersifat informatif untuk kebutuhan pencatatan pribadi dan tidak dapat dianggap sebagai saran investasi, pajak, audit, atau hukum resmi.',
        ],
      },
      {
        number: '03',
        title: 'Tanggung Jawab Cadangan Data & Sumber Unduhan',
        paragraphs: [
          'Karena seluruh data disimpan secara lokal di perangkatmu, pengguna bertanggung jawab menjaga keamanan perangkat serta mencadangkan catatan penting apabila diperlukan sebelum mengganti atau mereset ponsel.',
          'Tim Tinulung tidak bertanggung jawab atas modifikasi file APK yang diunduh dari sumber pihak ketiga di luar niteni.tinulung.id atau repositori resmi github.com/KholifAl/niteni-releases.',
        ],
      },
      {
        number: '04',
        title: 'Layanan Sebagaimana Adanya ("As-Is")',
        paragraphs: [
          'Niteni disediakan secara gratis dan "sebagaimana adanya" tanpa jaminan tersurat maupun tersirat bahwa aplikasi akan selalu bebas dari kendala teknis di setiap tipe perangkat Android.',
        ],
      },
    ],
  },
  '/terms': {
    badge: 'Ketentuan Layanan',
    title: 'Syarat & Ketentuan',
    summary: [
      'Niteni dapat digunakan secara gratis untuk keperluan pencatatan keuangan pribadi dan harian.',
      'Data yang kamu catat tetap sepenuhnya menjadi milikmu; desain, kode, dan identitas merek Niteni merupakan milik Tim Tinulung.',
      'Dukungan melalui Traktir Cilok / Patungan Server bersifat murni sukarela dan tidak mengikat.',
    ],
    sections: [
      {
        number: '01',
        title: 'Penggunaan Aplikasi yang Wajar',
        paragraphs: [
          'Dengan menggunakan situs niteni.tinulung.id maupun aplikasi Niteni, kamu setuju untuk memanfaatkannya secara wajar dan tidak melakukan tindakan yang mengganggu ketersediaan situs, memodifikasi file instalasi secara tidak sah, atau menyalahgunakan identitas merek Niteni.',
        ],
      },
      {
        number: '02',
        title: 'Kepemilikan Data & Hak Kekayaan Intelektual',
        paragraphs: [
          'Seluruh catatan keuangan yang kamu input di dalam aplikasi adalah hak milikmu sepenuhnya. Sementara itu, logo, maskot, antarmuka, nama Niteni, serta perangkat lunak situs ini dikelola oleh Tim Tinulung sebagai bagian dari ekosistem tinulung.id.',
        ],
      },
      {
        number: '03',
        title: 'Dukungan Sukarela (Traktir Cilok)',
        paragraphs: [
          'Fitur Traktir Cilok / Patungan Server disediakan bagi pengguna yang ingin mengapresiasi pengembangan Niteni secara sukarela. Dukungan tersebut bersifat tidak mengikat, tidak wajib, dan tidak mempengaruhi akses gratis ke fitur aplikasi.',
        ],
      },
      {
        number: '04',
        title: 'Perubahan Ketentuan',
        paragraphs: [
          'Tim Tinulung dapat memperbarui Syarat & Ketentuan ini dari waktu ke waktu seiring perkembangan fitur aplikasi. Tanggal pembaruan terbaru selalu dicantumkan di bagian atas halaman ini.',
        ],
      },
    ],
  },
  '/about': {
    badge: 'Tentang Kami',
    title: 'Tentang Niteni',
    sections: [
      {
        number: '01',
        title: 'Makna di Balik Nama Niteni',
        paragraphs: [
          'Dalam bahasa Jawa, "niteni" berarti memperhatikan, mengamati, dan mengenali pola dengan saksama. Filosofi itu menjadi dasar aplikasi ini: membantumu mengenali kebiasaan belanja dan arus kas pribadi tanpa antarmuka yang rumit.',
          'Niteni dikembangkan oleh Tim Tinulung sebagai bagian dari ekosistem tinulung.id — kumpulan alat bantu digital sederhana, gratis, dan menghargai privasi pengguna Indonesia.',
        ],
      },
      {
        number: '02',
        title: 'Dirancang Ringkas, Privat, & Tanpa Iklan',
        paragraphs: [
          'Kami percaya aplikasi pencatat keuangan harian seharusnya langsung siap pakai begitu dibuka. Karena itu, Niteni hadir dengan tiga menu utama — Beranda, Rencana, dan Analisis — lengkap dengan mode privasi untuk menyembunyikan nominal, tanpa perlu buat akun, tanpa iklan pop-up, dan data tersimpan lokal di HP Android.',
        ],
      },
      {
        number: '03',
        title: 'Kemandirian & Saluran Komunikasi',
        paragraphs: [
          'Pengembangan Niteni berjalan secara mandiri dengan dukungan sukarela dari pengguna melalui program Traktir Cilok / Patungan Server. Masukan fitur, laporan kendala, maupun pertanyaan kerja sama selalu kami sambut melalui menu Kontak.',
        ],
      },
    ],
  },
};

export function SupportPages({ route, onNavigate, onOpenContact }: SupportPagesProps) {
  const data = PAGES[route];

  return (
    <section className="mx-auto max-w-4xl px-4 pt-8 pb-20 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-maroon-700/18 bg-white px-4 py-2 text-xs font-bold text-maroon-900 transition-colors hover:bg-rose-50 sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Beranda</span>
        </button>

        <nav
          aria-label="Navigasi halaman pendukung"
          className="flex flex-wrap items-center gap-1.5"
        >
          {SUB_NAV.map((item) => {
            const active = item.path === route;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => onNavigate(item.path)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-maroon-800 text-white'
                    : 'bg-white/80 text-ink-muted ring-1 ring-maroon-700/12 hover:bg-rose-50 hover:text-maroon-800'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      <article className="mt-8 rounded-[28px] border border-maroon-700/10 bg-white/90 p-6 shadow-[0_18px_48px_-28px_rgba(74,9,27,0.22)] backdrop-blur-md sm:p-10">
        <div className="border-b border-maroon-700/10 pb-6">
          <div className="text-xs font-extrabold tracking-wide text-maroon-700 uppercase">
            {data.badge}
          </div>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {data.title}
          </h1>
          <p className="mt-2 text-xs font-medium text-ink-subtle sm:text-sm">
            Diperbarui: {CONTACT_INFO.updatedLegalDate} · Pengelola: {CONTACT_INFO.managerName} (
            {RELEASE_INFO.domain})
          </p>
        </div>

        {data.summary && (
          <div className="mt-6 rounded-2xl border border-maroon-700/12 bg-rose-50/60 p-5">
            <div className="flex items-center gap-2 text-xs font-extrabold tracking-wide text-maroon-900 uppercase">
              <ShieldCheck className="h-4 w-4 text-maroon-700" />
              <span>Intisari Singkat</span>
            </div>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-muted">
              {data.summary.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-maroon-700"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 space-y-8">
          {data.sections.map((section) => (
            <section key={section.number}>
              <div className="flex items-baseline gap-3">
                <span className="text-sm font-extrabold tabular-nums text-maroon-700/60">
                  {section.number}
                </span>
                <h2 className="text-lg font-extrabold tracking-tight text-ink sm:text-xl">
                  {section.title}
                </h2>
              </div>
              <div className="mt-2.5 space-y-3 pl-0 text-sm leading-relaxed text-ink-muted sm:pl-8 sm:text-[15px]">
                {section.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-maroon-700/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-muted sm:text-sm">
            Ada pertanyaan terkait {data.title.toLowerCase()} atau aplikasi Niteni?
          </p>
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-maroon-800 px-5 py-2.5 text-xs font-bold text-white shadow-[0_8px_20px_-8px_rgba(100,14,39,0.45)] transition-colors hover:bg-maroon-950 sm:text-sm"
          >
            <Mail className="h-4 w-4" />
            <span>Hubungi Tim Niteni</span>
          </button>
        </div>
      </article>
    </section>
  );
}
