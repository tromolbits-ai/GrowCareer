'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Laptop,
  TrendingUp,
} from 'lucide-react';
import { MobileShell } from '@/components/MobileShell';
import { useApp } from '@/lib/AppContext';
import { calculateProfileCompletion, matchJobToUser } from '@/lib/matching';

export default function BerandaPage() {
  const { authMode, user, jobs, testHistory, trainings } = useApp();

  const firstName =
    authMode === 'guest'
      ? 'Tamu'
      : (user?.name || 'Rizky Pratama').split(' ')[0];

  const completionPct = useMemo(
    () => (user && authMode !== 'guest' ? calculateProfileCompletion(user) : 20),
    [user, authMode]
  );

  const lastTest = testHistory[0] ?? null;

  const topMatches = useMemo(() => {
    const activeJobs = jobs.filter((j) => j.isActive && !j.isHiddenByReport);
    return activeJobs
      .map((job) => matchJobToUser(job, user, testHistory))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }, [jobs, user, testHistory]);

  const suggestedTrainings = useMemo(
    () => trainings.filter((t) => t.status === 'Buka').slice(0, 3),
    [trainings]
  );

  return (
    <MobileShell title={`Halo, ${firstName}!`} activeNav="beranda">
      {/* Visual Welcome Banner */}
      <section className="bg-light-surface-container-lowest bg-dot-pattern border border-light-outline-variant rounded-xl p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center shadow-sm">
        <div className="md:col-span-7 flex flex-col gap-gutter-sm">
          <span className="inline-flex items-center gap-1 self-start font-label text-label-sm bg-light-secondary-container text-light-on-secondary-container px-gutter-sm py-0.5 rounded-full">
            Dasbor Karier Personal
          </span>
          <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-light-primary">
            Langkah Nyata Menuju Pekerjaan Pertama Anda
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
            Pantau kelengkapan profil, hasil asesmen keterampilan, lowongan
            terkurasi tanpa pengalaman, serta pelatihan yang paling relevan dengan
            kebutuhan industri.
          </p>
          <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
            <Link
              href="/tes-keterampilan"
              className="btn-gradient-primary inline-flex items-center gap-1.5 text-light-on-primary px-gutter-md py-gutter-sm rounded-md font-label text-label-sm shadow-sm"
            >
              <span>Mulai Tes Skill</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/cari-lowongan"
              className="inline-flex items-center gap-1.5 border border-light-outline-variant bg-light-surface-container-low text-light-primary px-gutter-md py-gutter-sm rounded-md font-label text-label-sm hover:bg-light-primary-container transition-colors"
            >
              <span>Eksplor Lowongan</span>
            </Link>
          </div>
        </div>
        <div className="md:col-span-5">
          <div className="rounded-lg overflow-hidden border border-light-surface-variant bg-light-surface">
            <img
              src="/images/beranda-banner.jpg"
              alt="Ilustrasi perkembangan karier dan pencocokan kerja di Beranda GrowCareer"
              className="w-full h-44 md:h-48 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Top Landscape Summary Grid: Profile Completion + Last Test + BPS Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Kelengkapan Profil Card */}
        <section
          aria-labelledby="profil-progress-title"
          className="lg:col-span-5 bg-gradient-to-br from-light-primary via-light-on-primary-container to-match-teal text-light-on-primary rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md shadow-sm"
        >
          <div className="flex items-start justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2
                id="profil-progress-title"
                className="font-title text-title-md text-light-on-primary"
              >
                Kelengkapan Profil
              </h2>
              <p className="font-body text-body-sm text-light-inverse-primary">
                {authMode === 'guest'
                  ? 'Masuk atau daftar agar rekomendasi pekerjaan dan hasil tes tersimpan.'
                  : completionPct < 100
                    ? 'Tambahkan sertifikat atau pengalaman magang agar rekomendasi makin akurat.'
                    : 'Profil Anda sudah lengkap! Rekomendasi karier bekerja optimal.'}
              </p>
            </div>
            <span className="font-mono text-mono-md text-light-on-primary bg-light-on-primary-container/40 px-gutter-sm py-gutter-xs rounded-full tabular-nums shrink-0">
              {completionPct}%
            </span>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <div
              className="w-full h-2.5 bg-light-on-primary/20 rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={completionPct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full bg-light-secondary-container rounded-full transition-all duration-surface-enter"
                style={{ width: `${completionPct}%` }}
              />
            </div>

            <div className="flex justify-end">
              <Link
                href={authMode === 'guest' ? '/login' : '/profil'}
                className="inline-flex items-center gap-gutter-xs bg-light-surface-container-lowest text-light-primary px-gutter-md py-gutter-sm rounded-md font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change"
              >
                <span>
                  {authMode === 'guest' ? 'Masuk / Daftar' : 'Lengkapi Profil'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Ringkasan Hasil Tes Keterampilan Terakhir */}
        <section
          aria-labelledby="last-test-title"
          className="card-interactive lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md"
        >
          <div className="flex items-center justify-between">
            <h2
              id="last-test-title"
              className="font-title text-title-md text-light-on-surface"
            >
              Hasil Tes Terakhir
            </h2>
            <Link
              href="/tes-keterampilan"
              className="font-label text-label-sm text-light-primary hover:underline"
            >
              Semua Tes
            </Link>
          </div>

          {lastTest ? (
            <>
              <div className="flex items-start justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-md">
                  <div className="w-10 h-10 rounded-md bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                    <Laptop className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-title text-title-md text-light-on-surface">
                      {lastTest.categoryTitle}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Dikerjakan {lastTest.completedAt}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                    Skor {lastTest.totalScore}
                  </span>
                  <span className="font-label text-label-sm text-light-on-secondary-container bg-light-secondary-container px-gutter-sm py-0.5 rounded-full">
                    {lastTest.masteryLevel}
                  </span>
                </div>
              </div>
              <footer className="pt-gutter-sm border-t border-light-surface-variant flex items-center justify-between gap-gutter-md">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {lastTest.skillGaps.length} skill gap ditemukan
                </span>
                <Link
                  href="/hasil-tes"
                  className="inline-flex items-center gap-gutter-xs text-light-primary font-label text-label-md hover:underline"
                >
                  <span>Lihat Detail &amp; Gap</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </footer>
            </>
          ) : (
            <div className="flex flex-col justify-between gap-gutter-sm flex-1">
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Belum ada riwayat tes. Ikuti tes singkat (&lt; 20 menit) untuk
                memetakan kekuatan dan skill gap Anda.
              </p>
              <Link
                href="/tes-keterampilan"
                className="self-start inline-flex items-center gap-gutter-xs bg-light-primary text-light-on-primary px-gutter-md py-gutter-sm rounded-md font-label text-label-md"
              >
                <span>Mulai Tes Pertama</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </section>

        {/* Shortcut ke Tren Pasar Kerja BPS */}
        <Link
          href="/tren-pasar-kerja"
          className="card-interactive lg:col-span-3 bg-light-primary-container border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-light-primary"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <BarChart3 className="w-5 h-5" aria-hidden="true" />
            </div>
            <span className="font-mono text-mono-md text-light-primary">
              BPS 2025
            </span>
          </div>
          <div>
            <p className="font-title text-title-md text-light-on-primary-container">
              Tren Pasar Kerja
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
              Lihat grafik TPT &amp; sektor penyerap tenaga kerja di Lampung dan
              Nasional.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 font-label text-label-sm text-light-primary">
            Buka Statistik <ChevronRight className="w-4 h-4" />
          </span>
        </Link>
      </div>

      {/* Main Landscape 2-Column Workspace: Top Jobs + Gap Trainings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Rekomendasi Pekerjaan Teratas */}
        <section
          aria-labelledby="top-jobs-title"
          className="lg:col-span-7 flex flex-col gap-gutter-sm"
        >
          <div className="flex items-center justify-between">
            <h2
              id="top-jobs-title"
              className="font-title text-title-md text-light-on-surface"
            >
              Rekomendasi Pekerjaan Teratas
            </h2>
            <Link
              href="/rekomendasi-pekerjaan"
              className="font-label text-label-md text-light-primary hover:underline"
            >
              Lihat Semua
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-gutter-md">
            {topMatches.map((match) => (
              <Link
                key={match.job.id}
                href={`/detail-lowongan/${match.job.id}`}
                className="card-interactive bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
              >
                <header className="flex items-start justify-between gap-gutter-sm">
                  <div className="flex items-start gap-gutter-md">
                    <div className="w-10 h-10 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center font-headline text-title-sm shrink-0">
                      {match.job.companyInitials}
                    </div>
                    <div>
                      <h3 className="font-title text-title-md text-light-on-surface">
                        {match.job.title}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {match.job.company} • {match.job.location}
                      </p>
                    </div>
                  </div>
                  <span
                    role="status"
                    className="inline-flex items-center gap-gutter-xs bg-light-secondary-container text-light-on-secondary-container px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm shrink-0"
                  >
                    {match.score}% •{' '}
                    {match.category === 'Kecocokan Tinggi'
                      ? 'Tinggi'
                      : match.category}
                  </span>
                </header>

                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {match.reasons.join(' • ')}
                </p>

                {match.skillGaps.length > 0 && (
                  <div className="flex flex-wrap items-center gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-tertiary-container bg-light-tertiary-container px-gutter-sm py-gutter-xs rounded-full inline-flex items-center gap-gutter-xs">
                      <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
                      Perlu ditingkatkan: {match.skillGaps[0]}
                    </span>
                  </div>
                )}
              </Link>
            ))}
          </div>
        </section>

        {/* Saran Pelatihan Penutup Gap */}
        <section
          aria-labelledby="training-suggest-title"
          className="lg:col-span-5 flex flex-col gap-gutter-sm"
        >
          <div className="flex items-center justify-between">
            <h2
              id="training-suggest-title"
              className="font-title text-title-md text-light-on-surface"
            >
              Saran Pelatihan Penutup Gap
            </h2>
            <Link
              href="/pelatihan"
              className="font-label text-label-md text-light-primary hover:underline"
            >
              Jelajahi
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-gutter-md">
            {suggestedTrainings.map((item) => (
              <Link
                key={item.id}
                href="/pelatihan"
                className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-lg p-gutter-lg flex flex-col gap-gutter-sm transition-colors duration-state-change"
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span
                    className={`font-label text-label-sm px-gutter-sm py-0.5 rounded-full ${item.tabType === 'pemerintah'
                        ? 'bg-light-secondary-container text-light-on-secondary-container'
                        : 'bg-light-primary-container text-light-on-primary-container'
                      }`}
                  >
                    {item.tabType === 'pemerintah'
                      ? 'Program Pemerintah'
                      : 'Pelatihan Kompetensi'}{' '}
                    • {item.costType}
                  </span>
                  {item.isVerified && (
                    <span className="font-label text-label-sm text-light-primary inline-flex items-center gap-gutter-xs">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Terverifikasi
                    </span>
                  )}
                </div>
                <h3 className="font-title text-title-sm text-light-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {item.organizer} • {item.registrationPeriod}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </MobileShell>
  );
}
