'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Bell,
  CheckCheck,
  GraduationCap,
  Shield,
  X,
} from 'lucide-react';
import { useApp } from '@/lib/AppContext';
import { BottomNavKey } from '@/components/BottomNav';

interface AppHeaderProps {
  title: string;
  activeNav?: BottomNavKey;
}

const DESKTOP_LINKS: { key: BottomNavKey | 'rekomendasi' | 'tren'; label: string; href: string }[] = [
  { key: 'beranda', label: 'Beranda', href: '/beranda' },
  { key: 'lowongan', label: 'Cari Lowongan', href: '/cari-lowongan' },
  { key: 'rekomendasi', label: 'Rekomendasi', href: '/rekomendasi-pekerjaan' },
  { key: 'tes', label: 'Tes Skill', href: '/tes-keterampilan' },
  { key: 'pelatihan', label: 'Pelatihan', href: '/pelatihan' },
  { key: 'tren', label: 'Tren BPS', href: '/tren-pasar-kerja' },
  { key: 'profil', label: 'Profil', href: '/profil' },
];

export function AppHeader({ title, activeNav }: AppHeaderProps) {
  const pathname = usePathname();
  const {
    authMode,
    user,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
  } = useApp();
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = notifications.filter((n) => n.unread).length;
  const initials = authMode === 'guest' ? 'TM' : user?.initials || 'RP';

  return (
    <>
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest/90 backdrop-blur-md border-b border-light-outline-variant/80 shadow-[0_2px_12px_-4px_rgba(11,28,48,0.06)]">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-md">
          {/* Left: Brand & Current Page Title */}
          <div className="flex items-center gap-gutter-md min-w-0">
            <Link
              href="/"
              aria-label="Halaman Selamat Datang GrowCareer"
              className="w-10 h-10 rounded-md bg-gradient-to-br from-light-primary to-match-teal text-light-on-primary flex items-center justify-center shrink-0 shadow-sm"
            >
              <GraduationCap className="w-5 h-5" aria-hidden="true" />
            </Link>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-gutter-xs">
                <Link
                  href="/"
                  className="font-label text-label-sm text-light-on-surface-variant hover:text-light-primary"
                >
                  GrowCareer
                </Link>
                {authMode === 'guest' && (
                  <span className="font-label text-label-sm bg-light-tertiary-container text-light-on-tertiary-container px-gutter-sm py-0.5 rounded-full">
                    Mode Tamu
                  </span>
                )}
              </div>
              <h1 className="font-headline text-headline-md-mobile text-light-primary truncate">
                {title}
              </h1>
            </div>
          </div>

          {/* Center: Landscape Horizontal Navigation (md and above) */}
          <nav
            aria-label="Navigasi Landscape"
            className="hidden lg:flex items-center gap-gutter-xs bg-light-surface-container-low p-1 rounded-lg border border-light-outline-variant/60"
          >
            {DESKTOP_LINKS.map((item) => {
              const isActive =
                pathname === item.href ||
                (pathname.startsWith('/detail-lowongan') &&
                  item.href === '/cari-lowongan') ||
                ((pathname === '/pengerjaan-tes' || pathname === '/hasil-tes') &&
                  item.href === '/tes-keterampilan') ||
                (pathname === '/' && item.key === activeNav);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-gutter-md py-1.5 rounded-md font-label text-label-sm whitespace-nowrap transition-all duration-state-change ${isActive
                      ? 'bg-light-primary text-light-on-primary shadow-sm'
                      : 'text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container-lowest'
                    }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Admin, Notifications & Profile */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <Link
              href={authMode === 'admin' ? '/admin-dashboard' : '/admin-login'}
              aria-label="Portal Admin Internal"
              title="Portal Admin Internal"
              className="inline-flex items-center gap-1.5 px-gutter-sm md:px-gutter-md h-9 rounded-full bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-primary-container hover:text-light-primary transition-colors duration-state-change"
            >
              <Shield className="w-4 h-4" aria-hidden="true" />
              <span className="hidden xl:inline font-label text-label-sm">
                Admin
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setNotifOpen(true)}
              aria-label={`Notifikasi (${unreadCount} belum dibaca)`}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-primary-container hover:text-light-primary transition-colors duration-state-change"
            >
              <Bell className="w-5 h-5" aria-hidden="true" />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-light-tertiary border-2 border-light-surface-container-lowest" />
              )}
            </button>

            <Link
              href={authMode === 'guest' ? '/login' : '/profil'}
              aria-label={
                authMode === 'guest'
                  ? 'Masuk ke Akun'
                  : `Menu Profil ${user?.name || 'Pengguna'}`
              }
              className="inline-flex items-center gap-gutter-xs h-10 px-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-on-primary-container transition-colors duration-state-change"
            >
              <span>{initials}</span>
              <span className="hidden md:inline font-label text-label-sm">
                {authMode === 'guest'
                  ? 'Masuk'
                  : (user?.name || 'Profil').split(' ')[0]}
              </span>
            </Link>
          </div>
        </div>

        {/* Medium Tablet Landscape Sub-nav (md to lg) */}
        <nav
          aria-label="Navigasi Tablet"
          className="hidden md:flex lg:hidden max-w-7xl mx-auto px-gutter-lg pb-gutter-sm items-center gap-gutter-xs overflow-x-auto no-scrollbar"
        >
          {DESKTOP_LINKS.map((item) => {
            const isActive =
              pathname === item.href ||
              (pathname.startsWith('/detail-lowongan') &&
                item.href === '/cari-lowongan') ||
              ((pathname === '/pengerjaan-tes' || pathname === '/hasil-tes') &&
                item.href === '/tes-keterampilan');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-gutter-md py-1 rounded-full font-label text-label-sm whitespace-nowrap ${isActive
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-low text-light-on-surface-variant'
                  }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      {notifOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-scrim/40 flex items-end sm:items-center justify-center p-gutter-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="notif-modal-title"
        >
          <div className="w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden shadow-lg">
            <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between">
              <div>
                <h2
                  id="notif-modal-title"
                  className="font-title text-title-md text-light-on-surface"
                >
                  Notifikasi
                </h2>
                <p className="font-body text-body-sm text-light-outline">
                  {unreadCount} pembaruan belum dibaca
                </p>
              </div>
              <div className="flex items-center gap-gutter-sm">
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="inline-flex items-center gap-1 font-label text-label-sm text-light-primary hover:underline"
                  >
                    <CheckCheck className="w-4 h-4" />
                    Tandai dibaca
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setNotifOpen(false)}
                  aria-label="Tutup notifikasi"
                  className="w-8 h-8 rounded-full bg-light-surface-container-low text-light-on-surface flex items-center justify-center hover:bg-light-primary-container"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="divide-y divide-light-surface-variant max-h-80 overflow-y-auto">
              {notifications.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    markNotificationRead(item.id);
                    setNotifOpen(false);
                  }}
                  className={`block px-gutter-lg py-gutter-md hover:bg-light-surface transition-colors ${item.unread ? 'bg-light-primary-container/40' : ''
                    }`}
                >
                  <div className="flex items-start justify-between gap-gutter-sm">
                    <p className="font-title text-title-sm text-light-on-surface">
                      {item.title}
                    </p>
                    {item.unread && (
                      <span className="w-2 h-2 rounded-full bg-light-tertiary shrink-0 mt-1.5" />
                    )}
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                    {item.body}
                  </p>
                  <span className="font-body text-body-sm text-light-outline mt-1 block">
                    {item.time}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
