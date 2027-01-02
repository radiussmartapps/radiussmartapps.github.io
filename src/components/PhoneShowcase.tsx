import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Smartphone } from 'lucide-react';
import { HERO_SHOWCASE_SCREENS, type AppScreenshotItem } from '../data/scannerData';

export const PhoneShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const activeScreen: AppScreenshotItem = HERO_SHOWCASE_SCREENS[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SHOWCASE_SCREENS.length) % HERO_SHOWCASE_SCREENS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SHOWCASE_SCREENS.length);
  };

  return (
    <div className="flex flex-col items-center">
      {/* Interactive 6-Step Real Screen Selector */}
      <div
        role="tablist"
        aria-label="Smart Scanner workflow screens"
        className="mb-3.5 grid w-full max-w-[320px] grid-cols-6 gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1"
      >
        {HERO_SHOWCASE_SCREENS.map((screen, index) => {
          const isSelected = index === activeIndex;
          return (
            <button
              key={screen.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`hero-screen-panel-${screen.id}`}
              id={`hero-screen-tab-${screen.id}`}
              onClick={() => setActiveIndex(index)}
              className={`rounded-lg px-1 py-1.5 text-[11px] font-semibold text-center transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#389BFF] ${
                isSelected
                  ? 'bg-[#0381FE] text-white shadow-xs'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              {screen.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Real App Showcase Frame */}
      <div
        id={`hero-screen-panel-${activeScreen.id}`}
        role="tabpanel"
        aria-labelledby={`hero-screen-tab-${activeScreen.id}`}
        className="relative w-full max-w-[320px] overflow-hidden rounded-2xl border border-white/15 bg-[#121A2B] shadow-2xl shadow-black/50"
      >
        <div className="aspect-[9/16] w-full bg-[#121A2B]">
          {!failedIds[activeScreen.id] ? (
            <img
              key={activeScreen.id}
              src={activeScreen.imageSrc}
              alt={activeScreen.imageAlt}
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedIds((prev) => ({
                  ...prev,
                  [activeScreen.id]: true,
                }))
              }
              className="h-full w-full object-cover select-none"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-b from-[#162238] to-[#0B1221] p-6 text-center">
              <Smartphone className="h-8 w-8 text-[#389BFF]" aria-hidden="true" />
              <span className="font-display text-sm font-bold text-white">
                {activeScreen.title}
              </span>
              <span className="text-xs text-slate-400">{activeScreen.caption}</span>
            </div>
          )}
        </div>
      </div>

      {/* Compact 1-Line Caption + Prev/Next Controls */}
      <div className="mt-3 flex w-full max-w-[320px] items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
        <div className="min-w-0">
          <div className="truncate text-xs font-semibold text-white">{activeScreen.title}</div>
          <p className="mt-0.5 truncate text-[11px] text-slate-300">{activeScreen.caption}</p>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous app screen"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#389BFF]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next app screen"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#389BFF]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
