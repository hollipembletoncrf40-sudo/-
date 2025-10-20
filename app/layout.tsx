import type { Metadata } from 'next';
import './globals.css';
import Providers from './providers';
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from '@/lib/config';
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_TITLE}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_TITLE,
    type: 'website',
  },
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hans" suppressHydrationWarning>
      <body className="bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
        <Providers>
          <header className="sticky top-0 z-10 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-neutral-950/60 border-b border-neutral-200/60 dark:border-neutral-800">
            <div className="mx-auto max-w-3xl px-4 py-4 flex items-center justify-between">
              <Link href="/" className="font-semibold text-lg">
                {SITE_TITLE}
              </Link>
              <nav className="flex items-center gap-4 text-sm">
                <Link href="/blog">博客</Link>
                <Link href="/about">关于</Link>
                <ThemeToggle />
              </nav>
            </div>
          </header>
          <main className="mx-auto max-w-3xl px-4 py-10">{children}</main>
          <footer className="mx-auto max-w-3xl px-4 py-10 text-sm text-neutral-500">
            © {new Date().getFullYear()} {SITE_TITLE}
          </footer>
        </Providers>
      </body>
    </html>
  );
}
