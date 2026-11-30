'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cloud,
  Grid2X2,
  Timer,
  X,
} from 'lucide-react';
import { ASSESSMENT_CATEGORIES } from '@/data/mockData';
import { useApp } from '@/lib/AppContext';
import { Question } from '@/types';

function formatCountdown(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function PengerjaanTesPage() {
  const router = useRouter();
  const {
    hydrated,
    questions,
    activeTestSession,
    startAssessment,
    saveTestAnswer,
    setTestQuestionIndex,
    tickTestTimer,
    abandonActiveTest,
    submitActiveTest,
  } = useApp();

  const [navOpen, setNavOpen] = useState(false);
  const [confirmExitOpen, setConfirmExitOpen] = useState(false);

  useEffect(() => {
    if (!hydrated) return;
    if (!activeTestSession) {
      startAssessment('technical', true);
    }
  }, [hydrated, activeTestSession, startAssessment]);

  useEffect(() => {
    if (!activeTestSession) return;
    const timer = window.setInterval(() => {
      tickTestTimer();
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeTestSession, tickTestTimer]);

  useEffect(() => {
    if (activeTestSession && activeTestSession.remainingSeconds === 0) {
      const attempt = submitActiveTest();
      if (attempt) {
        router.push('/hasil-tes');
      }
    }
  }, [activeTestSession, submitActiveTest, router]);

  const sessionQuestions = useMemo(() => {
    if (!activeTestSession) return [];
    return activeTestSession.questionIds
      .map((id) => questions.find((q) => q.id === id))
      .filter((q): q is Question => Boolean(q));
  }, [activeTestSession, questions]);

  if (!activeTestSession || sessionQuestions.length === 0) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-light-surface p-gutter-lg">
        <p className="font-body text-body-md text-light-on-surface-variant">
          Memuat lembar soal asesmen...
        </p>
      </div>
    );
  }

  const category = ASSESSMENT_CATEGORIES.find(
    (c) => c.id === activeTestSession.categoryId
  );
  const currentIdx = activeTestSession.currentIndex;
  const currentQuestion = sessionQuestions[currentIdx] ?? sessionQuestions[0];
  const totalQuestions = sessionQuestions.length;
  const progressPct = Math.round(((currentIdx + 1) / totalQuestions) * 100);
  const answeredCount = Object.keys(activeTestSession.answers).length;
  const selectedKey = activeTestSession.answers[currentQuestion.id];

  const handleFinish = () => {
    const attempt = submitActiveTest();
    if (attempt) {
      router.push('/hasil-tes');
    }
  };

  return (
    <div className="min-h-dvh flex flex-col bg-light-surface">
      {/* Assessment Header with Countdown Timer */}
      <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => setConfirmExitOpen(true)}
              aria-label="Keluar dari tes"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-primary-container"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="flex flex-col">
              <h1 className="font-title text-title-md text-light-on-surface">
                {category?.title || 'Asesmen Keterampilan'}
              </h1>
              <span className="font-body text-body-sm text-light-secondary inline-flex items-center gap-gutter-xs">
                <Cloud className="w-3.5 h-3.5" aria-hidden="true" />
                Tersimpan otomatis ({activeTestSession.lastSavedAt})
              </span>
            </div>
          </div>

          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => setNavOpen((prev) => !prev)}
              aria-label="Daftar nomor soal"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-primary hover:bg-light-primary-container"
            >
              <Grid2X2 className="w-4 h-4" />
            </button>
            <div
              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full ${
                activeTestSession.remainingSeconds < 120
                  ? 'bg-light-tertiary-container text-light-tertiary'
                  : 'bg-light-primary-container text-light-primary'
              }`}
            >
              <Timer className="w-4 h-4" aria-hidden="true" />
              <span className="font-mono text-mono-md tabular-nums">
                {formatCountdown(activeTestSession.remainingSeconds)}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl py-gutter-lg md:py-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Left Main Question Area */}
        <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
          {/* Progress Bar */}
          <section aria-label="Progres Soal" className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface tabular-nums">
                Soal {currentIdx + 1} dari {totalQuestions}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                {answeredCount}/{totalQuestions} terjawab ({progressPct}%)
              </span>
            </div>
            <div
              className="w-full h-2 bg-light-surface-variant rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full bg-light-primary rounded-full transition-all duration-state-change"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </section>

          {/* Mobile Question Navigator Drawer */}
          {navOpen && (
            <section className="lg:hidden bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface">
                Navigasi Nomor Soal
              </span>
              <div className="grid grid-cols-5 gap-gutter-sm">
                {sessionQuestions.map((q, idx) => {
                  const isAnswered = Boolean(activeTestSession.answers[q.id]);
                  const isCurrent = idx === currentIdx;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        setTestQuestionIndex(idx);
                        setNavOpen(false);
                      }}
                      className={`py-gutter-sm rounded-md font-mono text-label-md border transition-colors ${
                        isCurrent
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : isAnswered
                          ? 'bg-light-secondary-container text-light-on-secondary-container border-light-secondary/40'
                          : 'bg-light-surface text-light-on-surface border-light-outline-variant'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Question Card */}
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm bg-light-primary-container text-light-on-primary-container px-gutter-sm py-0.5 rounded-full">
                {currentQuestion.skillTopic}
              </span>
              <span className="font-label text-label-sm text-light-outline">
                Tingkat: {currentQuestion.difficulty}
              </span>
            </div>

            <p className="font-body text-body-lg text-light-on-surface text-pretty">
              {currentQuestion.text}
            </p>

            <fieldset className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <legend className="sr-only">Pilihan Jawaban</legend>

              {currentQuestion.options.map((opt) => {
                const isSelected = selectedKey === opt.key;
                return (
                  <label
                    key={opt.key}
                    className={`flex items-start gap-gutter-md p-gutter-md rounded-md cursor-pointer transition-colors ${
                      isSelected
                        ? 'border-2 border-light-primary bg-light-primary-container'
                        : 'border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${currentQuestion.id}`}
                      value={opt.key}
                      checked={isSelected}
                      onChange={() => saveTestAnswer(currentQuestion.id, opt.key)}
                      className="mt-1 text-light-primary focus:ring-light-primary"
                    />
                    <div className="flex items-start gap-gutter-sm">
                      <span className="font-label text-label-md text-light-primary">
                        {opt.key}.
                      </span>
                      <span className="font-body text-body-md text-light-on-surface">
                        {opt.text}
                      </span>
                    </div>
                  </label>
                );
              })}
            </fieldset>
          </section>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between gap-gutter-md">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setTestQuestionIndex(currentIdx - 1)}
              className="inline-flex items-center justify-center gap-gutter-xs bg-light-surface-container-lowest border border-light-outline-variant text-light-primary px-gutter-lg py-gutter-md rounded-md font-label text-label-lg hover:bg-light-primary-container disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Sebelumnya</span>
            </button>

            {currentIdx < totalQuestions - 1 ? (
              <button
                type="button"
                onClick={() => setTestQuestionIndex(currentIdx + 1)}
                className="inline-flex items-center justify-center gap-gutter-xs bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md rounded-md font-label text-label-lg hover:bg-light-on-primary-container"
              >
                <span>Selanjutnya</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinish}
                className="inline-flex items-center justify-center gap-gutter-xs bg-light-secondary text-light-on-secondary px-gutter-xl py-gutter-md rounded-md font-label text-label-lg hover:opacity-95"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Selesai &amp; Lihat Hasil</span>
              </button>
            )}
          </div>
        </div>

        {/* Right Landscape Question Navigator Sidebar */}
        <aside className="hidden lg:flex lg:col-span-4 lg:sticky lg:top-24 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-light-on-surface">
              Daftar Nomor Soal
            </h2>
            <span className="font-mono text-label-sm text-light-outline">
              {answeredCount}/{totalQuestions}
            </span>
          </div>

          <div className="grid grid-cols-5 gap-gutter-sm">
            {sessionQuestions.map((q, idx) => {
              const isAnswered = Boolean(activeTestSession.answers[q.id]);
              const isCurrent = idx === currentIdx;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setTestQuestionIndex(idx)}
                  className={`py-gutter-sm rounded-md font-mono text-label-md border transition-colors ${
                    isCurrent
                      ? 'bg-light-primary text-light-on-primary border-light-primary'
                      : isAnswered
                      ? 'bg-light-secondary-container text-light-on-secondary-container border-light-secondary/40'
                      : 'bg-light-surface text-light-on-surface border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="pt-gutter-sm border-t border-light-surface-variant flex flex-col gap-gutter-sm">
            <button
              type="button"
              onClick={handleFinish}
              className="w-full inline-flex items-center justify-center gap-gutter-xs bg-light-secondary text-light-on-secondary px-gutter-md py-gutter-md rounded-md font-label text-label-md hover:opacity-95"
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Kumpulkan &amp; Hitung Skor</span>
            </button>
            <button
              type="button"
              onClick={() => setConfirmExitOpen(true)}
              className="w-full py-gutter-sm rounded-md border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant hover:text-light-primary"
            >
              Jeda / Keluar Sementara
            </button>
          </div>
        </aside>
      </main>

      {/* Confirm Exit Modal */}
      {confirmExitOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-scrim/40 flex items-center justify-center p-gutter-lg"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-sm bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-md shadow-lg">
            <h2 className="font-headline text-headline-md-mobile text-light-on-surface">
              Jeda atau Keluar Tes?
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Jawaban Anda sudah tersimpan otomatis. Anda bisa menyimpan sesi untuk
              dilanjutkan nanti atau mengakhiri dan menghitung skor sekarang.
            </p>
            <div className="flex flex-col gap-gutter-sm">
              <button
                type="button"
                onClick={() => {
                  setConfirmExitOpen(false);
                  router.push('/tes-keterampilan');
                }}
                className="w-full bg-light-primary text-light-on-primary py-gutter-sm rounded-md font-label text-label-md"
              >
                Simpan &amp; Lanjutkan Nanti
              </button>
              <button
                type="button"
                onClick={handleFinish}
                className="w-full bg-light-secondary-container text-light-on-secondary-container py-gutter-sm rounded-md font-label text-label-md"
              >
                Kumpulkan Jawaban Sekarang
              </button>
              <button
                type="button"
                onClick={() => {
                  abandonActiveTest();
                  router.push('/tes-keterampilan');
                }}
                className="w-full bg-light-error-container text-light-on-error-container py-gutter-sm rounded-md font-label text-label-md"
              >
                Batalkan Sesi Tes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
