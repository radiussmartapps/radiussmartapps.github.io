import React, { useState } from 'react';
import { Check, ChevronDown, Copy, Mail } from 'lucide-react';
import { BRAND_CONFIG, FAQ_ITEMS } from '../data/scannerData';
import { SmartScannerIcon } from './SmartScannerIcon';

export const FaqSupportSection: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const handleCopyEmail = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(BRAND_CONFIG.supportEmail).catch(() => {});
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <section className="bg-[#F7F8FA] py-16 sm:py-22 text-slate-900">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Concise FAQ Accordion (7 cols) */}
          <div id="faq" className="lg:col-span-7 scroll-mt-24">
            <div className="text-xs font-semibold tracking-wide text-[#0381FE]">FAQ</div>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              Quick answers.
            </h2>

            <div className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200/90 bg-white">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id} className="px-5 py-4">
                    <h3>
                      <button
                        type="button"
                        onClick={() => handleToggleFaq(item.id)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        id={`faq-trigger-${item.id}`}
                        className="flex w-full items-center justify-between gap-4 text-left font-display text-sm sm:text-base font-semibold text-slate-950 transition-colors hover:text-[#0381FE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0381FE] rounded"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 ${
                            isOpen ? 'rotate-180 text-[#0381FE]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${item.id}`}
                        className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-600"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Direct Studio Contact Card (5 cols) */}
          <div id="support" className="lg:col-span-5 scroll-mt-24">
            <div className="text-xs font-semibold tracking-wide text-[#0381FE]">Support</div>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              Contact {BRAND_CONFIG.studioName}.
            </h2>

            <div className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-6">
              <div className="flex items-center gap-3">
                <SmartScannerIcon size={40} className="shrink-0" />
                <div>
                  <h3 className="font-display text-base font-bold text-slate-950">
                    {BRAND_CONFIG.appName} Support
                  </h3>
                  <p className="text-xs text-slate-500">Questions, feedback &amp; privacy inquiries</p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-slate-200 bg-[#F7F8FA] px-3.5 py-2.5 font-mono text-xs sm:text-sm font-medium text-slate-900 break-all">
                {BRAND_CONFIG.supportEmail}
              </div>

              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${BRAND_CONFIG.supportEmail}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0381FE] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#006BE0] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0381FE]"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Email Support</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 transition-colors hover:border-[#0381FE] hover:text-[#0381FE] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0381FE]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4 space-y-2 text-xs text-slate-600">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">Publisher</span>
                  <span className="font-semibold text-slate-900">{BRAND_CONFIG.studioName}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">Package</span>
                  <code className="font-mono text-[11px] text-slate-800">
                    {BRAND_CONFIG.packageId}
                  </code>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                  <span className="text-slate-500">Legal</span>
                  <div className="flex items-center gap-2 font-semibold text-[#0381FE]">
                    <a href="/privacy-policy.html" className="hover:underline">
                      Privacy Policy
                    </a>
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <a href="/terms.html" className="hover:underline">
                      Terms
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
