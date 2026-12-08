'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  GraduationCap,
  LogIn,
  Search,
  Shield,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import { useApp } from '@/lib/AppContext';

export default function WelcomePage() {
  const router = useRouter();
  const { authMode, user, continueAsGuest } = useApp();

  const handleGuestExplore = () => {
    continueAsGuest();
    router.push('/cari-lowongan');
  };

  return (
    <div className="relative min-h-dvh flex flex-col bg-light-surface text-light-on-surface overflow-hidden">
      {/* Full-screen background photo with subtle opacity & soft gradient scrim */}
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        <img
          src="/images/hero-career.jpg"
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-light-surface/85 via-light-surface/75 to-light-surface/95" />
      </div>

      {/* Simple Top Navigation Bar */}
      <header className="relative z-10 border-b border-light-outline-variant/60 bg-light-surface-container-lowest/75 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-md">
          <Link href="/" className="flex items-center gap-gutter-sm">
            <div className="w-9 h-9 rounded-md bg-gradient-to-br from-light-primary to-match-teal text-light-on-primary flex items-center justify-center shadow-sm">
              <GraduationCap className="w-5 h-5" aria-hidden="true" />
            </div>
            <span className="font-headline text-title-md text-light-primary">
              GrowCareer
            </span>
          </Link>

          <div className="flex items-center gap-gutter-sm">
            <Link
              href={authMode === 'admin' ? '/admin-dashboard' : '/admin-login'}
              aria-label="Portal Admin Internal"
              className="hidden sm:inline-flex items-center gap-1.5 px-gutter-md py-gutter-sm rounded-md text-light-on-surface-variant hover:text-light-primary font-label text-label-sm"
            >
              <Shield className="w-4 h-4" />
              <span>Admin</span>
            </Link>
            <Link
              href="/registrasi"
              className="hidden sm:inline-flex items-center gap-1.5 px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-lowest/80 text-light-primary hover:bg-light-primary-container font-label text-label-md"
            >
              <span>Daftar</span>
            </Link>
            <Link
              href="/login"
              className="btn-gradient-primary inline-flex items-center gap-1.5 px-gutter-lg py-gutter-sm rounded-md text-light-on-primary font-label text-label-md"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>Masuk</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Clean Centered Welcome Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-gutter-lg md:px-gutter-xl py-section">
        <section className="max-w-2xl w-full text-center flex flex-col items-center gap-gutter-lg">
          <div className="inline-flex items-center gap-gutter-xs bg-light-primary-container/90 text-light-on-primary-container px-gutter-md py-gutter-xs rounded-full font-label text-label-sm border border-light-outline-variant/60">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Untuk Lulusan SMA/SMK, Mahasiswa &amp; Fresh Graduate</span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-primary text-balance">
            Selamat Datang di GrowCareer
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-xl">
            Petakan keterampilan Anda, temukan lowongan kerja ramah lulusan baru,
            dan ikuti pelatihan terverifikasi dalam satu platform sederhana.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-xs">
            <Link
              href="/login"
              className="btn-gradient-primary inline-flex items-center justify-center gap-gutter-sm text-light-on-primary px-gutter-xl py-gutter-md rounded-md font-label text-label-lg shadow-sm"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>Masuk ke Akun</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              href="/registrasi"
              className="inline-flex items-center justify-center gap-gutter-sm bg-light-surface-container-lowest/90 border border-light-outline-variant text-light-primary px-gutter-lg py-gutter-md rounded-md font-label text-label-lg hover:bg-light-primary-container transition-colors"
            >
              <UserPlus className="w-4 h-4" aria-hidden="true" />
              <span>Daftar Baru</span>
            </Link>
          </div>

          <button
            type="button"
            onClick={handleGuestExplore}
            className="inline-flex items-center justify-center gap-gutter-xs text-light-secondary hover:underline px-gutter-sm py-gutter-xs font-label text-label-md"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>Jelajahi Lowongan Tanpa Login</span>
          </button>

          {authMode === 'authenticated' && user && (
            <div className="bg-light-secondary-container/85 backdrop-blur-sm border border-light-secondary/30 rounded-md px-gutter-lg py-gutter-sm flex flex-wrap items-center justify-center gap-gutter-sm">
              <span className="font-body text-body-sm text-light-on-secondary-container">
                Masuk sebagai <strong>{user.name}</strong>
              </span>
              <Link
                href="/beranda"
                className="font-label text-label-sm text-light-secondary hover:underline"
              >
                Lanjut ke Beranda →
              </Link>
            </div>
          )}
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="relative z-10 border-t border-light-outline-variant/60 bg-light-surface-container-lowest/75 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-body-sm text-light-outline">
          <span>© 2026 GrowCareer Indonesia</span>
          <span>Know Your Skills. Find Your Career.</span>
        </div>
      </footer>
    </div>
  );
}
