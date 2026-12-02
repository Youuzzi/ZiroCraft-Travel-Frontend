import Link from 'next/link';
import { ArrowRight, Briefcase } from 'lucide-react';

export default function PackagesPage() {
  return (
    <main className="mx-auto min-h-[65vh] max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
        Rencanakan perjalanan
      </p>
      <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-slate-950">
        Pilih pengalaman yang sesuai dengan rencanamu.
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-slate-500">
        Detail paket, jadwal keberangkatan, harga, dan ketersediaan akan ditampilkan di katalog ini
        setelah data operasional dikonfigurasi.
      </p>
      <div className="mt-12 rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
        <span className="mx-auto inline-flex rounded-2xl bg-white p-4 text-brand-700 shadow-sm">
          <Briefcase size={25} />
        </span>
        <h2 className="mt-5 text-lg font-semibold text-slate-900">Paket wisata segera hadir</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
          Katalog akan menampilkan informasi paket dan jadwal yang sudah dikonfirmasi oleh tim.
        </p>
        <Link
          href="/destinations"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900"
        >
          Jelajahi destinasi
          <ArrowRight size={16} />
        </Link>
      </div>
    </main>
  );
}
