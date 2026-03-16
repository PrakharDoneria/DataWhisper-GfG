'use client';

import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/contexts/AppContext';

export default function Header() {
  const { setSidebarOpen } = useAppContext();

  return (
    <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-white/10 bg-background/80 px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8 lg:hidden backdrop-blur-lg">
      <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(true)} className="-m-2.5 p-2.5 text-white/80 lg:hidden">
        <span className="sr-only">Open sidebar</span>
        <Menu className="h-6 w-6" aria-hidden="true" />
      </Button>
      <div className="flex-1 text-sm font-semibold leading-6 text-white">Dashboard</div>
    </div>
  );
}
