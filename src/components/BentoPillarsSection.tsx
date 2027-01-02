import React, { useState } from 'react';
import { Check, Smartphone } from 'lucide-react';
import { FEATURE_SPOTLIGHTS, type FeatureSpotlightItem } from '../data/scannerData';

export const BentoPillarsSection: React.FC = () => {
  const [activeTabId, setActiveTabId] = useState<string>(FEATURE_SPOTLIGHTS[0].id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeFeature: FeatureSpotlightItem =
    FEATURE_SPOTLIGHTS.find((item) => item.id === activeTabId) ?? FEATURE_SPOTLIGHTS[0];

  const isOledTab = activeFeature.id === 'oled-workspace';

  return (
    <section id="features" className="bg-[#F7F8FA] py-16 sm:py-22 text-slate-900">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Clean Header + 4-Tab Workflow Switcher on One Balanced Row */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-xs font-semibold tracking-wide text-[#0381FE]">Features</div>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              Built for everyday document work.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Explore Smart Scanner workflows"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200/90 bg-white p-1 self-start md:self-auto"
          >
            {FEATURE_SPOTLIGHTS.map((item) => {
              const isSelected = item.id === activeFeature.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`feature-panel-${item.id}`}
                  id={`feature-tab-${item.id}`}
                  onClick={() => setActiveTabId(item.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0381FE] ${
                    isSelected
                      ? 'bg-[#0381FE] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Calm Split Stage: Concise Copy on Left + 2 Paired Real App Screens on Right */}
        <div
          id={`feature-panel-${activeFeature.id}`}
          role="tabpanel"
          aria-labelledby={`feature-tab-${activeFeature.id}`}
          className={`mt-8 rounded-3xl border p-6 sm:p-10 transition-colors duration-200 ${
            isOledTab
              ? 'border-slate-900 bg-[#0B1221] text-white'
              : 'border-slate-200/90 bg-white text-slate-900'
          }`}
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Narrative (5 cols) */}
            <div className="lg:col-span-5">
              <div
                className={`text-xs font-semibold ${
                  isOledTab ? 'text-[#389BFF]' : 'text-[#0381FE]'
                }`}
              >
                {activeFeature.tabLabel}
              </div>
              <h3
                className={`mt-2 font-display text-xl sm:text-2xl font-bold tracking-tight ${
                  isOledTab ? 'text-white' : 'text-slate-950'
                }`}
              >
                {activeFeature.heading}
              </h3>
              <p
                className={`mt-3 text-sm sm:text-base leading-relaxed ${
                  isOledTab ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {activeFeature.description}
              </p>

              <ul className="mt-6 space-y-2.5">
                {activeFeature.highlights.map((point) => (
                  <li
                    key={point}
                    className={`flex items-center gap-2.5 text-xs sm:text-sm font-medium ${
                      isOledTab ? 'text-slate-200' : 'text-slate-700'
                    }`}
                  >
                    <Check
                      className={`h-4 w-4 shrink-0 ${
                        isOledTab ? 'text-[#389BFF]' : 'text-[#0381FE]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Visual Pair (7 cols — Only 2 Crisp App Screens at a Time) */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                {activeFeature.screens.map((screen) =>
                  screen.isRawOled ? (
                    <div
                      key={screen.id}
                      className="mx-auto w-full max-w-[245px] rounded-[26px] border border-white/15 bg-[#05070C] p-1.5 shadow-2xl shadow-black/50"
                    >
                      <div className="overflow-hidden rounded-[20px] border border-white/10 bg-black">
                        {!failedImages[screen.id] ? (
                          <img
                            src={screen.imageSrc}
                            alt={screen.imageAlt}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({
                                ...prev,
                                [screen.id]: true,
                              }))
                            }
                            className="h-auto w-full object-contain select-none"
                          />
                        ) : (
                          <div className="flex aspect-[9/20] w-full flex-col items-center justify-center gap-2 bg-black p-4 text-center text-white">
                            <Smartphone className="h-7 w-7 text-[#389BFF]" aria-hidden="true" />
                            <span className="text-xs font-semibold">{screen.title}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div
                      key={screen.id}
                      className="mx-auto aspect-[9/16] w-full max-w-[250px] overflow-hidden rounded-2xl border border-slate-200/90 bg-[#141B29] shadow-md"
                    >
                      {!failedImages[screen.id] ? (
                        <img
                          src={screen.imageSrc}
                          alt={screen.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [screen.id]: true,
                            }))
                          }
                          className="h-full w-full object-cover select-none"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-900 p-4 text-center text-white">
                          <Smartphone className="h-7 w-7 text-[#389BFF]" aria-hidden="true" />
                          <span className="text-xs font-semibold">{screen.title}</span>
                        </div>
                      )}
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
