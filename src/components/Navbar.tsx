import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG } from '../data/scannerData';
import { SmartScannerIcon } from './SmartScannerIcon';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'PDF Toolkit', href: '#toolkit' },
  { label: 'Privacy', href: '#privacy' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Support', href: '#support' },
] as const;

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B1221]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 md:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Lockup */}
        <a
          href="#top"
          className="flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#389BFF] rounded-lg"
        >
          <SmartScannerIcon size={32} className="shrink-0 shadow-sm shadow-[#0381FE]/30 rounded-[9px]" />
          <span className="font-display text-[15px] sm:text-base font-bold tracking-tight text-white">
            {BRAND_CONFIG.appName}
          </span>
          <span className="hidden lg:inline text-slate-500" aria-hidden="true">
            /
          </span>
          <span className="hidden lg:inline text-xs font-medium text-slate-300">
            {BRAND_CONFIG.studioName}
          </span>
        </a>

        {/* Zone 2: Primary Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 text-slate-300 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#389BFF] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={BRAND_CONFIG.googlePlayUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg bg-[#0381FE] px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm shadow-[#0381FE]/30 transition-all duration-150 hover:bg-[#1d8eff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#389BFF] whitespace-nowrap shrink-0"
          >
            <span className="sm:hidden">Google Play</span>
            <span className="hidden sm:inline">Get on Google Play</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition-colors hover:bg-white/10 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#389BFF]"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-primary-menu"
          aria-label="Mobile Navigation"
          className="border-t border-white/10 bg-[#0B1221] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-4 border-t border-white/10 px-3 pt-3 text-xs text-slate-400">
              <a href="/privacy-policy.html" className="hover:text-white">
                Privacy Policy
              </a>
              <span aria-hidden="true">·</span>
              <a href="/terms.html" className="hover:text-white">
                Terms of Use
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};
