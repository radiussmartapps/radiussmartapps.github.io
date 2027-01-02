import React, { useState } from 'react';
import { Check, Copy, QrCode, ScanLine, PenTool, BookOpen } from 'lucide-react';

type CaptureMode = 'page' | 'id' | 'book' | 'qr';
type EnhanceFilter = 'magic' | 'bw' | 'signature';
type ReaderTheme = 'day' | 'sepia' | 'oled';

export const BentoPillarsSection: React.FC = () => {
  const [captureMode, setCaptureMode] = useState<CaptureMode>('page');
  const [enhanceFilter, setEnhanceFilter] = useState<EnhanceFilter>('magic');
  const [readerTheme, setReaderTheme] = useState<ReaderTheme>('oled');
  const [copiedOcr, setCopiedOcr] = useState(false);
  const [applicantName, setApplicantName] = useState('A. Sharma');

  const handleCopySampleOcr = () => {
    const sample =
      'Clause 4.2 — All document scans, extracted text, and cryptographic PDF locks execute locally on the user device.';
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(sample).catch(() => {});
    }
    setCopiedOcr(true);
    window.setTimeout(() => setCopiedOcr(false), 2000);
  };

  return (
    <section id="features" className="bg-[#F7F8FA] py-20 sm:py-24 text-slate-900">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <div className="text-xs font-semibold tracking-wide text-[#0381FE]">
            Core Studio Architecture
          </div>
          <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-950">
            Engineered for precision capture, crisp cleanup, and instant offline reading.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Every core workflow in Smart Scanner is built natively for Android with Material Design
            3 ergonomics, smooth 60fps viewfinder overlays, and zero server round-trips.
          </p>
        </div>

        {/* Asymmetric 12-Column Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Pillar 01: Smart Camera & Batch Capture (7 cols) */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-[#0381FE]">
                  01. Smart Camera &amp; Batch Capture
                </span>
                <ScanLine className="h-4 w-4 text-[#0381FE]" aria-hidden="true" />
              </div>
              <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-slate-950">
                Real-time edge lock, ID front/back pairing, Book split &amp; QR Studio
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                Automatic quad boundary detection locks onto tilted pages, straightens perspective
                distortion, and captures multi-page batches hands-free—with dedicated layouts for
                two-sided ID cards, open books, and instant QR/barcode scanning or generation.
              </p>
            </div>

            {/* Interactive Capture Mode Switcher */}
            <div className="mt-6">
              <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1">
                {(
                  [
                    { id: 'page', label: 'Auto-Edge Page' },
                    { id: 'id', label: 'ID Front / Back' },
                    { id: 'book', label: 'Book Mode' },
                    { id: 'qr', label: 'QR Studio' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setCaptureMode(mode.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0381FE] ${
                      captureMode === mode.id
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>

              {/* Mode Visual Stage */}
              <div className="mt-4 rounded-xl border border-slate-200 bg-[#0B1221] p-5 text-white">
                {captureMode === 'page' && (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-semibold text-[#389BFF]">
                        Perspective Dewarp &amp; Batch Queue
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        Sub-pixel corner tracking corrects keystone tilt and crops cluttered desk
                        backgrounds automatically.
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 font-mono text-xs text-slate-200 tabular-nums">
                      <span className="rounded-md border border-[#389BFF]/40 bg-[#0381FE]/15 px-2.5 py-1.5 text-[#389BFF]">
                        Quad Locked · 99.4%
                      </span>
                    </div>
                  </div>
                )}

                {captureMode === 'id' && (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-semibold text-[#389BFF]">
                        Single &amp; Double-Sided ID Card Composer
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        Scan front and reverse sides sequentially and align both faces onto a clean,
                        true-scale A4 printable sheet.
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="rounded border border-white/20 bg-white/10 px-2.5 py-1.5 font-mono text-[11px]">
                        FRONT
                      </div>
                      <div className="rounded border border-[#389BFF] bg-[#0381FE]/20 px-2.5 py-1.5 font-mono text-[11px] text-[#389BFF]">
                        BACK
                      </div>
                    </div>
                  </div>
                )}

                {captureMode === 'book' && (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-semibold text-[#389BFF]">
                        Dual-Page Book Spread Splitter
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        Align the center spine guide once to split facing pages into two sequential,
                        flattened PDF sheets in a single shutter tap.
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[#389BFF] shrink-0">
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                      <span>Left + Right &rarr; 2 Pages</span>
                    </div>
                  </div>
                )}

                {captureMode === 'qr' && (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-semibold text-[#389BFF]">
                        Instant QR &amp; Barcode Scanner + Generator
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        Decode URLs, Wi-Fi credentials, vCards, and product barcodes offline—or
                        generate high-resolution QR codes ready to save or share.
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[#389BFF] shrink-0">
                      <QrCode className="h-4 w-4" aria-hidden="true" />
                      <span>URL · Wi-Fi · Contact · Text</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </article>

          {/* Pillar 02: Enhance & Signature Studio (5 cols) */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-[#0381FE]">
                  02. Enhance &amp; Signature Studio
                </span>
                <PenTool className="h-4 w-4 text-[#0381FE]" aria-hidden="true" />
              </div>
              <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-slate-950">
                Magic Color cleanup &amp; real ink signatures
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                Erase harsh phone shadows with Magic Color or Crisp B&amp;W, fine-tune Brightness,
                Contrast, and Gamma, and sign contracts by extracting your ink signature from paper,
                drawing, or typing.
              </p>
            </div>

            {/* Interactive Filter & Signature Preview */}
            <div className="mt-6">
              <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
                {(
                  [
                    { id: 'magic', label: 'Magic Color' },
                    { id: 'bw', label: 'Crisp B&W' },
                    { id: 'signature', label: 'Ink Signature' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setEnhanceFilter(tab.id)}
                    className={`flex-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0381FE] ${
                      enhanceFilter === tab.id
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div
                className={`mt-4 rounded-xl border p-4 transition-colors ${
                  enhanceFilter === 'bw'
                    ? 'border-slate-300 bg-white text-black'
                    : 'border-slate-200 bg-[#FAFBFD] text-slate-900'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-semibold">
                  <span>
                    {enhanceFilter === 'magic' && 'Shadow-Removed Color Balance'}
                    {enhanceFilter === 'bw' && 'High-Contrast Archival Monochrome'}
                    {enhanceFilter === 'signature' && 'Extracted Paper Ink + Inline Highlight'}
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">300 DPI</span>
                </div>

                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    enhanceFilter === 'bw' ? 'font-medium text-black' : 'text-slate-600'
                  }`}
                >
                  {enhanceFilter === 'signature' ? (
                    <span className="rounded bg-yellow-200/80 px-1 py-0.5 text-slate-950">
                      Approved &amp; signed locally with transparent background ink.
                    </span>
                  ) : (
                    'Uneven warm lamp shadows are normalized into crisp white paper while preserving stamp and ink fidelity.'
                  )}
                </p>

                <div className="mt-3 flex items-center justify-between border-t border-slate-200/80 pt-2.5">
                  <span className="text-[10px] font-medium text-slate-500">Authorized Signatory</span>
                  <svg viewBox="0 0 120 26" className="h-5 w-24" fill="none" aria-hidden="true">
                    <path
                      d="M6 20C14 8 21 6 24 17C27 23 35 10 43 12C51 14 48 21 57 18C67 15 76 7 83 14C89 20 98 15 114 12"
                      stroke={enhanceFilter === 'bw' ? '#000000' : '#0054B4'}
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </article>

          {/* Pillar 03: Instant On-Device OCR & True OLED Reader (12 cols split) */}
          <article className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 lg:col-span-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="text-xs font-semibold text-[#0381FE]">
                  03. Instant On-Device OCR &amp; OLED PDF Reader
                </span>
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-slate-950">
                  Extract text completely offline and read in Day, Sepia, or True OLED Night themes
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                  Recognize, search, and copy selectable text from camera captures or saved pages
                  with zero internet connection. Open any PDF in a fast built-in reader featuring
                  eye-friendly reading themes and interactive fillable PDF form fields.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
                  <span>Offline Text Search &amp; Copy</span>
                  <span aria-hidden="true">·</span>
                  <span>True #000000 OLED Night Theme</span>
                  <span aria-hidden="true">·</span>
                  <span>Fillable PDF Forms</span>
                </div>
              </div>

              {/* Interactive Reader Theme + Fillable Form & OCR Preview */}
              <div className="lg:col-span-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
                    {(
                      [
                        { id: 'day', label: 'Day' },
                        { id: 'sepia', label: 'Sepia' },
                        { id: 'oled', label: 'True OLED' },
                      ] as const
                    ).map((theme) => (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => setReaderTheme(theme.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0381FE] ${
                          readerTheme === theme.id
                            ? 'bg-white text-slate-950 shadow-xs'
                            : 'text-slate-600 hover:text-slate-950'
                        }`}
                      >
                        {theme.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleCopySampleOcr}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#0381FE] hover:text-[#0381FE] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0381FE]"
                  >
                    {copiedOcr ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                        <span>Copied OCR Text</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy OCR Sample</span>
                      </>
                    )}
                  </button>
                </div>

                <div
                  className={`rounded-xl border p-5 transition-colors ${
                    readerTheme === 'oled'
                      ? 'border-slate-800 bg-[#000000] text-slate-100'
                      : readerTheme === 'sepia'
                      ? 'border-[#E3D5B8] bg-[#FBF5E8] text-[#3A2E1F]'
                      : 'border-slate-200 bg-white text-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] opacity-75">
                    <span className="font-semibold">OCR + Fillable Form Preview</span>
                    <span className="font-mono">
                      {readerTheme === 'oled'
                        ? '#000000 OLED'
                        : readerTheme === 'sepia'
                        ? 'Warm Sepia'
                        : 'Crisp Day'}
                    </span>
                  </div>

                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed">
                    Clause 4.2 — All document scans, extracted text, and cryptographic PDF locks
                    execute locally on the user device.
                  </p>

                  <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-2 border-t border-current/10 pt-3">
                    <label
                      htmlFor="demo-pdf-form-field"
                      className="text-xs font-medium opacity-80 whitespace-nowrap shrink-0"
                    >
                      Fillable PDF Field:
                    </label>
                    <input
                      id="demo-pdf-form-field"
                      type="text"
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      className={`w-full rounded-lg border px-2.5 py-1.5 text-xs font-medium focus-visible:outline-2 focus-visible:outline-[#0381FE] ${
                        readerTheme === 'oled'
                          ? 'border-white/20 bg-white/5 text-white'
                          : readerTheme === 'sepia'
                          ? 'border-[#D4C3A1] bg-white/70 text-[#2B2115]'
                          : 'border-slate-200 bg-slate-50 text-slate-900'
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
