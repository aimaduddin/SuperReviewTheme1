import type {Metadata} from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Super Review Media | Borneo’s Leading Digital Media Hub',
  description: 'Strategic digital marketing partner helping brands increase sales through high-impact content.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans bg-black text-white antialiased selection:bg-white selection:text-black" suppressHydrationWarning>{children}</body>
    </html>
  );
}
