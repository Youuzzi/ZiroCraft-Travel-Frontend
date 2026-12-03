import Link from 'next/link';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Flower2,
  MapPin,
  MoveUpRight,
  Sparkles,
} from 'lucide-react';

const promises = [
  {
    number: '01',
    icon: Compass,
    title: 'Temukan inspirasi',
    description:
      'Mulai dari rasa ingin tahu. Temukan ide perjalanan yang terasa paling dekat dengan dirimu.',
  },
  {
    number: '02',
    icon: Flower2,
    title: 'Rencanakan dengan tenang',
    description:
      'Kenali pilihan perjalanan dan informasi penting sebelum menentukan langkah berikutnya.',
  },
  {
    number: '03',
    icon: Sparkles,
    title: 'Nikmati setiap momen',
    description:
      'Persiapkan perjalanan dengan lebih nyaman, dari rencana pertama hingga hari keberangkatan.',
  },
];

const journeyTypes = [
  {
    number: '01',
    title: 'Alam & ketenangan',
    detail: 'Menepi sejenak, menikmati suasana yang berbeda.',
    tone: 'from-[#dce8dc] via-[#b9d0bd] to-[#829f8d]',
  },
  {
    number: '02',
    title: 'Pesisir & lautan',
    detail: 'Mencari horizon baru di tepian samudra.',
    tone: 'from-[#e3e8df] via-[#b8cbc5] to-[#779c9a]',
  },
  {
    number: '03',
    title: 'Kota & budaya',
    detail: 'Menyusuri tempat, rasa, dan cerita baru.',
    tone: 'from-[#e9dfd2] via-[#d4bba2] to-[#a67f68]',
  },
];

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      <section className="relative isolate bg-[#f7f6f1]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-8 h-[34rem] w-[34rem] rounded-full bg-[#e7eee8] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-[#efe5da] blur-3xl"
        />
        <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 pb-20 pt-16 sm:px-8 md:pt-24 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:px-12 lg:pb-28 lg:pt-24">
          <div className="relative z-10 max-w-2xl">
            <p className="eyebrow reveal">Ruang untuk cerita berikutnya</p>
            <h1 className="display-serif reveal reveal-delay-1 mt-6 text-[3.45rem] leading-[1.02] text-[#1c332c] sm:text-7xl lg:text-[5.6rem]">
              Dunia terasa
              <br />
              <span className="italic text-[#8b9e8d]">lebih dekat.</span>
            </h1>
            <p className="reveal reveal-delay-2 mt-7 max-w-lg text-[15px] leading-8 text-[#68736b] sm:text-base">
              Ada banyak tempat untuk ditemukan dan cerita untuk dimulai. Temukan inspirasi
              perjalanan, lalu rencanakan pengalaman yang terasa milikmu.
            </p>
            <div className="reveal reveal-delay-3 mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/packages"
                className="group inline-flex items-center gap-3 rounded-full bg-[#1c332c] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(28,51,44,0.16)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#29483d] hover:shadow-[0_18px_38px_rgba(28,51,44,0.2)]"
              >
                Jelajahi perjalanan
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
              <Link
                href="/#about"
                className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-[#52665a] transition hover:text-[#1c332c]"
              >
                Kenali kami <ArrowDownRight size={16} />
              </Link>
            </div>
            <div className="reveal reveal-delay-3 mt-14 flex items-center gap-4 border-t border-[#dedfd5] pt-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d5ddd4] text-[#526e5c]">
                <MapPin size={17} />
              </span>
              <p className="max-w-xs text-xs leading-5 text-[#7b837c]">
                Pilihan destinasi dan perjalanan dikurasi untuk membantumu merencanakan dengan lebih
                mudah.
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[590px] reveal reveal-delay-2">
            <div className="relative aspect-[0.91] overflow-hidden rounded-[48%_48%_28px_28px] bg-gradient-to-br from-[#dce7dc] via-[#b9cbbd] to-[#789184] shadow-[0_32px_80px_rgba(35,64,51,0.15)]">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(ellipse_at_48%_25%,rgba(255,255,255,0.78),transparent_38%)]"
              />
              <div
                aria-hidden="true"
                className="absolute -left-10 top-[28%] h-64 w-[125%] rotate-[-13deg] rounded-[50%] border border-white/45 bg-white/10"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-24 -left-10 h-[62%] w-[120%] rotate-[-9deg] rounded-[50%] bg-[#365b4b]/65"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-36 -right-16 h-[62%] w-[100%] rotate-[14deg] rounded-[50%] bg-[#203d33]/65"
              />
              <div className="absolute left-[13%] top-[17%] h-24 w-24 rounded-full bg-[#f4e9d7]/80 blur-[1px]" />
              <div className="absolute right-[12%] top-[27%] h-20 w-20 rounded-full border border-white/50 bg-white/10 backdrop-blur-sm" />
              <div className="absolute bottom-[15%] left-[12%] max-w-[230px] text-white">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/75">
                  A new perspective
                </p>
                <p className="display-serif mt-3 text-4xl leading-none sm:text-5xl">
                  Go beyond
                  <br />
                  <span className="italic">the usual.</span>
                </p>
              </div>
              <span className="absolute right-[10%] top-[12%] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#355746]">
                Explore / 01
              </span>
            </div>
            <div className="slow-drift absolute -left-3 bottom-[12%] rounded-2xl border border-white/70 bg-white/90 p-4 shadow-[0_18px_48px_rgba(35,64,51,0.14)] backdrop-blur sm:-left-10 sm:p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e8eee7] text-[#476451]">
                  <Compass size={18} />
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#8a938b]">
                    Your next story
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#263b30]">Starts with a plan</p>
                </div>
              </div>
            </div>
            <div className="absolute -right-2 bottom-[22%] flex h-16 w-16 items-center justify-center rounded-full border border-white/60 bg-[#c58b67] text-white shadow-lg sm:-right-6 sm:h-20 sm:w-20">
              <MoveUpRight size={25} strokeWidth={1.4} />
            </div>
          </div>
        </div>
        <div className="relative border-y border-[#e5e4db] bg-[#f1f0e9]/80">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-12">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#788078]">
              Make room for wonder
            </p>
            <p className="text-xs text-[#788078]">Temukan · Rencanakan · Berangkat</p>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="eyebrow">Lebih dari sekadar pergi</p>
            <h2 className="display-serif mt-5 max-w-md text-4xl leading-[1.08] text-[#1c332c] sm:text-5xl">
              Perjalanan baik dimulai dari rasa nyaman.
            </h2>
          </div>
          <div className="lg:pt-2">
            <p className="max-w-2xl text-base leading-8 text-[#68736b]">
              Merencanakan perjalanan seharusnya terasa menyenangkan. Kami ingin membantumu
              menemukan pilihan, memahami informasi, dan melangkah dengan lebih percaya diri.
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-3">
              {promises.map(({ number, icon: Icon, title, description }) => (
                <article
                  key={number}
                  className="group border-t border-[#dcded4] pt-5 transition-colors duration-300 hover:border-[#8b9e8d]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#9aa198]">
                      {number}
                    </span>
                    <Icon
                      size={19}
                      strokeWidth={1.5}
                      className="text-[#6e8875] transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-6"
                    />
                  </div>
                  <h3 className="mt-7 text-sm font-semibold text-[#263b30]">{title}</h3>
                  <p className="mt-3 text-xs leading-6 text-[#7b837c]">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#eeefe8] py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Temukan gayamu</p>
              <h2 className="display-serif mt-4 max-w-xl text-4xl leading-[1.08] text-[#1c332c] sm:text-5xl">
                Setiap orang punya cara sendiri untuk menjelajah.
              </h2>
            </div>
            <Link
              href="/destinations"
              className="group inline-flex items-center gap-2 pb-1 text-sm font-semibold text-[#3d6655] transition hover:text-[#1c332c]"
            >
              Lihat inspirasi destinasi{' '}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {journeyTypes.map((item) => (
              <Link
                key={item.number}
                href="/destinations"
                className="group relative min-h-[330px] overflow-hidden rounded-[28px] bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_55px_rgba(31,55,43,0.12)]"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.tone} opacity-90 transition-transform duration-700 group-hover:scale-105`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_70%_24%,rgba(255,255,255,0.65),transparent_28%)]"
                />
                <div className="relative flex h-full min-h-[282px] flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold tracking-[0.2em] text-[#29483d]/70">
                      {item.number} / JOURNEY
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-white/25 text-[#29483d] backdrop-blur-sm transition-all duration-300 group-hover:rotate-45 group-hover:bg-white/60">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                  <div>
                    <p className="max-w-[240px] text-xs leading-6 text-[#29483d]/75">
                      {item.detail}
                    </p>
                    <h3 className="display-serif mt-2 text-3xl text-[#1c332c]">{item.title}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-[11px] text-[#828b82]">
            Kategori ini merupakan inspirasi perjalanan, bukan daftar destinasi atau paket yang
            tersedia.
          </p>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="relative overflow-hidden rounded-[32px] bg-[#1c332c] px-7 py-14 text-white sm:px-12 lg:px-16 lg:py-20">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-40 h-[28rem] w-[28rem] rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="absolute -right-5 -top-24 h-[21rem] w-[21rem] rounded-full border border-white/10"
          />
          <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#c9a486]">
                The next chapter is yours
              </p>
              <h2 className="display-serif mt-5 text-4xl leading-[1.08] sm:text-6xl">
                Ada cerita baru
                <br />
                <span className="italic text-[#c6d5c8]">menunggumu.</span>
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-7 text-[#c2cec5]">
                Mulai dari melihat pilihan perjalanan. Temukan inspirasi yang tepat untuk langkah
                berikutnya.
              </p>
            </div>
            <Link
              href="/packages"
              className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#f7f6f1] px-7 py-4 text-sm font-semibold text-[#1c332c] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
            >
              Temukan perjalananmu{' '}
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
