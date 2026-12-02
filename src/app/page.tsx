import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-20">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">
        ZiroCraft Travel
      </p>
      <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl">
        Perjalanan yang direncanakan dengan lebih mudah.
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
        Platform perjalanan untuk menjelajahi destinasi, menemukan paket wisata, dan mengelola
        pemesanan dalam satu pengalaman yang terintegrasi.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link
          href="/destinations"
          className="rounded-lg bg-brand-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-900"
        >
          Jelajahi destinasi
        </Link>
        <Link
          href="/packages"
          className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
        >
          Lihat paket wisata
        </Link>
      </div>
      <p className="mt-16 text-sm text-slate-500">
        Fondasi aplikasi sedang disiapkan. Konten dan identitas visual final menunggu konfirmasi
        kebutuhan klien.
      </p>
    </main>
  );
}
