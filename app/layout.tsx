import './globals.css';
import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';

const manrope = Manrope({ subsets: ['latin', 'cyrillic'] });

export const metadata: Metadata = {
  title: 'Ломбард Лидер KZ — Деньги под залог золота за 15 минут',
  description:
    'Ломбард «Лидер KZ» в Казахстане. Деньги под залог золота за 15 минут. Выгодные цены на AU 585, AU 750, AU 999. Ставка 0,105% в день.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className={manrope.className}>{children}</body>
    </html>
  );
}
