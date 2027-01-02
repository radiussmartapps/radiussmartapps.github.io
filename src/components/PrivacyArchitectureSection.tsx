import React from 'react';
import { ArrowRight, Cpu, FolderKey, ImagePlus, Shield } from 'lucide-react';
import { PRIVACY_COMPARISON_ROWS } from '../data/scannerData';

export const PrivacyArchitectureSection: React.FC = () => {
  return (
    <section id="privacy" className="bg-[#0B1221] py-16 sm:py-22 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-xs font-semibold tracking-wide text-[#389BFF]">
              Privacy Architecture
            </div>
            <h2 className="mt-1.5 font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Your documents never leave your phone.
            </h2>
          </div>

          <a
            href="/privacy-policy.html"
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:border-[#389BFF] hover:bg-white/[0.09] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#389BFF]"
          >
            <span>Privacy Policy</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* 3 Crisp Privacy Pillars */}
        <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <ImagePlus className="h-5 w-5 text-[#389BFF]" aria-hidden="true" />
            <h3 className="mt-3 font-display text-base font-bold text-white">
              Zero-Permission Picker
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-300">
              Uses Android&rsquo;s system Photo &amp; Document Picker—zero broad gallery or all-files
              access.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <Cpu className="h-5 w-5 text-[#389BFF]" aria-hidden="true" />
            <h3 className="mt-3 font-display text-base font-bold text-white">
              100% On-Device Engine
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-300">
              Edge crop, filters, OCR, signatures, Word conversion, and PDF locks run offline in
              local memory.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <FolderKey className="h-5 w-5 text-[#389BFF]" aria-hidden="true" />
            <h3 className="mt-3 font-display text-base font-bold text-white">
              Private App Sandbox
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-300">
              Files remain isolated on your device until you share or export, with clear Google UMP
              ad controls.
            </p>
          </div>
        </div>

        {/* Compact Comparison Table */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.04] text-xs font-semibold text-slate-300">
                  <th className="px-5 py-3.5">Capability</th>
                  <th className="px-5 py-3.5 text-[#389BFF]">
                    <span className="inline-flex items-center gap-1.5">
                      <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                      Smart Scanner
                    </span>
                  </th>
                  <th className="px-5 py-3.5 text-slate-400">Typical Cloud Apps</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {PRIVACY_COMPARISON_ROWS.map((row) => (
                  <tr key={row.dimension}>
                    <td className="px-5 py-3.5 font-medium text-white">{row.dimension}</td>
                    <td className="px-5 py-3.5 text-slate-200">{row.smartScanner}</td>
                    <td className="px-5 py-3.5 text-slate-400">{row.typicalCloudApp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
