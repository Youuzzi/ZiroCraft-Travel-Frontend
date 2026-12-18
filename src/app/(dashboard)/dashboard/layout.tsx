'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ApiError, apiRequest, clearCsrfToken, setCsrfToken } from '@/lib/api/client';
import type { ReactNode } from 'react';
import {
  CalendarDays,
  CircleHelp,
  Compass,
  FileText,
  LayoutDashboard,
  MapPinned,
  Plane,
  Settings2,
  Users,
  Wallet,
} from 'lucide-react';
import clientLogo from '../../../../LogoNun.jpeg';

const navigation = [
  { label: 'Ringkasan', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Pemesanan', href: '/dashboard/bookings', icon: CalendarDays },
  { label: 'Paket perjalanan', href: '/dashboard/packages', icon: Compass },
  { label: 'Destinasi', href: '/dashboard/destinations', icon: MapPinned },
  { label: 'Pelanggan', href: '/dashboard/customers', icon: Users },
  { label: 'Jadwal perjalanan', href: '/dashboard/schedules', icon: CalendarDays },
  { label: 'Operasional trip', href: '/dashboard/trips', icon: Plane },
  { label: 'Keuangan', href: '/dashboard/finance', icon: Wallet },
  { label: 'Konten website', href: '/dashboard/content', icon: FileText },
];

export default function DashboardLayout({ children }: Readonly<{ children: ReactNode }>) {
  const pathname = usePathname();
  const router = useRouter();
  const [authStatus, setAuthStatus] = useState<'checking' | 'ready' | 'error'>('checking');
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;

    apiRequest<{ csrfToken: string }>('/auth/me')
      .then((session) => {
        if (!active) return;
        setCsrfToken(session.csrfToken);
        setAuthStatus('ready');
      })
      .catch((error: unknown) => {
        if (!active) return;
        if (error instanceof ApiError && error.status === 401) {
          clearCsrfToken();
          router.replace('/login');
          return;
        }
        setAuthStatus('error');
      });

    return () => {
      active = false;
    };
  }, [retryCount, router]);

  if (authStatus !== 'ready') {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f4f4ef] px-6 text-center text-[#34483a]">
        <div className="max-w-md">
          {authStatus === 'checking' ? (
            <p className="text-sm">Memeriksa sesi akses...</p>
          ) : (
            <>
              <p className="text-sm font-semibold">Workspace belum dapat diakses.</p>
              <p className="mt-2 text-xs leading-6 text-[#737f74]">
                Layanan autentikasi belum dapat dijangkau. Coba periksa koneksi, lalu ulangi.
              </p>
              <button
                type="button"
                onClick={() => {
                  setAuthStatus('checking');
                  setRetryCount((count) => count + 1);
                }}
                className="mt-5 rounded-full bg-[#1c332c] px-5 py-2.5 text-xs font-semibold text-white"
              >
                Coba lagi
              </button>
            </>
          )}
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f4ef] text-[#1d2925] lg:flex">
      <aside className="hidden w-[268px] shrink-0 flex-col bg-[#172b24] text-white lg:flex">
        <div className="flex h-[88px] items-center gap-3 border-b border-white/10 px-6">
          <Image
            src={clientLogo}
            alt="Logo brand travel"
            className="h-11 w-11 rounded-xl bg-white object-contain p-1"
          />
          <div>
            <p className="text-sm font-semibold tracking-wide">Travel workspace</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#a9b9ad]">
              Operations studio
            </p>
          </div>
        </div>
        <div className="px-4 py-7">
          <p className="px-3 pb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#91a398]">
            Workspace
          </p>
          <nav className="space-y-1" aria-label="Navigasi workspace">
            {navigation.map(({ label, href, icon: Icon }) => {
              const active =
                pathname === href || (href !== '/dashboard' && pathname.startsWith(href));
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium transition-all duration-200 ${
                    active
                      ? 'bg-[#dce7dc] text-[#1c332c] shadow-sm'
                      : 'text-[#c2cec5] hover:bg-white/8 hover:text-white'
                  }`}
                >
                  <Icon
                    size={17}
                    strokeWidth={1.8}
                    className={active ? 'text-[#42634f]' : 'text-[#9eafa4] group-hover:text-white'}
                  />
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="mt-auto border-t border-white/10 p-4">
          <Link
            href="/dashboard/settings"
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] text-[#c2cec5] transition hover:bg-white/8 hover:text-white"
          >
            <Settings2 size={17} /> Pengaturan
          </Link>
          <Link
            href="/dashboard/help"
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] text-[#c2cec5] transition hover:bg-white/8 hover:text-white"
          >
            <CircleHelp size={17} /> Pusat bantuan
          </Link>
          <p className="px-3 pt-5 text-[10px] text-[#81948a]">
            Crafted by <span className="font-semibold text-[#dce7dc]">ZiroCraft</span>
          </p>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#e4e5dc] bg-[#f8f8f4]/90 px-5 backdrop-blur-xl sm:px-8">
          <div>
            <p className="text-sm font-semibold text-[#263b30]">Ruang operasional</p>
            <p className="mt-1 hidden text-[11px] text-[#7c867d] sm:block">
              Kelola perjalanan dari satu tempat
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#dfe2d9] bg-white px-4 py-2.5 text-xs font-semibold text-[#486451] transition hover:border-[#b8c8b9] hover:bg-[#f4f7f1]"
          >
            Lihat website <span aria-hidden="true">↗</span>
          </Link>
        </header>
        <nav
          className="flex gap-1 overflow-x-auto border-b border-[#e4e5dc] bg-white px-3 py-2 lg:hidden"
          aria-label="Navigasi workspace mobile"
        >
          {navigation.map(({ label, href, icon: Icon }) => {
            const active =
              pathname === href || (href !== '/dashboard' && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition ${active ? 'bg-[#e7eee8] text-[#29483d]' : 'text-[#66736a] hover:bg-[#f2f3ee]'}`}
              >
                <Icon size={14} /> {label}
              </Link>
            );
          })}
        </nav>
        <main className="mx-auto w-full max-w-[1500px] p-5 sm:p-8 lg:p-10">{children}</main>
      </div>
    </div>
  );
}
