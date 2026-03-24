'use client';

import './globals.css';
import { ChatFloatingButton } from '@/components/ChatFloatingButton';
import { Toaster } from '@/components/ui/toaster';
import { Navigation } from '@/components/Navigation';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <title>GameSpec Guard | Can You Run It? World #1 AI Spec Analyzer</title>
        <meta name="description" content="Instant AI-powered PC specification analyzer. Check game compatibility, get hardware upgrade advice, and play any game on our World #1 Cloud Nodes." />
        <meta name="keywords" content="PC Requirements, Can I Run It, Game Compatibility, Hardware Audit, Cloud Gaming, GPU Check, RAM Upgrade" />
        
        {/* World-Class SEO: OpenGraph */}
        <meta property="og:title" content="GameSpec Guard | Pro AI Hardware Analysis" />
        <meta property="og:description" content="Definitive game compatibility verdicts and hardware optimization protocols." />
        <meta property="og:image" content="https://picsum.photos/seed/guard-seo/1200/630" />
        <meta property="og:type" content="website" />
        
        {/* World-Class SEO: Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="GameSpec Guard | AI Hardware Diagnostics" />
        <meta name="twitter:description" content="Paste your specs, pick a game, get a verdict. We got you, bro." />
        <meta name="twitter:image" content="https://picsum.photos/seed/guard-seo/1200/630" />

        {/* Themed Favicon (Shield Emoji SVG) */}
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🛡️</text></svg>" />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Space+Grotesk:wght@300;400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground selection:bg-foreground selection:text-background overflow-x-hidden">
        <Navigation />
        {children}
        <ChatFloatingButton />
        <Toaster />
      </body>
    </html>
  );
}
