
import type { Metadata } from 'next';
import './globals.css';
import { ChatFloatingButton } from '@/components/ChatFloatingButton';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'GameSpec Guard | Can You Run It? World #1 AI Spec Analyzer',
  description: 'Instant AI-powered PC specification analyzer. Check game compatibility, get hardware upgrade advice, and play any game on our World #1 Cloud Nodes.',
  keywords: ['PC Requirements', 'Can I Run It', 'Game Compatibility', 'Hardware Audit', 'Cloud Gaming', 'GPU Check', 'RAM Upgrade'],
  openGraph: {
    title: 'GameSpec Guard | Pro AI Hardware Analysis',
    description: 'Definitive game compatibility verdicts and hardware optimization protocols.',
    type: 'website',
    images: ['https://picsum.photos/seed/guard-seo/1200/630'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GameSpec Guard | AI Hardware Diagnostics',
    description: 'Paste your specs, pick a game, get a verdict. We got you, bro.',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Space+Grotesk:wght@300;400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground selection:bg-foreground selection:text-background">
        {children}
        <ChatFloatingButton />
        <Toaster />
      </body>
    </html>
  );
}
