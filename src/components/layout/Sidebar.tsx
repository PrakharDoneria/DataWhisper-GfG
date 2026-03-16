'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bot, Home, Upload, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppContext } from '@/contexts/AppContext';

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Upload Data', href: '/upload', icon: Upload },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { uploadedData } = useAppContext();

  return (
    <div className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:z-50 lg:border-r lg:border-white/10 lg:bg-gradient-to-b from-card/80 to-card/60 lg:backdrop-blur-xl">
      <div className="flex items-center gap-3 h-16 shrink-0 px-6 border-b border-white/10">
        <Bot className="h-8 w-8 text-primary" />
        <span className="text-xl font-bold text-white tracking-tight">DataWhisper</span>
      </div>
      <nav className="flex flex-col flex-1 px-4 py-6">
        <ul role="list" className="flex flex-col flex-1 gap-y-7">
          <li>
            <ul role="list" className="-mx-2 space-y-1">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={cn(
                      pathname === item.href
                        ? 'bg-primary/20 text-primary'
                        : 'text-white/60 hover:text-white hover:bg-white/5',
                      'group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold'
                    )}
                  >
                    <item.icon className="h-6 w-6 shrink-0" aria-hidden="true" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
          {uploadedData && (
            <li className="mt-auto -mx-4">
              <div className="px-6 py-4 border-t border-white/10 text-xs text-white/50 space-y-2">
                  <p className="font-semibold text-white/80">Current Dataset</p>
                  <p className="font-medium text-white truncate">{uploadedData.table_name}</p>
                  <p>{uploadedData.rows_loaded} rows</p>
                  <p className="truncate" title={uploadedData.columns.join(', ')}>
                    Columns: {uploadedData.columns.join(', ')}
                  </p>
              </div>
            </li>
          )}
        </ul>
      </nav>
    </div>
  );
}
