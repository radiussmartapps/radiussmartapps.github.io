import React from 'react';
import { ArrowRight, Cpu, FolderKey, ImagePlus, Shield } from 'lucide-react';
import { BRAND_CONFIG, PRIVACY_COMPARISON_ROWS } from '../data/scannerData';

export const PrivacyArchitectureSection: React.FC = () => {
  return (
    <section id="privacy" className="bg-[#0B1221] py-20 sm:py-24 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-wide text-[#389BFF]">
              Privacy-First Architecture
            </div>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Your contracts, IDs, and signatures never touch a cloud server.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              {BRAND_CONFIG.studioName} engineered Smart Scanner so sensitive personal and business
              documents remain strictly inside your device hardware from capture to export.
            </p>
          </div>

          <a
            href="/privacy-policy.html"
            className="inline-flex items-center gap-2 self-start lg:self-auto rounded-xl border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#389BFF] hover:bg-white/[0.09] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#389BFF]"
          >
            <span>Read Full Privacy Policy</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* 3-Stage Local Execution Breakdown */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-[#389BFF]">STAGE 01</span>
              <ImagePlus className="h-4 w-4 text-[#389BFF]" aria-hidden="true" />
            </div>
            <h3 className="mt-3 font-display text-lg font-bold text-white">
              Zero-Permission Photo Picker
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Smart Scanner uses Android&rsquo;s official system Photo Picker and Document Picker.
              We never request broad all-files (<code className="font-mono text-xs text-slate-200">MANAGE_EXTERNAL_STORAGE</code>)
              or background gallery access—only the exact file you pick is opened.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-[#389BFF]">STAGE 02</span>
              <Cpu className="h-4 w-4 text-[#389BFF]" aria-hidden="true" />
            </div>
            <h3 className="mt-3 font-display text-lg font-bold text-white">
              100% On-Device Document Engine
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Edge straightening, Magic Color, OCR text recognition, signature extraction, Word
              (.docx) rendering, exact-KB compression, and PDF encryption execute locally in device
              memory with zero internet required.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-[#389BFF]">STAGE 03</span>
              <FolderKey className="h-4 w-4 text-[#389BFF]" aria-hidden="true" />
            </div>
            <h3 className="mt-3 font-display text-lg font-bold text-white">
              Isolated Sandbox &amp; User Control
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Saved folders live inside Android&rsquo;s private app sandbox. Every byte stays on
              your phone until you explicitly export or tap Share—and built-in Google UMP consent
              settings keep ad privacy transparent.
            </p>
          </div>
        </div>

        {/* Architectural Comparison Table */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.04] text-xs font-semibold text-slate-300">
                  <th className="px-6 py-4">Security &amp; Privacy Dimension</th>
                  <th className="px-6 py-4 text-[#389BFF]">
                    <span className="inline-flex items-center gap-1.5">
                      <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                      Smart Scanner (On-Device)
                    </span>
                  </th>
                  <th className="px-6 py-4 text-slate-400">Typical Cloud Scanner Apps</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {PRIVACY_COMPARISON_ROWS.map((row) => (
                  <tr key={row.dimension}>
                    <td className="px-6 py-4 font-medium text-white">{row.dimension}</td>
                    <td className="px-6 py-4 text-slate-200">{row.smartScanner}</td>
                    <td className="px-6 py-4 text-slate-400">{row.typicalCloudApp}</td>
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
