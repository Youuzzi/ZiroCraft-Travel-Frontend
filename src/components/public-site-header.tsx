import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const links = [
  { label: 'Destinasi', href: '/destinations' },
  { label: 'Paket wisata', href: '/packages' },
  { label: 'Tentang', href: '/#about' },
];

export function PublicSiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="ZiroCraft Travel home">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-700 text-sm font-bold text-white shadow-sm">
            Z
          </span>
          <span>
            <span className="block text-sm font-bold tracking-tight text-slate-950">
              ZiroCraft
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
              Travel
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-brand-700"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/packages"
          className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-900 sm:px-5 sm:text-sm"
        >
          Jelajahi perjalanan
          <ArrowUpRight size={15} />
        </Link>
      </div>
    </header>
  );
}
