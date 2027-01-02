import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Smartphone, X } from 'lucide-react';
import {
  OLED_SHOWCASE_SCREENS,
  WORKFLOW_SCREENSHOTS,
  type AppScreenshotItem,
} from '../data/scannerData';

type WorkflowFilter = 'all' | 'capture' | 'edit' | 'manage';

interface PreviewSlide {
  title: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
}

const WORKFLOW_TABS: { id: WorkflowFilter; label: string }[] = [
  { id: 'all', label: 'All Screens' },
  { id: 'capture', label: 'Scan & Crop' },
  { id: 'edit', label: 'Enhance, Sign & OCR' },
  { id: 'manage', label: 'Tools, Folders & Export' },
];

export const BentoPillarsSection: React.FC = () => {
  const [filter, setFilter] = useState<WorkflowFilter>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleWorkflows: AppScreenshotItem[] =
    filter === 'all'
      ? WORKFLOW_SCREENSHOTS
      : WORKFLOW_SCREENSHOTS.filter((item) => item.group === filter);

  const allPreviewSlides: PreviewSlide[] = [
    ...WORKFLOW_SCREENSHOTS.map((s) => ({
      title: s.title,
      caption: s.caption,
      imageSrc: s.imageSrc,
      imageAlt: s.imageAlt,
    })),
    ...OLED_SHOWCASE_SCREENS.map((s) => ({
      title: `${s.title} (True OLED)`,
      caption: s.caption,
      imageSrc: s.imageSrc,
      imageAlt: s.imageAlt,
    })),
  ];

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % allPreviewSlides.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + allPreviewSlides.length) % allPreviewSlides.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, allPreviewSlides.length]);

  const activeLightboxSlide =
    lightboxIndex !== null ? allPreviewSlides[lightboxIndex] : null;

  return (
    <section id="features" className="bg-[#F7F8FA] py-16 sm:py-22 text-slate-900">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Clean Section Header + Workflow Filter */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="text-xs font-semibold tracking-wide text-[#0381FE]">
              App Experience
            </div>
            <h2 className="mt-1.5 font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-950">
              Every document workflow, built right in.
            </h2>
          </div>

          {/* Interactive Workflow Filter */}
          <div
            role="tablist"
            aria-label="Filter app screenshots by workflow"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200/90 bg-white p-1 self-start lg:self-auto"
          >
            {WORKFLOW_TABS.map((tab) => {
              const isSelected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0381FE] ${
                    isSelected
                      ? 'bg-[#0381FE] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 8 Real App Screenshots Grid Mapped by Functionality */}
        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {visibleWorkflows.map((item) => {
            const slideIdx = WORKFLOW_SCREENSHOTS.findIndex((s) => s.id === item.id);
            return (
              <article key={item.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(slideIdx)}
                  aria-label={`Expand ${item.title} screenshot`}
                  className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-[#141B29] text-left shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0381FE]"
                >
                  {!failedImages[item.id] ? (
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [item.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover select-none"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-900 p-4 text-center text-white">
                      <Smartphone className="h-7 w-7 text-[#389BFF]" aria-hidden="true" />
                      <span className="text-xs font-semibold">{item.title}</span>
                    </div>
                  )}

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-black/55 text-white/90 opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </button>

                <div className="mt-2.5 px-0.5">
                  <h3 className="font-display text-sm sm:text-[15px] font-bold text-slate-950">
                    <span className="mr-1.5 font-mono text-xs font-semibold text-[#0381FE]">
                      {item.step}.
                    </span>
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                    {item.caption}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* True #000000 OLED Dark Mode Showcase (3 Raw Full-Bleed App Captures) */}
        <div className="mt-14 rounded-3xl border border-slate-900/10 bg-[#0B1221] p-6 sm:p-10 text-white">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-xs font-semibold tracking-wide text-[#389BFF]">
                Clean Light &amp; True #000000 OLED
              </div>
              <h3 className="mt-1 font-display text-xl sm:text-3xl font-bold tracking-tight text-white">
                Pure black AMOLED interface for effortless night work.
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 sm:max-w-xs sm:text-right">
              Native Material 3 surfaces across Folders, PDF Studio, and Smart Scan.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {OLED_SHOWCASE_SCREENS.map((oled, idx) => {
              const slideIdx = WORKFLOW_SCREENSHOTS.length + idx;
              return (
                <div key={oled.id} className="flex flex-col items-center">
                  {/* Minimal Titanium Bezel around Raw #000000 Android Screen */}
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(slideIdx)}
                    aria-label={`Expand ${oled.title} True OLED screenshot`}
                    className="group relative w-full max-w-[270px] rounded-[28px] border border-white/15 bg-[#05070C] p-2 shadow-2xl shadow-black/60 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#389BFF]"
                  >
                    <div className="overflow-hidden rounded-[21px] border border-white/10 bg-black">
                      {!failedImages[oled.id] ? (
                        <img
                          src={oled.imageSrc}
                          alt={oled.imageAlt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [oled.id]: true,
                            }))
                          }
                          className="h-auto w-full object-contain select-none"
                        />
                      ) : (
                        <div className="flex aspect-[9/20] w-full flex-col items-center justify-center gap-2 bg-black p-4 text-center">
                          <Smartphone className="h-7 w-7 text-[#389BFF]" aria-hidden="true" />
                          <span className="text-xs font-semibold text-white">{oled.title}</span>
                        </div>
                      )}
                    </div>
                  </button>

                  <div className="mt-3 text-center max-w-[260px]">
                    <div className="font-display text-sm font-bold text-white">{oled.title}</div>
                    <p className="mt-0.5 text-xs text-slate-400">{oled.caption}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Full-Resolution Screenshot Lightbox Modal */}
      {activeLightboxSlide && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxSlide.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070C17]/90 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-md flex-col items-center rounded-2xl border border-white/15 bg-[#0B1221] p-4 text-white shadow-2xl"
          >
            <div className="mb-3 flex w-full items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="truncate font-display text-sm font-bold text-white">
                  {activeLightboxSlide.title}
                </div>
                <div className="truncate text-xs text-slate-400">
                  {activeLightboxSlide.caption}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close screenshot preview"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex max-h-[74vh] w-full items-center justify-center overflow-hidden rounded-xl bg-black/50">
              <img
                src={activeLightboxSlide.imageSrc}
                alt={activeLightboxSlide.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[74vh] w-auto object-contain select-none"
              />
            </div>

            <div className="mt-3 flex w-full items-center justify-between">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + allPreviewSlides.length) % allPreviewSlides.length
                  )
                }
                aria-label="Previous screenshot"
                className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10 whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Prev</span>
              </button>
              <span className="font-mono text-xs text-slate-400 tabular-nums">
                {lightboxIndex + 1} / {allPreviewSlides.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % allPreviewSlides.length)
                }
                aria-label="Next screenshot"
                className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10 whitespace-nowrap shrink-0"
              >
                <span>Next</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
