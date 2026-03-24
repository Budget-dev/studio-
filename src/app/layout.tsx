'use client';

import type { Metadata } from 'next';
import './globals.css';
import { ChatFloatingButton } from '@/components/ChatFloatingButton';
import { Toaster } from '@/components/ui/toaster';
import { Navigation } from '@/components/Navigation';

// SEO Metadata is handled by Next.js automatically when exported from layouts/pages
// Note: Metadata export is not allowed in 'use client' components. 
// Moving layout-specific UI here and keeping metadata in a separate server-side config if needed, 
// but for this MVP, we prioritize the client-side interactivity.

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
