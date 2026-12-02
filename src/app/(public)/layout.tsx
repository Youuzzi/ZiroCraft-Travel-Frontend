import type { ReactNode } from 'react';
import { PublicSiteFooter } from '@/components/public-site-footer';
import { PublicSiteHeader } from '@/components/public-site-header';

export default function PublicLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <PublicSiteHeader />
      {children}
      <PublicSiteFooter />
    </>
  );
}
