import React from 'react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG, HERO_TRUST_ITEMS } from '../data/scannerData';
import { PhoneShowcase } from './PhoneShowcase';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0B1221] pb-20 pt-12 text-white sm:pb-24 sm:pt-16 lg:pt-20"
    >
      {/* Subtle architectural radial lighting & fine grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_65%_20%,rgba(3,129,254,0.18),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide text-[#389BFF]">
              <span>{BRAND_CONFIG.studioName}</span>
              <span className="text-slate-500" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-300">Android Document &amp; PDF Studio</span>
              <span className="text-slate-500" aria-hidden="true">
                ·
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                {BRAND_CONFIG.minAndroidSpec}
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,4.3vw,3.65rem)] font-extrabold leading-[1.08] tracking-tight text-white">
              Studio-grade scans &amp; 15+ offline PDF tools. Zero cloud uploads.
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-300">
              Turn contracts, ID cards, books, receipts, and handwritten signatures into crisp,
              searchable PDFs. Every edge crop, OCR extraction, signature, exact-KB resize, and
              password lock runs directly on your Android phone.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={BRAND_CONFIG.googlePlayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0381FE] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#0381FE]/25 transition-all duration-150 hover:bg-[#1c8eff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#389BFF] whitespace-nowrap shrink-0"
              >
                <span>Get on Google Play</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#toolkit"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm sm:text-base font-semibold text-slate-100 transition-colors duration-150 hover:border-white/30 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#389BFF] whitespace-nowrap shrink-0"
              >
                Explore 15+ PDF Tools
              </a>
            </div>

            {/* 4 Required Trust Markers */}
            <div className="mt-9 grid grid-cols-1 gap-2.5 sm:grid-cols-2 max-w-xl">
              {HERO_TRUST_ITEMS.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs sm:text-[13px] font-medium text-slate-200"
                >
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#389BFF]" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Interactive Phone Hardware Showcase */}
          <div className="lg:col-span-5">
            <PhoneShowcase />
          </div>
        </div>
      </div>
    </section>
  );
};
