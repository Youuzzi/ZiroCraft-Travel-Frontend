import type { ReactNode } from 'react';
import Link from 'next/link';

const navigation = [
  { href: '/dashboard', label: 'Ringkasan' },
  { href: '/dashboard/bookings', label: 'Pemesanan' },
  { href: '/dashboard/packages', label: 'Paket wisata' },
  { href: '/dashboard/schedules', label: 'Jadwal perjalanan' },
  { href: '/dashboard/trips', label: 'Operasional trip' },
  { href: '/dashboard/finance', label: 'Keuangan' },
  { href: '/dashboard/content', label: 'Konten website' },
];

export default function DashboardLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="border-b border-slate-200 bg-white px-5 py-6 lg:min-h-screen lg:border-b-0 lg:border-r">
        <Link href="/" className="text-lg font-bold tracking-tight text-brand-800">
          ZiroCraft <span className="font-medium text-slate-500">Travel</span>
        </Link>
        <p className="mt-1 text-xs text-slate-500">Workspace operasional</p>
        <nav aria-label="Navigasi dashboard" className="mt-8 grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-1">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-brand-50 hover:text-brand-800"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-8 rounded-xl bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Status workspace</p>
          <p className="mt-2 text-sm font-medium">Mode pengembangan</p>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            Data operasional akan tersedia setelah layanan backend terintegrasi.
          </p>
        </div>
      </aside>
      <div className="min-w-0">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
          <div>
            <p className="text-sm font-semibold">Dashboard</p>
            <p className="text-xs text-slate-500">Manajemen perjalanan</p>
          </div>
          <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">
            Belum terhubung
          </span>
        </header>
        <main className="mx-auto w-full max-w-7xl p-6 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
