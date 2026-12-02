import Link from 'next/link';

export function PublicSiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Link href="/" className="text-lg font-bold tracking-tight text-slate-950">
            ZiroCraft <span className="font-medium text-brand-700">Travel</span>
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500">
            Temukan inspirasi perjalanan dan rencanakan pengalaman berikutnya dengan lebih mudah.
          </p>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            Jelajahi
          </h2>
          <div className="mt-4 flex flex-col gap-3">
            <Link href="/destinations" className="text-sm text-slate-600 hover:text-brand-700">
              Destinasi
            </Link>
            <Link href="/packages" className="text-sm text-slate-600 hover:text-brand-700">
              Paket wisata
            </Link>
          </div>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            Informasi
          </h2>
          <div className="mt-4 flex flex-col gap-3">
            <Link href="/#about" className="text-sm text-slate-600 hover:text-brand-700">
              Tentang kami
            </Link>
            <Link href="/#contact" className="text-sm text-slate-600 hover:text-brand-700">
              Kontak
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-100">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} ZiroCraft Travel. All rights reserved.</p>
          <p>Perjalanan dimulai dari rencana yang baik.</p>
        </div>
      </div>
    </footer>
  );
}
