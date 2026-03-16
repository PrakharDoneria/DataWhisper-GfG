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
            <div className="absolute inset-0 bg-gradient-to-br from-background via-black to-background opacity-50 -z-10" />
            <div className="absolute top-0 left-0 w-2/3 h-2/3 bg-radial-gradient from-primary/15 to-transparent blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2 -z-10"></div>
            <div className="absolute bottom-0 right-0 w-2/3 h-2/3 bg-radial-gradient from-accent/15 to-transparent blur-3xl pointer-events-none translate-x-1/2 translate-y-1/2 -z-10"></div>
            
            <Sidebar />
            <MobileNav />

            <div className="lg:pl-64 flex flex-col flex-1">
              <Header />
              <main className="flex-1 py-6 px-4 sm:px-6 lg:px-8">
                <div className="mx-auto w-full">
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
