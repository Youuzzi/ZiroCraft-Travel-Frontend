import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';

export default function DestinationsPage() {
  return (
    <main className="mx-auto min-h-[65vh] max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
        Temukan inspirasi
      </p>
      <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-slate-950">
        Destinasi untuk cerita perjalanan berikutnya.
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-slate-500">
        Katalog destinasi sedang disiapkan. Pilihan lokasi akan ditampilkan setelah informasi
        perjalanan dikonfirmasi dan dimasukkan ke katalog.
      </p>
      <div className="mt-12 rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
        <span className="mx-auto inline-flex rounded-2xl bg-white p-4 text-brand-700 shadow-sm">
          <Compass size={25} />
        </span>
        <h2 className="mt-5 text-lg font-semibold text-slate-900">Katalog segera hadir</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
          Kami sedang menyiapkan informasi destinasi agar kamu bisa menjelajah dengan lebih mudah.
        </p>
        <Link
          href="/packages"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900"
        >
          Lihat paket wisata
          <ArrowRight size={16} />
        </Link>
      </div>
    </main>
  );
}
