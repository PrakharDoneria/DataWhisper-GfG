'use client';

import { createContext, useState, useContext, type ReactNode, type Dispatch, type SetStateAction } from 'react';
import type { UploadSuccessData } from '@/lib/types';

interface AppContextType {
  uploadedData: UploadSuccessData | null;
  setUploadedData: Dispatch<SetStateAction<UploadSuccessData | null>>;
  isSidebarOpen: boolean;
  setSidebarOpen: Dispatch<SetStateAction<boolean>>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [uploadedData, setUploadedData] = useState<UploadSuccessData | null>(null);
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <AppContext.Provider value={{ uploadedData, setUploadedData, isSidebarOpen, setSidebarOpen }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
