import React, { useState } from 'react';
import { Smartphone } from 'lucide-react';
import { HERO_SHOWCASE_SCREENS, type AppScreenshotItem } from '../data/scannerData';

export const PhoneShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const activeScreen: AppScreenshotItem = HERO_SHOWCASE_SCREENS[activeIndex];

  return (
    <div className="flex flex-col items-center">
      {/* Minimal 4-Tab Selector */}
      <div
        role="tablist"
        aria-label="Preview Smart Scanner screens"
        className="mb-3.5 grid w-full max-w-[295px] grid-cols-4 gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1"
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
              className={`rounded-lg py-1.5 text-xs font-semibold text-center transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#389BFF] ${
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

      {/* Single Clean Studio Frame (No Redundant Caption Box Underneath) */}
      <div
        id={`hero-screen-panel-${activeScreen.id}`}
        role="tabpanel"
        aria-labelledby={`hero-screen-tab-${activeScreen.id}`}
        className="relative w-full max-w-[295px] overflow-hidden rounded-2xl border border-white/15 bg-[#121A2B] shadow-2xl shadow-black/50"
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
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#121A2B] p-6 text-center">
              <Smartphone className="h-8 w-8 text-[#389BFF]" aria-hidden="true" />
              <span className="font-display text-sm font-bold text-white">
                {activeScreen.title}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
