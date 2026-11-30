'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Briefcase,
  ChevronRight,
  Info,
  RotateCcw,
} from 'lucide-react';
import { AppHeader } from '@/components/AppHeader';
import { INITIAL_TEST_HISTORY } from '@/data/mockData';
import { useApp } from '@/lib/AppContext';

export default function HasilTesPage() {
  const { testHistory, lastAttemptId, trainings } = useApp();

  const attempt = useMemo(() => {
    if (lastAttemptId) {
      const found = testHistory.find((t) => t.id === lastAttemptId);
      if (found) return found;
    }
    return testHistory[0] ?? INITIAL_TEST_HISTORY[1];
  }, [testHistory, lastAttemptId]);

  const gapTrainings = useMemo(() => {
    const gapTerms = attempt.skillGaps.map((g) => g.toLowerCase());
    const matched = trainings.filter((tr) =>
      tr.tags.some((tag) =>
        gapTerms.some(
          (g) =>
            tag.toLowerCase().includes(g) ||
            g.includes(tag.toLowerCase()) ||
            (g.includes('mikrotik') && tag.toLowerCase().includes('mikrotik')) ||
            (g.includes('jaringan') && tag.toLowerCase().includes('jaringan'))
        )
      )
    );
    return (matched.length > 0 ? matched : trainings).slice(0, 3);
  }, [attempt, trainings]);

  return (
    <div className="min-h-dvh flex flex-col bg-light-surface">
      <AppHeader title={`Hasil Asesmen ${attempt.categoryTitle}`} activeNav="tes" />

      <main className="flex-1 w-full max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex items-center justify-between gap-gutter-md">
          <Link
            href="/tes-keterampilan"
            className="inline-flex items-center gap-gutter-xs text-light-primary font-label text-label-md hover:underline"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Kategori Tes</span>
          </Link>
          <span className="font-body text-body-sm text-light-outline">
            Selesai {attempt.completedAt} • {attempt.correctCount}/
            {attempt.totalQuestions} jawaban benar
          </span>
        </div>

        {/* Landscape 2-Column Results Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Left 5 Columns: Score Hero + Strengths/Gaps + Disclaimer + CTA */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <section className="bg-light-primary text-light-on-primary rounded-lg p-gutter-xl flex items-center justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-inverse-primary">
                  Skor Total Kamu
                </span>
                <div className="flex items-baseline gap-gutter-xs">
                  <span className="font-headline text-display-lg tabular-nums">
                    {attempt.totalScore}
                  </span>
                  <span className="font-mono text-title-md text-light-inverse-primary tabular-nums">
                    /100
                  </span>
                </div>
                <span className="font-label text-label-md bg-light-secondary-container text-light-on-secondary-container px-gutter-md py-gutter-xs rounded-full self-start mt-gutter-xs">
                  Level: {attempt.masteryLevel}
                </span>
              </div>
              <div className="w-24 h-24 rounded-full border-4 border-light-secondary-container flex items-center justify-center shrink-0">
                <span className="font-mono text-title-lg text-light-on-primary tabular-nums">
                  {attempt.totalScore}%
                </span>
              </div>
            </section>

            {/* Kekuatan & Skill Gap */}
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <h2 className="font-title text-title-sm text-light-secondary">
                  Kekuatan Utama
                </h2>
                <div className="flex flex-wrap gap-gutter-sm">
                  {attempt.strengths.map((str) => (
                    <span
                      key={str}
                      className="font-label text-label-sm bg-light-secondary-container text-light-on-secondary-container px-gutter-md py-gutter-xs rounded-full"
                    >
                      {str}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-surface-variant">
                <h2 className="font-title text-title-sm text-light-tertiary">
                  Skill Gap yang Perlu Ditutup
                </h2>
                <div className="flex flex-wrap gap-gutter-sm">
                  {attempt.skillGaps.map((gap) => (
                    <span
                      key={gap}
                      className="font-label text-label-sm bg-light-tertiary-container text-light-on-tertiary-container px-gutter-md py-gutter-xs rounded-full"
                    >
                      {gap}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            <aside className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-sm">
              <Info
                className="w-4 h-4 text-light-outline shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Penafian: Hasil asesmen ini bersifat indikatif untuk membantu pemetaan
                kompetensi dan rekomendasi pelatihan, bukan sertifikasi resmi profesi.
              </p>
            </aside>

            <div className="flex gap-gutter-sm">
              <Link
                href="/rekomendasi-pekerjaan"
                className="flex-1 inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md rounded-md font-label text-label-lg hover:bg-light-on-primary-container"
              >
                <Briefcase className="w-4 h-4" aria-hidden="true" />
                <span>Lihat Rekomendasi Kerja</span>
              </Link>
              <Link
                href="/tes-keterampilan"
                aria-label="Ulangi atau pilih tes lain"
                className="inline-flex items-center justify-center gap-gutter-xs border border-light-outline-variant bg-light-surface-container-lowest text-light-primary px-gutter-md py-gutter-md rounded-md font-label text-label-md hover:bg-light-primary-container"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Tes Lain</span>
              </Link>
            </div>
          </div>

          {/* Right 7 Columns: Skill Breakdown + 3 Training Recommendations */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-md">
              <h2 className="font-title text-title-md text-light-on-surface">
                Rincian Skor per Keterampilan
              </h2>
              <div className="flex flex-col gap-gutter-md">
                {attempt.breakdown.map((item) => {
                  const isStrong = item.score >= 70;
                  return (
                    <div key={item.skillTopic} className="flex flex-col gap-gutter-xs">
                      <div className="flex justify-between gap-gutter-sm">
                        <span className="font-body text-body-md text-light-on-surface">
                          {item.skillTopic} ({item.level})
                        </span>
                        <span
                          className={`font-mono text-mono-md tabular-nums shrink-0 ${
                            isStrong ? 'text-light-secondary' : 'text-light-tertiary'
                          }`}
                        >
                          {item.score}/100
                        </span>
                      </div>
                      <div className="w-full h-2.5 bg-light-surface-variant rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            isStrong ? 'bg-light-secondary' : 'bg-light-tertiary'
                          }`}
                          style={{ width: `${item.score}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="flex flex-col gap-gutter-sm">
              <h2 className="font-title text-title-md text-light-on-surface">
                3 Rekomendasi Pelatihan Penutup Gap
              </h2>
              <div className="grid grid-cols-1 gap-gutter-sm">
                {gapTrainings.map((tr) => (
                  <Link
                    key={tr.id}
                    href="/pelatihan"
                    className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-lg p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors"
                  >
                    <div className="flex flex-col gap-gutter-xs">
                      <span
                        className={`font-label text-label-sm ${
                          tr.costType === 'Gratis'
                            ? 'text-light-secondary'
                            : 'text-light-primary'
                        }`}
                      >
                        {tr.costType} • {tr.organizer}
                      </span>
                      <h3 className="font-title text-title-md text-light-on-surface">
                        {tr.title}
                      </h3>
                      <p className="font-body text-body-sm text-light-outline">
                        {tr.registrationPeriod} • {tr.duration}
                      </p>
                    </div>
                    <ChevronRight
                      className="w-5 h-5 text-light-primary shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
