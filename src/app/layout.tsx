import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Travel | Perjalanan yang Lebih Berarti',
    template: '%s | Travel',
  },
  description:
    'Temukan inspirasi perjalanan, jelajahi pilihan destinasi, dan rencanakan pengalaman berikutnya dengan lebih mudah.',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
