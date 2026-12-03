import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import clientLogo from '../../LogoNun.jpeg';

export function PublicSiteFooter() {
  return (
    <footer className="bg-[#14241f] text-white">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_0.7fr_0.9fr] lg:px-12 lg:py-20">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <Image
              src={clientLogo}
              alt="Logo brand travel"
              className="h-12 w-12 rounded-xl bg-white object-contain p-1"
            />
            <span className="text-sm font-semibold tracking-wide text-white">
              Travel experiences
            </span>
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-7 text-[#bdc9c0]">
            Setiap perjalanan punya cerita. Temukan inspirasi dan rencanakan pengalaman berikutnya
            bersama kami.
          </p>
        </div>
        <div>
          <h2 className="eyebrow !text-[#c9a486]">Jelajahi</h2>
          <div className="mt-5 flex flex-col gap-4">
            <Link
              href="/destinations"
              className="text-sm text-[#d8e0d9] transition hover:text-white"
            >
              Destinasi
            </Link>
            <Link href="/packages" className="text-sm text-[#d8e0d9] transition hover:text-white">
              Paket perjalanan
            </Link>
          </div>
        </div>
        <div>
          <h2 className="eyebrow !text-[#c9a486]">Temukan kami</h2>
          <p className="mt-5 max-w-xs text-sm leading-7 text-[#bdc9c0]">
            Punya rencana perjalanan atau ingin bertanya? Tim kami siap membantu.
          </p>
          <Link
            href="/#contact"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#d9b99d]"
          >
            Hubungi kami <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-5 text-[11px] text-[#9eafa4] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p>© {new Date().getFullYear()} Travel. Hak cipta dilindungi.</p>
          <p>
            Website crafted with care by{' '}
            <span className="font-semibold tracking-wide text-white">ZiroCraft</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
