import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG, HERO_TRUST_ITEMS } from '../data/scannerData';
import { PhoneShowcase } from './PhoneShowcase';
import { SmartScannerIcon } from './SmartScannerIcon';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0B1221] pb-16 pt-12 text-white sm:pb-20 sm:pt-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_70%_25%,rgba(3,129,254,0.16),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column — Spacious, Editorial Minimal Copy */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-2.5 text-xs font-medium text-slate-300">
              <SmartScannerIcon size={36} className="shrink-0" />
              <span className="font-semibold text-[#389BFF]">{BRAND_CONFIG.studioName}</span>
              <span className="text-slate-600" aria-hidden="true">
                ·
              </span>
              <span>Android ({BRAND_CONFIG.minAndroidSpec})</span>
            </div>

            <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.75rem)] font-extrabold leading-[1.07] tracking-tight text-white max-w-xl">
              Scan, sign &amp; edit PDFs. Privately on your phone.
            </h1>

            <p className="mt-4 max-w-md text-base sm:text-lg leading-relaxed text-slate-300">
              Fast document scanning, offline OCR, and 15+ PDF tools—with zero cloud uploads.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={BRAND_CONFIG.googlePlayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0381FE] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#0381FE]/25 transition-colors duration-150 hover:bg-[#1c8eff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#389BFF] whitespace-nowrap shrink-0"
              >
                <span>Get on Google Play</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#features"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm sm:text-base font-semibold text-slate-100 transition-colors duration-150 hover:border-white/30 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#389BFF] whitespace-nowrap shrink-0"
              >
                See Features
              </a>
            </div>

            {/* Quiet Unboxed Metadata Line (Zero Box Clutter) */}
            <div className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-[13px] font-medium text-slate-400">
              {HERO_TRUST_ITEMS.map((item, idx) => (
                <React.Fragment key={item}>
                  {idx > 0 && (
                    <span className="text-slate-600" aria-hidden="true">
                      ·
                    </span>
                  )}
                  <span>{item}</span>
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Right Column — Single Clean App Screen Switcher */}
          <div className="lg:col-span-5">
            <PhoneShowcase />
          </div>
        </div>
      </div>
    </section>
  );
};
