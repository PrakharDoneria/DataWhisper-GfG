import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { AppProvider } from '@/contexts/AppContext';
import Sidebar from '@/components/layout/Sidebar';
import MobileNav from '@/components/layout/MobileNav';
import Header from '@/components/layout/Header';

export const metadata: Metadata = {
  title: 'DataWhisper Dashboard',
  description: 'Conversational BI Dashboard',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Roboto+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="h-full font-body antialiased bg-background text-foreground">
        <AppProvider>
          <div className="relative isolate min-h-screen">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-black/5 via-primary/5 to-accent/5 pointer-events-none -z-10"></div>
            <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-radial-gradient from-primary/10 to-transparent blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2 -z-10"></div>
            <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-radial-gradient from-accent/10 to-transparent blur-3xl pointer-events-none translate-x-1/2 translate-y-1/2 -z-10"></div>
            
            <Sidebar />
            <MobileNav />

            <div className="lg:pl-64 flex flex-col flex-1">
              <Header />
              <main className="flex-1 py-10 px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl animate-fade-in-up">
                  {children}
                </div>
              </main>
            </div>
          </div>
          <Toaster />
        </AppProvider>
      </body>
    </html>
  );
}
