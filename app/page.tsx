'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  LogIn,
  Search,
  Shield,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import { useApp } from '@/lib/AppContext';

const CAREER_STEPS = [
  {
    step: '01',
    title: 'Profil Pendidikan & Skill',
    desc: 'Catat jenjang SMA/SMK/D3/S1, jurusan, dan domisili Anda dengan perlindungan data UU PDP.',
    icon: ShieldCheck,
  },
  {
    step: '02',
    title: 'Tes Keterampilan (< 20 Menit)',
    desc: 'Ukur kemampuan Digital, Technical, Communication, dan Analytical untuk memetakan skill gap.',
    icon: ClipboardCheck,
  },
  {
    step: '03',
    title: 'Rekomendasi Kerja Transparan',
    desc: 'Lihat kecocokan pekerjaan entry-level tanpa pengalaman beserta alasan dan gap skill.',
    icon: Briefcase,
  },
  {
    step: '04',
    title: 'Pelatihan & Program Pemerintah',
    desc: 'Tutup kekurangan skill melalui kurasi pelatihan BBPVP/BLK, Kominfo DTS, dan Prakerja.',
    icon: GraduationCap,
  },
];

export default function WelcomePage() {
  const router = useRouter();
  const { authMode, user, continueAsGuest } = useApp();

  const handleGuestExplore = () => {
    continueAsGuest();
    router.push('/cari-lowongan');
  };

  return (
    <div className="min-h-dvh flex flex-col bg-light-surface text-light-on-surface">
      {/* Top Landscape Navigation Bar */}
      <header className="sticky top-0 z-20 bg-light-surface-container-lowest/95 backdrop-blur border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-md">
          <Link href="/" className="flex items-center gap-gutter-sm">
            <div className="w-10 h-10 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center">
              <GraduationCap className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-title-md text-light-primary">
                GrowCareer
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant hidden sm:inline">
                Jembatan Pendidikan &amp; Karier Indonesia
              </span>
            </div>
          </Link>

          <nav
            aria-label="Navigasi Halaman Awal"
            className="hidden md:flex items-center gap-gutter-lg"
          >
            <button
              type="button"
              onClick={handleGuestExplore}
              className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary"
            >
              Lowongan Terbuka
            </button>
            <Link
              href="/tren-pasar-kerja"
              className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary"
            >
              Tren Pasar Kerja BPS
            </Link>
            <Link
              href="/pelatihan"
              className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary"
            >
              Pelatihan &amp; Program
            </Link>
          </nav>

          <div className="flex items-center gap-gutter-sm">
            <Link
              href={authMode === 'admin' ? '/admin-dashboard' : '/admin-login'}
              aria-label="Portal Admin Internal"
              className="hidden sm:inline-flex items-center gap-1.5 px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary font-label text-label-sm"
            >
              <Shield className="w-4 h-4" />
              <span>Admin</span>
            </Link>
            <Link
              href="/registrasi"
              className="hidden sm:inline-flex items-center gap-1.5 px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant text-light-primary hover:bg-light-primary-container font-label text-label-md"
            >
              <span>Daftar</span>
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary hover:bg-light-on-primary-container font-label text-label-md"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>Masuk</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Landscape Hero Section */}
      <main className="flex-1 flex items-center">
        <div className="max-w-7xl mx-auto w-full px-gutter-lg md:px-gutter-xl py-gutter-xl md:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Left Column: Welcome & Primary CTAs */}
          <section className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-xs self-start bg-light-primary-container text-light-on-primary-container px-gutter-md py-gutter-xs rounded-full font-label text-label-sm">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Untuk Lulusan SMA/SMK, Mahasiswa &amp; Fresh Graduate</span>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-primary text-balance">
                Selamat Datang di GrowCareer
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-xl">
                Platform terpadu untuk mengukur kesiapan keterampilan Anda secara
                indikatif, menemukan lowongan kerja terverifikasi yang menerima tanpa
                pengalaman, serta menutup <em>skill gap</em> melalui pelatihan dan
                program resmi pemerintah.
              </p>
            </div>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md rounded-md font-label text-label-lg hover:bg-light-on-primary-container transition-colors"
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                <span>Masuk ke Laman Login</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                href="/registrasi"
                className="inline-flex items-center justify-center gap-gutter-sm bg-light-surface-container-lowest border border-light-outline-variant text-light-primary px-gutter-lg py-gutter-md rounded-md font-label text-label-lg hover:bg-light-primary-container transition-colors"
              >
                <UserPlus className="w-4 h-4" aria-hidden="true" />
                <span>Daftar Akun Baru</span>
              </Link>

              <button
                type="button"
                onClick={handleGuestExplore}
                className="inline-flex items-center justify-center gap-gutter-xs text-light-secondary hover:underline px-gutter-sm py-gutter-sm font-label text-label-md"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
                <span>Jelajahi Lowongan Tanpa Login</span>
              </button>
            </div>

            {authMode === 'authenticated' && user && (
              <div className="bg-light-secondary-container/70 border border-light-secondary/30 rounded-md px-gutter-md py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="font-body text-body-sm text-light-on-secondary-container">
                  Sesi aktif terdeteksi sebagai <strong>{user.name}</strong>.
                </span>
                <Link
                  href="/beranda"
                  className="font-label text-label-sm text-light-secondary hover:underline"
                >
                  Langsung ke Dashboard Beranda →
                </Link>
              </div>
            )}

            {/* Official Sources & Compliance Trust Bar */}
            <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-light-outline">
                Sumber Kurasi Resmi &amp; Kepatuhan Data:
              </span>
              <div className="flex flex-wrap gap-gutter-sm">
                {[
                  'Karirhub Kemnaker',
                  'Disnaker Lampung',
                  'BBPVP / BLK Bandar Lampung',
                  'Kominfo DTS',
                  'Referensi BPS',
                  'Patuh UU PDP No. 27/2022',
                ].map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1 font-label text-label-sm bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant px-gutter-md py-1 rounded-full"
                  >
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-light-secondary"
                      aria-hidden="true"
                    />
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Right Column: Landscape 2x2 Career Loop Overview */}
          <section className="lg:col-span-6 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-lg shadow-sm">
            <div className="flex items-center justify-between gap-gutter-md">
              <div>
                <h2 className="font-headline text-headline-md-mobile text-light-primary">
                  Alur Terpadu GrowCareer
                </h2>
                <p className="font-body text-body-sm text-light-outline">
                  Dari pemetaan kompetensi hingga siap melamar kerja pertama.
                </p>
              </div>
              <Link
                href="/tren-pasar-kerja"
                className="inline-flex items-center gap-1 font-label text-label-sm bg-light-primary-container text-light-primary px-gutter-md py-1.5 rounded-full hover:opacity-90 shrink-0"
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Data BPS</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {CAREER_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.step}
                    className="rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg flex flex-col gap-gutter-sm"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-9 h-9 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-label-md text-light-outline">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-title text-title-sm text-light-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {item.desc}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-md">
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Penafian: Hasil asesmen bersifat indikatif untuk pemetaan kompetensi,
                bukan sertifikasi resmi profesi.
              </p>
              <Link
                href="/login"
                className="font-label text-label-sm text-light-primary hover:underline shrink-0"
              >
                Mulai →
              </Link>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-body-sm text-light-outline">
          <span>© 2026 GrowCareer Indonesia • Konteks Lokal Bandar Lampung &amp; Nasional</span>
          <span>Know Your Skills. Find Your Career. Build Your Future.</span>
        </div>
      </footer>
    </div>
  );
}
