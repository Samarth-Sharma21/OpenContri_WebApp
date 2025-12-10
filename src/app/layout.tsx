import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import {
  NoiseOverlay,
  GradientBackground,
} from '@/components/ui/noise-overlay';
import { AuthProvider } from '@/components/providers/auth-provider';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { SmoothScrollProvider } from '@/components/providers/smooth-scroll-provider';
import { ConditionalHeader } from '@/components/layout/conditional-header';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'OpenContri — Share What You Build',
  description:
    'The developer-centric social platform where you share your projects, repos, and work-in-progress. Instagram meets GitHub meets StackOverflow, but not cursed.',
  keywords: [
    'developer',
    'github',
    'open source',
    'portfolio',
    'projects',
    'repos',
    'social',
  ],
  authors: [{ name: 'OpenContri' }],
  openGraph: {
    title: 'OpenContri — Share What You Build',
    description:
      'The developer-centric social platform where you share your projects, repos, and work-in-progress.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OpenContri — Share What You Build',
    description:
      'The developer-centric social platform where you share your projects, repos, and work-in-progress.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background text-foreground`}>
        <ThemeProvider>
          <AuthProvider>
            <SmoothScrollProvider>
              <GradientBackground />
              <NoiseOverlay />
              <ConditionalHeader />
              {children}
            </SmoothScrollProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
