import React from 'react';
import { ArrowRight, Cpu, FolderKey, ImagePlus } from 'lucide-react';

export const PrivacyArchitectureSection: React.FC = () => {
  return (
    <section id="privacy" className="bg-[#0B1221] py-16 sm:py-20 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-xs font-semibold tracking-wide text-[#389BFF]">Privacy</div>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Your documents stay on your device.
            </h2>
          </div>

          <a
            href="/privacy-policy.html"
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:border-[#389BFF] hover:bg-white/[0.09] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#389BFF]"
          >
            <span>Read Privacy Policy</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* 3 Calm, Scannable Pillars — No Heavy Comparison Table */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <Cpu className="h-5 w-5 text-[#389BFF]" aria-hidden="true" />
            <h3 className="mt-3 font-display text-base font-bold text-white">
              100% On-Device Processing
            </h3>
            <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-300">
              Scans, OCR, signatures, and PDF encryption run locally with zero cloud servers.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <ImagePlus className="h-5 w-5 text-[#389BFF]" aria-hidden="true" />
            <h3 className="mt-3 font-display text-base font-bold text-white">
              Zero Broad Permissions
            </h3>
            <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-300">
              Android&rsquo;s system Photo &amp; Document Picker opens only the files you select.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <FolderKey className="h-5 w-5 text-[#389BFF]" aria-hidden="true" />
            <h3 className="mt-3 font-display text-base font-bold text-white">
              Private Sandbox &amp; Consent
            </h3>
            <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-300">
              No account required, isolated app storage, and clear in-app ad privacy controls.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
