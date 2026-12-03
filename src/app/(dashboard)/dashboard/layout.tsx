'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import {
  Bell,
  CalendarDays,
  ChevronDown,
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

const navigation = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Bookings', href: '/dashboard/bookings', icon: CalendarDays },
  { label: 'Packages', href: '/dashboard/packages', icon: Compass },
  { label: 'Destinations', href: '/dashboard/destinations', icon: MapPinned },
  { label: 'Customers', href: '/dashboard/customers', icon: Users },
  { label: 'Trip schedules', href: '/dashboard/schedules', icon: CalendarDays },
  { label: 'Trip operations', href: '/dashboard/trips', icon: Plane },
  { label: 'Finance', href: '/dashboard/finance', icon: Wallet },
  { label: 'Website content', href: '/dashboard/content', icon: FileText },
];

export default function DashboardLayout({ children }: Readonly<{ children: ReactNode }>) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 lg:flex">
      <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white lg:flex lg:flex-col">
        <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-700 text-sm font-bold text-white">
            Z
          </div>
          <div>
            <p className="font-semibold tracking-tight">ZiroCraft</p>
            <p className="text-xs text-slate-500">Travel operations</p>
          </div>
        </div>
        <div className="px-4 py-6">
          <p className="px-3 pb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
            Workspace
          </p>
          <nav className="space-y-1" aria-label="Main navigation">
            {navigation.map(({ label, href, icon: Icon }) => {
              const active = pathname === href;

              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                    active
                      ? 'bg-blue-50 text-brand-700'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                  }`}
                >
                  <Icon size={18} strokeWidth={1.8} />
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="mt-auto border-t border-slate-100 p-4">
          <Link
            href="/dashboard/settings"
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
          >
            <Settings2 size={18} />
            Settings
          </Link>
          <Link
            href="/dashboard/help"
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
          >
            <CircleHelp size={18} />
            Help center
          </Link>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-8">
          <div>
            <p className="text-sm font-semibold">Travel workspace</p>
            <p className="hidden text-xs text-slate-500 sm:block">Manage your travel business</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Notifications"
              className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-slate-50"
            >
              <Bell size={18} />
            </button>
            <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-800">
                AD
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-semibold">Travel Admin</p>
                <p className="text-[11px] text-slate-500">Administrator</p>
              </div>
              <ChevronDown size={15} className="hidden text-slate-400 sm:block" />
            </div>
          </div>
        </header>
        <nav
          className="flex gap-1 overflow-x-auto border-b border-slate-200 bg-white px-3 py-2 lg:hidden"
          aria-label="Mobile navigation"
        >
          {navigation.map(({ label, href, icon: Icon }) => {
            const active = pathname === href;

            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium ${
                  active ? 'bg-blue-50 text-brand-700' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icon size={15} />
                {label}
              </Link>
            );
          })}
        </nav>
        <main className="mx-auto w-full max-w-[1440px] p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
