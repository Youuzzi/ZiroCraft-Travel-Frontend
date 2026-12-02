import Link from 'next/link';
import {
  ArrowRight,
  CalendarCheck,
  Compass,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const highlights = [
  {
    icon: Compass,
    title: 'Temukan inspirasi',
    description: 'Jelajahi pilihan perjalanan dan temukan ide untuk liburan berikutnya.',
  },
  {
    icon: CalendarCheck,
    title: 'Rencana lebih jelas',
    description: 'Informasi paket dan jadwal disusun agar mudah dipahami sebelum memesan.',
  },
  {
    icon: ShieldCheck,
    title: 'Dibantu sepanjang proses',
    description: 'Dapatkan informasi yang dibutuhkan sebelum perjalanan dimulai.',
  },
];

const categories = [
  {
    title: 'Alam dan pegunungan',
    number: '01',
    description: 'Ruang untuk menikmati suasana alam.',
  },
  {
    title: 'Pantai dan kepulauan',
    number: '02',
    description: 'Inspirasi perjalanan menuju pesisir.',
  },
  {
    title: 'Kota dan budaya',
    number: '03',
    description: 'Jelajahi cerita dan pengalaman baru.',
  },
];

export default function HomePage() {
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-slate-950">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(59,130,246,0.28),_transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-48 -left-32 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-blue-100">
              <Sparkles size={14} />
              Ruang untuk perjalanan berikutnya
            </div>
            <h1 className="mt-7 text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-6xl">
              Perjalanan baru,
              <span className="block text-blue-300">cerita yang tak terlupakan.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Temukan inspirasi destinasi, kenali pilihan paket wisata, dan siapkan perjalanan
              dengan informasi yang lebih terarah.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/packages"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-blue-50"
              >
                Jelajahi paket wisata
                <ArrowRight size={17} />
              </Link>
              <Link
                href="/destinations"
                className="rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Lihat destinasi
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-slate-400">
              <span className="inline-flex items-center gap-2">
                <MapPin size={14} className="text-blue-300" />
                Pilihan perjalanan
              </span>
              <span className="inline-flex items-center gap-2">
                <CalendarCheck size={14} className="text-blue-300" />
                Informasi terencana
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div
              aria-hidden="true"
              className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-amber-300/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-10 -left-8 h-44 w-44 rounded-full bg-blue-400/20 blur-3xl"
            />
            <div className="relative rounded-[2rem] border border-white/15 bg-white/10 p-4 shadow-2xl shadow-black/20 backdrop-blur sm:p-6">
              <div className="flex items-center justify-between px-2 pb-5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-200">
                    Your next chapter
                  </p>
                  <p className="mt-1 text-lg font-semibold text-white">Mulai dari sini</p>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold text-blue-100">
                  TRAVEL
                </span>
              </div>
              <div className="rounded-3xl bg-white p-5 text-slate-900 sm:p-7">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-100 via-cyan-50 to-amber-50 p-5 sm:p-7">
                  <div className="absolute -right-8 -top-10 h-36 w-36 rounded-full bg-amber-200/70" />
                  <div className="absolute -bottom-12 -left-5 h-40 w-40 rounded-full bg-blue-200/80" />
                  <div className="relative flex min-h-44 flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-white/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                        Explore more
                      </span>
                      <Compass size={22} className="text-brand-700" />
                    </div>
                    <div>
                      <p className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                        Dunia menunggu
                      </p>
                      <p className="mt-1 text-xs text-slate-600">
                        Tentukan arah perjalananmu berikutnya.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {['Temukan', 'Rencanakan', 'Berangkat'].map((step, index) => (
                    <div key={step} className="rounded-xl bg-slate-50 p-3">
                      <span className="text-[10px] font-semibold text-brand-700">
                        0{index + 1}
                      </span>
                      <p className="mt-2 text-xs font-semibold text-slate-700">{step}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-center text-[11px] text-slate-400">
                  Setiap perjalanan dimulai dengan satu langkah.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
            Perjalanan tanpa bingung
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Semua yang kamu perlukan untuk mulai merencanakan.
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-500">
            Pengalaman perjalanan yang baik dimulai dari informasi yang mudah ditemukan dan
            langkah pemesanan yang jelas.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {highlights.map(({ icon: Icon, title, description }) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <span className="inline-flex rounded-xl bg-blue-50 p-3 text-brand-700">
                <Icon size={21} />
              </span>
              <h3 className="mt-5 text-base font-semibold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
                Temukan arah
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
                Inspirasi untuk setiap jenis perjalanan.
              </h2>
            </div>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900"
            >
              Semua destinasi
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.number}
                href="/destinations"
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-950/5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.16em] text-brand-700">
                    {category.number}
                  </span>
                  <ArrowRight
                    size={17}
                    className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-brand-700"
                  />
                </div>
                <h3 className="mt-10 text-lg font-semibold text-slate-900">{category.title}</h3>
                <p className="mt-2 text-sm text-slate-500">{category.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-8 rounded-[2rem] bg-brand-900 px-7 py-10 text-white sm:px-10 lg:flex-row lg:items-center lg:px-14 lg:py-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">
              Siap menjelajah?
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Perjalanan berikutnya bisa dimulai hari ini.
            </h2>
            <p className="mt-4 text-sm leading-7 text-blue-100">
              Lihat katalog perjalanan dan temukan inspirasi yang sesuai dengan rencanamu.
            </p>
          </div>
          <Link
            href="/packages"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-brand-900 transition hover:bg-blue-50"
          >
            Lihat paket wisata
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
