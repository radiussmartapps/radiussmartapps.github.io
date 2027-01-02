import React from 'react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG, HERO_TRUST_ITEMS } from '../data/scannerData';
import { PhoneShowcase } from './PhoneShowcase';
import { SmartScannerIcon } from './SmartScannerIcon';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0B1221] pb-16 pt-10 text-white sm:pb-20 sm:pt-14 lg:pt-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_68%_22%,rgba(3,129,254,0.18),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative Column — Minimal, High-Clarity Copy */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-3">
              <SmartScannerIcon size={44} className="shrink-0 drop-shadow-md" />
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-slate-300">
                <span className="font-semibold text-[#389BFF]">{BRAND_CONFIG.studioName}</span>
                <span className="text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span>Android Document &amp; PDF Studio</span>
                <span className="text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  {BRAND_CONFIG.minAndroidSpec}
                </span>
              </div>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.65rem)] font-extrabold leading-[1.08] tracking-tight text-white">
              Crisp scans &amp; 15+ offline PDF tools. Zero cloud uploads.
            </h1>

            <p className="mt-4 max-w-lg text-base sm:text-lg leading-relaxed text-slate-300">
              Scan, auto-crop, enhance, extract OCR text, sign, and edit PDFs privately on your
              Android phone.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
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
                View App Screens
              </a>
            </div>

            {/* 4 Clean Trust Markers */}
            <div className="mt-8 grid grid-cols-2 gap-2.5 max-w-lg">
              {HERO_TRUST_ITEMS.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-xs sm:text-[13px] font-medium text-slate-200"
                >
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#389BFF]" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Real App Screenshot Showcase */}
          <div className="lg:col-span-5">
            <PhoneShowcase />
          </div>
        </div>
      </div>
    </section>
  );
};
