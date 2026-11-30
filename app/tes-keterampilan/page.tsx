'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  BarChart3,
  Clock,
  Laptop,
  MessageSquare,
  Play,
  Wrench,
} from 'lucide-react';
import { MobileShell } from '@/components/MobileShell';
import { ASSESSMENT_CATEGORIES } from '@/data/mockData';
import { useApp } from '@/lib/AppContext';
import { AssessmentCategoryId } from '@/types';

const ICON_MAP = {
  devices: Laptop,
  wrench: Wrench,
  message: MessageSquare,
  chart: BarChart3,
};

export default function TesKeterampilanPage() {
  const router = useRouter();
  const {
    authMode,
    questions,
    testHistory,
    activeTestSession,
    startAssessment,
    showToast,
  } = useApp();

  const handleStart = (categoryId: AssessmentCategoryId, forceNew = false) => {
    if (authMode === 'guest') {
      showToast(
        'Silakan masuk atau daftar terlebih dahulu untuk mengerjakan tes keterampilan.',
        'warning'
      );
      router.push('/login');
      return;
    }
    startAssessment(categoryId, forceNew);
    router.push('/pengerjaan-tes');
  };

  return (
    <MobileShell title="Tes Keterampilan" activeNav="tes">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          Pilih kategori asesmen untuk memetakan kekuatan dan skill gap kamu sebelum
          melamar kerja.
        </p>

        {testHistory.length > 0 && (
          <Link
            href="/hasil-tes"
            className="inline-flex items-center gap-gutter-sm bg-light-surface-container-lowest border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm font-label text-label-md text-light-primary hover:bg-light-primary-container shrink-0"
          >
            <span>
              Riwayat Terakhir: {testHistory[0].categoryTitle} (
              {testHistory[0].totalScore}/100)
            </span>
          </Link>
        )}
      </div>

      {/* Active Session Recovery Banner */}
      {activeTestSession && (
        <section className="bg-light-primary-container border border-light-primary rounded-lg p-gutter-md flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-0.5">
            <span className="font-label text-label-sm text-light-primary">
              Sesi Tes Belum Selesai Tersimpan
            </span>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Terakhir disimpan {activeTestSession.lastSavedAt} •{' '}
              {Object.keys(activeTestSession.answers).length}/
              {activeTestSession.questionIds.length} soal terjawab
            </p>
          </div>
          <Link
            href="/pengerjaan-tes"
            className="px-gutter-md py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-sm shrink-0"
          >
            Lanjutkan
          </Link>
        </section>
      )}

      {/* Landscape 2-Column Assessment Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        {ASSESSMENT_CATEGORIES.map((cat) => {
          const Icon = ICON_MAP[cat.iconName];
          const activeCount = questions.filter(
            (q) => q.categoryId === cat.id && q.isActive
          ).length;
          const latestAttempt = testHistory.find((t) => t.categoryId === cat.id);
          const isResumable = activeTestSession?.categoryId === cat.id;

          return (
            <article
              key={cat.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex items-start justify-between gap-gutter-md">
                <div className="flex items-start gap-gutter-md">
                  <div
                    className={`w-11 h-11 rounded-md flex items-center justify-center shrink-0 ${
                      latestAttempt
                        ? 'bg-light-secondary-container text-light-on-secondary-container'
                        : 'bg-light-primary-container text-light-primary'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <h2 className="font-title text-title-md text-light-on-surface">
                      {cat.title}
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {cat.subtitle}
                    </p>
                  </div>
                </div>

                {latestAttempt && (
                  <Link
                    href="/hasil-tes"
                    className="font-label text-label-sm bg-light-secondary-container text-light-on-secondary-container px-gutter-sm py-0.5 rounded-full shrink-0 hover:opacity-90"
                  >
                    Skor: {latestAttempt.totalScore}
                  </Link>
                )}
              </div>

              <div className="flex items-center justify-between pt-gutter-sm border-t border-light-surface-variant">
                <div className="flex items-center gap-gutter-md text-light-outline">
                  <span className="font-body text-body-sm inline-flex items-center gap-gutter-xs tabular-nums">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    &lt; {cat.durationMinutes + 2} Menit
                  </span>
                  <span className="font-body text-body-sm tabular-nums">
                    {activeCount} Soal
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleStart(cat.id, !isResumable)}
                  className="inline-flex items-center gap-gutter-xs bg-light-primary text-light-on-primary px-gutter-md py-gutter-sm rounded-md font-label text-label-md hover:bg-light-on-primary-container transition-colors"
                >
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isResumable ? 'Lanjutkan Tes' : 'Mulai Tes'}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </MobileShell>
  );
}
