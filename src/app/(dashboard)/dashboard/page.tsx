import Link from 'next/link';
import {
  ArrowUpRight,
  CalendarClock,
  CalendarDays,
  CircleDollarSign,
  Clock3,
  Compass,
  Plus,
  Users,
} from 'lucide-react';

const metrics = [
  {
    label: 'Pemesanan bulan ini',
    value: '—',
    detail: 'Menunggu integrasi data pemesanan',
    icon: CalendarDays,
  },
  { label: 'Peserta terkonfirmasi', value: '—', detail: 'Data peserta perjalanan', icon: Users },
  {
    label: 'Pembayaran ditinjau',
    value: '—',
    detail: 'Antrean verifikasi finance',
    icon: CircleDollarSign,
  },
  {
    label: 'Keberangkatan mendatang',
    value: '—',
    detail: 'Jadwal perjalanan aktif',
    icon: CalendarClock,
  },
];

const shortcuts = [
  {
    label: 'Siapkan paket perjalanan',
    description: 'Atur informasi penawaran perjalanan',
    href: '/dashboard/packages',
    icon: Compass,
  },
  {
    label: 'Kelola pemesanan',
    description: 'Lihat dan tindak lanjuti reservasi',
    href: '/dashboard/bookings',
    icon: CalendarDays,
  },
  {
    label: 'Pantau keuangan',
    description: 'Tinjau pembayaran dan pengeluaran',
    href: '/dashboard/finance',
    icon: CircleDollarSign,
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-[28px] bg-[#1c332c] px-6 py-8 text-white sm:px-9 sm:py-10">
        <div
          aria-hidden="true"
          className="absolute -right-20 -top-36 h-80 w-80 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="absolute -right-4 -top-20 h-60 w-60 rounded-full border border-white/10"
        />
        <div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#c9a486]">
              Workspace overview
            </p>
            <h1 className="display-serif mt-4 text-4xl leading-[1.05] sm:text-5xl">
              Selamat datang di
              <br />
              <span className="italic text-[#c6d5c8]">ruang operasional.</span>
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-7 text-[#c2cec5]">
              Semua hal penting untuk mengelola perjalanan, pemesanan, dan keuangan akan terhubung
              di sini.
            </p>
          </div>
          <Link
            href="/dashboard/packages"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#f7f6f1] px-5 py-3.5 text-xs font-semibold text-[#1c332c] transition hover:-translate-y-0.5 hover:bg-white"
          >
            <Plus size={16} /> Buat paket perjalanan
          </Link>
        </div>
      </section>

      <section
        aria-label="Ringkasan operasional"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {metrics.map(({ label, value, detail, icon: Icon }, index) => (
          <article
            key={label}
            className="group rounded-2xl border border-[#e5e6de] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#cbd8ca] hover:shadow-[0_16px_36px_rgba(35,55,43,0.06)]"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-[#68756b]">{label}</p>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf2eb] text-[#52705b] transition-transform duration-300 group-hover:rotate-6">
                <Icon size={18} strokeWidth={1.7} />
              </span>
            </div>
            <p className="mt-6 text-3xl font-semibold tracking-tight text-[#24392e]">{value}</p>
            <p className="mt-2 text-[11px] leading-5 text-[#8a938b]">{detail}</p>
            <div
              className={`mt-5 h-1 rounded-full bg-[#eff1eb] ${index === 0 ? 'w-2/5' : index === 1 ? 'w-1/3' : index === 2 ? 'w-1/2' : 'w-1/4'}`}
            />
          </article>
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <article className="overflow-hidden rounded-2xl border border-[#e5e6de] bg-white">
          <div className="flex items-center justify-between border-b border-[#eef0e9] px-5 py-5 sm:px-6">
            <div>
              <h2 className="text-sm font-semibold text-[#293d31]">Aktivitas terbaru</h2>
              <p className="mt-1 text-xs text-[#899289]">
                Pembaruan operasional akan muncul di sini
              </p>
            </div>
            <span className="rounded-full bg-[#f3eee7] px-3 py-1.5 text-[10px] font-semibold text-[#9b775d]">
              Tahap persiapan
            </span>
          </div>
          <div className="divide-y divide-[#eef0e9]">
            {[
              {
                title: 'Aktivitas pemesanan',
                detail:
                  'Data reservasi terbaru akan ditampilkan setelah integrasi booking tersedia.',
              },
              {
                title: 'Verifikasi pembayaran',
                detail: 'Pembayaran yang menunggu pemeriksaan akan masuk ke antrean finance.',
              },
              {
                title: 'Kesiapan keberangkatan',
                detail: 'Ringkasan peserta dan persiapan trip akan tersedia di area operasional.',
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 px-5 py-5 sm:px-6">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f1f3ed] text-[#718573]">
                  <Clock3 size={16} />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#34483a]">{item.title}</p>
                  <p className="mt-1.5 max-w-xl text-[11px] leading-5 text-[#899289]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-2xl border border-[#e5e6de] bg-white p-5 sm:p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#829083]">
            Akses cepat
          </p>
          <h2 className="display-serif mt-3 text-3xl text-[#263b30]">Mulai dari sini.</h2>
          <div className="mt-6 space-y-3">
            {shortcuts.map(({ label, description, href, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                className="group flex items-center gap-3 rounded-xl border border-[#e9ebe4] p-4 transition-all duration-300 hover:border-[#c8d6c7] hover:bg-[#f8faf6]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#edf2eb] text-[#52705b]">
                  <Icon size={17} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold text-[#34483a]">{label}</span>
                  <span className="mt-1 block text-[10px] leading-4 text-[#899289]">
                    {description}
                  </span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="shrink-0 text-[#9aa49a] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#52705b]"
                />
              </Link>
            ))}
          </div>
        </article>
      </section>

      <section className="rounded-2xl border border-[#e5e6de] bg-[#eeefe8] p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#52705b]">
            <CalendarClock size={18} />
          </span>
          <div>
            <h2 className="text-xs font-semibold text-[#34483a]">
              Dashboard dalam tahap pengembangan
            </h2>
            <p className="mt-1.5 max-w-3xl text-[11px] leading-5 text-[#737f74]">
              Angka dan aktivitas sengaja ditampilkan sebagai placeholder, bukan data bisnis rekaan.
              Modul pemesanan, pembayaran, trip, dan keuangan akan dihubungkan ke API setelah alur
              bisnis dikonfirmasi dan implementasi backend tersedia.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
