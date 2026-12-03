import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Menu } from 'lucide-react';
import clientLogo from '../../LogoNun.jpeg';

const links = [
  { label: 'Destinasi', href: '/destinations' },
  { label: 'Paket perjalanan', href: '/packages' },
  { label: 'Tentang kami', href: '/#about' },
];

export function PublicSiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#e8e7df] bg-[#f7f6f1]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="Kembali ke beranda">
          <Image
            src={clientLogo}
            alt="Logo brand travel"
            priority
            className="h-11 w-11 rounded-xl object-contain"
          />
          <span className="hidden border-l border-[#d9d9cf] pl-3 text-[10px] font-semibold uppercase tracking-[0.19em] text-[#65736b] sm:block">
            Travel
            <br />
            experiences
          </span>
        </Link>
        <nav className="hidden items-center gap-9 md:flex" aria-label="Navigasi utama">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-[#59645d] transition-colors duration-300 hover:text-[#29483d]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/packages"
            className="group inline-flex items-center gap-2 rounded-full bg-[#1c332c] px-5 py-3 text-xs font-semibold text-white shadow-[0_8px_24px_rgba(28,51,44,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#29483d] hover:shadow-[0_12px_28px_rgba(28,51,44,0.18)] sm:px-6"
          >
            Mulai menjelajah
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
          <details className="relative md:hidden">
            <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-[#deded5] text-[#29483d] transition hover:bg-white">
              <Menu size={19} />
              <span className="sr-only">Buka navigasi</span>
            </summary>
            <nav
              className="absolute right-0 top-14 flex w-56 flex-col gap-1 rounded-2xl border border-[#e8e7df] bg-white p-2 shadow-xl"
              aria-label="Navigasi mobile"
            >
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-[#59645d] transition hover:bg-[#f1f3ed] hover:text-[#1c332c]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
