'use client';

import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Calendar,
  CheckCircle2,
  ExternalLink,
  X,
} from 'lucide-react';
import { MobileShell } from '@/components/MobileShell';
import { useApp } from '@/lib/AppContext';
import { ProgramCostType, ProgramStatus, TrainingProgram } from '@/types';

export default function PelatihanPage() {
  const { trainings, showToast } = useApp();

  const [activeTab, setActiveTab] = useState<'pelatihan' | 'pemerintah'>(
    'pemerintah'
  );
  const [statusFilter, setStatusFilter] = useState<'Semua' | ProgramStatus>('Buka');
  const [costFilter, setCostFilter] = useState<'Semua' | ProgramCostType>('Semua');
  const [selectedProgram, setSelectedProgram] = useState<TrainingProgram | null>(
    null
  );

  const filteredPrograms = useMemo(() => {
    return trainings.filter((item) => {
      if (item.tabType !== activeTab) return false;
      if (statusFilter !== 'Semua' && item.status !== statusFilter) return false;
      if (costFilter !== 'Semua' && item.costType !== costFilter) return false;
      return true;
    });
  }, [trainings, activeTab, statusFilter, costFilter]);

  const handleOpenExternal = (program: TrainingProgram) => {
    showToast(`Membuka situs resmi ${program.organizer}...`, 'info');
    window.open(program.officialUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <MobileShell title="Pelatihan & Program" activeNav="pelatihan">
      {/* Landscape Filter Toolbar */}
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
        <div
          role="tablist"
          aria-label="Kategori Pelatihan"
          className="grid grid-cols-2 bg-light-surface-container-low p-gutter-xs rounded-md border border-light-outline-variant lg:w-96 shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'pelatihan'}
            onClick={() => setActiveTab('pelatihan')}
            className={`py-gutter-sm px-gutter-md rounded-sm font-label text-label-md transition-colors ${
              activeTab === 'pelatihan'
                ? 'bg-light-primary text-light-on-primary'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            Pelatihan Kompetensi
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'pemerintah'}
            onClick={() => setActiveTab('pemerintah')}
            className={`py-gutter-sm px-gutter-md rounded-sm font-label text-label-md transition-colors ${
              activeTab === 'pemerintah'
                ? 'bg-light-primary text-light-on-primary'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            Program Pemerintah
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md">
          <div className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar">
            <span className="font-label text-label-sm text-light-on-surface-variant shrink-0">
              Status:
            </span>
            {(['Semua', 'Buka', 'Segera', 'Tutup'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm shrink-0 transition-colors ${
                  statusFilter === st
                    ? 'bg-light-secondary text-light-on-secondary'
                    : 'bg-light-surface border border-light-outline-variant text-light-on-surface-variant'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar">
            <span className="font-label text-label-sm text-light-on-surface-variant shrink-0">
              Biaya:
            </span>
            {(['Semua', 'Gratis', 'Bersubsidi'] as const).map((cost) => (
              <button
                key={cost}
                type="button"
                onClick={() => setCostFilter(cost)}
                className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm shrink-0 transition-colors ${
                  costFilter === cost
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface border border-light-outline-variant text-light-on-surface-variant'
                }`}
              >
                {cost}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Landscape 3-Column Program Cards */}
      {filteredPrograms.length === 0 ? (
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
          <p className="font-title text-title-md text-light-on-surface">
            Belum ada program pada kombinasi filter ini
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter('Semua');
              setCostFilter('Semua');
            }}
            className="px-gutter-md py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-md"
          >
            Tampilkan Semua Status &amp; Biaya
          </button>
        </section>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-md">
          {filteredPrograms.map((item) => {
            const statusTone =
              item.status === 'Buka'
                ? 'text-light-secondary'
                : item.status === 'Segera'
                ? 'text-light-primary'
                : 'text-light-tertiary';

            return (
              <article
                key={item.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-center justify-between gap-gutter-sm">
                    <div className="flex items-center gap-gutter-xs flex-wrap">
                      {item.isVerified && (
                        <span className="font-label text-label-sm bg-light-secondary-container text-light-on-secondary-container px-gutter-sm py-0.5 rounded-full inline-flex items-center gap-gutter-xs">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Terverifikasi
                        </span>
                      )}
                      {item.needsRecheck && (
                        <span className="font-label text-label-sm bg-light-tertiary-container text-light-on-tertiary-container px-gutter-sm py-0.5 rounded-full inline-flex items-center gap-gutter-xs">
                          <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                          Perlu Dicek Ulang
                        </span>
                      )}
                    </div>
                    <span className={`font-label text-label-sm ${statusTone}`}>
                      {item.status} • {item.costType}
                    </span>
                  </header>

                  <div className="flex flex-col gap-gutter-xs">
                    <h2 className="font-title text-title-md text-light-on-surface">
                      {item.title}
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Penyelenggara: {item.organizer} ({item.format} • {item.location})
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant inline-flex items-center gap-gutter-xs">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      Pendaftaran: {item.registrationPeriod}
                    </p>
                    <p className="font-body text-body-sm text-light-outline">
                      Terakhir diverifikasi: {item.verifiedAt} • Durasi: {item.duration}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-gutter-xs">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-label text-label-sm bg-light-primary-container text-light-on-primary-container px-gutter-sm py-gutter-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-light-surface-variant">
                  <button
                    type="button"
                    onClick={() => setSelectedProgram(item)}
                    className="inline-flex items-center justify-center gap-gutter-xs border border-light-outline-variant bg-light-surface-container-low text-light-primary px-gutter-md py-gutter-sm rounded-md font-label text-label-sm hover:bg-light-primary-container"
                  >
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>Materi</span>
                  </button>
                  <button
                    type="button"
                    disabled={item.status === 'Tutup'}
                    onClick={() => handleOpenExternal(item)}
                    className="flex-1 inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-md py-gutter-sm rounded-md font-label text-label-sm hover:bg-light-on-primary-container disabled:bg-light-surface-variant disabled:text-light-on-surface-variant disabled:cursor-not-allowed"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {item.status === 'Tutup' ? 'Tutup' : 'Daftar di Situs Resmi'}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Modal Materi & Syarat */}
      {selectedProgram && (
        <div
          className="fixed inset-0 z-50 bg-light-scrim/40 flex items-end sm:items-center justify-center p-gutter-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="program-detail-title"
        >
          <div className="w-full max-w-lg bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-md max-h-[85dvh] overflow-y-auto shadow-lg">
            <div className="flex items-start justify-between gap-gutter-sm">
              <div>
                <span className="font-label text-label-sm text-light-secondary">
                  {selectedProgram.organizer}
                </span>
                <h2
                  id="program-detail-title"
                  className="font-headline text-headline-md-mobile text-light-on-surface"
                >
                  {selectedProgram.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProgram(null)}
                aria-label="Tutup detail pelatihan"
                className="w-8 h-8 rounded-full bg-light-surface-container-low flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant">
              {selectedProgram.description}
            </p>

            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-sm text-light-on-surface">
                Persyaratan Peserta
              </h3>
              <ul className="list-disc pl-5 flex flex-col gap-1 font-body text-body-sm text-light-on-surface-variant">
                {selectedProgram.requirements.map((req) => (
                  <li key={req}>{req}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-sm text-light-on-surface">
                Ringkasan Materi Belajar
              </h3>
              <div className="flex flex-col gap-gutter-sm">
                {selectedProgram.modules.map((mod) => (
                  <div
                    key={mod.title}
                    className="rounded-md bg-light-surface-container-low p-gutter-md"
                  >
                    <p className="font-title text-title-sm text-light-primary">
                      {mod.title}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                      {mod.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleOpenExternal(selectedProgram)}
              className="w-full inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary py-gutter-md rounded-md font-label text-label-md"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Buka Tautan Resmi Penyelenggara</span>
            </button>
          </div>
        </div>
      )}
    </MobileShell>
  );
}
