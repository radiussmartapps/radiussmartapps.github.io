import React, { useState } from 'react';
import { Check, ChevronDown, Copy, Mail, FileText } from 'lucide-react';
import { BRAND_CONFIG, FAQ_ITEMS } from '../data/scannerData';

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
    <section className="bg-[#F7F8FA] py-20 sm:py-24 text-slate-900">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* FAQ Accordion Column (7 cols) */}
          <div id="faq" className="lg:col-span-7 scroll-mt-24">
            <div className="text-xs font-semibold tracking-wide text-[#0381FE]">
              Frequently Asked Questions
            </div>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              Clear answers on local processing, permissions &amp; PDF tools.
            </h2>

            <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200/90 bg-white">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id} className="p-5 sm:p-6">
                    <h3>
                      <button
                        type="button"
                        onClick={() => handleToggleFaq(item.id)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        id={`faq-trigger-${item.id}`}
                        className="flex w-full items-start justify-between gap-4 text-left font-display text-base font-semibold text-slate-950 transition-colors hover:text-[#0381FE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0381FE] rounded"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`mt-0.5 h-5 w-5 shrink-0 text-slate-400 transition-transform duration-150 ${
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
                        className="mt-3 text-sm leading-relaxed text-slate-600"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Support Contact & App Specifications Column (5 cols) */}
          <div id="support" className="lg:col-span-5 scroll-mt-24">
            <div className="text-xs font-semibold tracking-wide text-[#0381FE]">
              Support &amp; Studio Contact
            </div>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              Direct help from {BRAND_CONFIG.studioName}.
            </h2>

            <div className="mt-8 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF7FF] text-[#0381FE]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>

              <h3 className="mt-4 font-display text-lg font-bold text-slate-950">
                Support &amp; Privacy Inquiries
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Have a question about Smart Scanner, need help with a specific document workflow, or
                want to share a feature request? Email our studio directly—we typically reply within
                2 business days.
              </p>

              <div className="mt-5 rounded-xl border border-slate-200 bg-[#F7F8FA] px-4 py-3 font-mono text-xs sm:text-sm font-medium text-slate-900 break-all">
                {BRAND_CONFIG.supportEmail}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${BRAND_CONFIG.supportEmail}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0381FE] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#006BE0] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0381FE]"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Email Support</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 transition-colors hover:border-[#0381FE] hover:text-[#0381FE] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0381FE]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
                      <span>Copied Email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>

              {/* Technical App Metadata & Legal Quick Links */}
              <div className="mt-7 border-t border-slate-200 pt-5 space-y-2.5 text-xs text-slate-600">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">Application</span>
                  <span className="font-semibold text-slate-900">{BRAND_CONFIG.appName}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">Publisher</span>
                  <span className="font-semibold text-slate-900">{BRAND_CONFIG.studioName}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">Android Package</span>
                  <code className="font-mono text-[11px] text-slate-800">
                    {BRAND_CONFIG.packageId}
                  </code>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    Compliance Docs
                  </span>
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
