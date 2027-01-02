import React from 'react';
import { BRAND_CONFIG } from '../data/scannerData';
import { SmartScannerIcon } from './SmartScannerIcon';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-[#0B1221] py-12 text-slate-400">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#389BFF] rounded-lg"
            >
              <SmartScannerIcon size={30} className="shrink-0 rounded-[8px]" />
              <span className="font-display text-base font-bold tracking-tight text-white">
                {BRAND_CONFIG.studioName}
              </span>
            </a>
            <p className="mt-2 text-xs text-slate-400">
              {BRAND_CONFIG.appName} — {BRAND_CONFIG.appSubtitle} · Android ({BRAND_CONFIG.packageId})
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-slate-300"
          >
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#toolkit" className="hover:text-white transition-colors">
              PDF Toolkit
            </a>
            <a href="/privacy-policy.html" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="/terms.html" className="hover:text-white transition-colors">
              Terms of Use
            </a>
            <a href="/app-ads.txt" className="hover:text-white transition-colors font-mono text-xs">
              app-ads.txt
            </a>
            <a
              href={`mailto:${BRAND_CONFIG.supportEmail}`}
              className="hover:text-white transition-colors"
            >
              Contact
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <span>
            &copy; {new Date().getFullYear()} {BRAND_CONFIG.studioName}. All rights reserved.
          </span>
          <span>Google Play and Android are trademarks of Google LLC.</span>
        </div>
      </div>
    </footer>
  );
};
