'use client';

import React from 'react';
import { AppHeader } from '@/components/AppHeader';
import { BottomNav, BottomNavKey } from '@/components/BottomNav';
import { LowerBar } from '@/components/LowerBar';

interface MobileShellProps {
  title: string;
  activeNav: BottomNavKey;
  children: React.ReactNode;
}

export function MobileShell({ title, activeNav, children }: MobileShellProps) {
  return (
    <div className="min-h-dvh flex flex-col bg-light-surface bg-ambient-mesh">
      <AppHeader title={title} activeNav={activeNav} />
      <main className="flex-1 w-full max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-lg">
        {children}
      </main>
      <LowerBar />
      <BottomNav active={activeNav} />
    </div>
  );
}
