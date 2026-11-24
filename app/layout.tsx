import type { Metadata } from 'next';
import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'MinimDev — Production .NET Architecture & Developer Tools',
    template: '%s | MinimDev',
  },
  description:
    'Production-grade .NET 10 Clean Architecture template, ArchStudio desktop CQRS scaffolder, and developer documentation by MinimDev.',
  openGraph: {
    title: 'MinimDev — Production .NET Architecture & Developer Tools',
    description:
      'Production-grade .NET 10 Clean Architecture template, ArchStudio desktop CQRS scaffolder, and developer documentation by MinimDev.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MinimDev — Production .NET Architecture & Developer Tools',
    description:
      'Production-grade .NET 10 Clean Architecture template, ArchStudio desktop CQRS scaffolder, and developer documentation by MinimDev.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-blue-100 selection:text-blue-900"
      >
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
