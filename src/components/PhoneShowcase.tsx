import React, { useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Check,
  FileText,
  FolderLock,
  Lock,
  Moon,
  PenTool,
  Search,
  Sliders,
  Layers,
  Minimize2,
  FileSpreadsheet,
} from 'lucide-react';
import { PHONE_SCREENS, type PhoneScreenItem } from '../data/scannerData';

export const PhoneShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeScreen: PhoneScreenItem = PHONE_SCREENS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + PHONE_SCREENS.length) % PHONE_SCREENS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % PHONE_SCREENS.length);
  };

  return (
    <div className="flex flex-col items-center">
      {/* Interactive Screen Selector Tabs */}
      <div
        role="tablist"
        aria-label="Smart Scanner Android screens"
        className="mb-4 grid w-full max-w-[380px] grid-cols-5 gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1"
      >
        {PHONE_SCREENS.map((screen, index) => {
          const isSelected = index === activeIndex;
          return (
            <button
              key={screen.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`phone-panel-${screen.id}`}
              id={`phone-tab-${screen.id}`}
              onClick={() => setActiveIndex(index)}
              className={`rounded-lg px-1.5 py-1.5 text-[11px] sm:text-xs font-medium text-center transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#389BFF] ${
                isSelected
                  ? 'bg-[#0381FE] text-white shadow-sm'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              {screen.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Android Hardware Bezel */}
      <div
        id={`phone-panel-${activeScreen.id}`}
        role="tabpanel"
        aria-labelledby={`phone-tab-${activeScreen.id}`}
        className="relative w-full max-w-[380px] rounded-[34px] border border-white/15 bg-gradient-to-b from-[#172238] to-[#0B1221] p-3 shadow-2xl shadow-black/50"
      >
        {/* Inner AMOLED Viewport */}
        <div className="overflow-hidden rounded-[24px] border border-white/10 bg-[#080D18]">
          {/* Android Status Bar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0B1221] px-4 py-2 text-[11px] font-medium text-slate-300">
            <span className="font-mono tabular-nums">09:41</span>
            <span className="h-2.5 w-2.5 rounded-full bg-slate-900 ring-1 ring-white/20" aria-hidden="true" />
            <span className="text-[10px] font-semibold text-[#389BFF]">On-Device</span>
          </div>

          {/* Screen 1: Live Auto-Edge Camera */}
          {activeScreen.id === 'camera' && (
            <div className="flex h-[390px] flex-col justify-between bg-[#090F1C] p-4">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span className="font-semibold text-white">Auto-Edge Camera</span>
                <span className="font-mono text-[11px] text-[#389BFF] tabular-nums">Batch · 3 Pages</span>
              </div>

              {/* Viewfinder with Quad Perspective Lock */}
              <div className="relative my-2 flex-1 rounded-xl border border-white/10 bg-[#111A2E] p-4 overflow-hidden">
                {/* Perspective Document Sheet */}
                <div className="relative mx-auto mt-1 h-[205px] w-[178px] rounded-md border-2 border-[#389BFF] bg-white p-3.5 shadow-lg shadow-[#0381FE]/20">
                  {/* 4 Precision Quad Handles */}
                  <span className="absolute -left-1.5 -top-1.5 h-3 w-3 rounded-full border-2 border-white bg-[#0381FE]" />
                  <span className="absolute -right-1.5 -top-1.5 h-3 w-3 rounded-full border-2 border-white bg-[#0381FE]" />
                  <span className="absolute -bottom-1.5 -left-1.5 h-3 w-3 rounded-full border-2 border-white bg-[#0381FE]" />
                  <span className="absolute -bottom-1.5 -right-1.5 h-3 w-3 rounded-full border-2 border-white bg-[#0381FE]" />

                  {/* Animated Scan Beam */}
                  <div
                    aria-hidden="true"
                    className="animate-scan-beam pointer-events-none absolute inset-x-0 top-6 h-0.5 bg-gradient-to-r from-transparent via-[#0381FE] to-transparent shadow-[0_0_10px_#0381FE]"
                  />

                  <div className="mb-2.5 flex items-center justify-between border-b border-slate-200 pb-2">
                    <div className="h-2.5 w-20 rounded bg-slate-900" />
                    <div className="font-mono text-[9px] font-semibold text-[#0381FE]">A4 · 300 DPI</div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="h-1.5 w-full rounded bg-slate-200" />
                    <div className="h-1.5 w-5/6 rounded bg-slate-200" />
                    <div className="h-1.5 w-full rounded bg-slate-200" />
                    <div className="h-1.5 w-2/3 rounded bg-slate-200" />
                  </div>
                  <div className="mt-4 rounded bg-slate-100 p-2">
                    <div className="h-1.5 w-3/4 rounded bg-slate-300" />
                    <div className="mt-1.5 h-1.5 w-1/2 rounded bg-slate-300" />
                  </div>
                  <div className="mt-4 flex items-center justify-between pt-2 border-t border-slate-100">
                    <span className="text-[8px] font-medium text-slate-500">EDGE LOCKED</span>
                    <span className="text-[8px] font-semibold text-emerald-700">HOLD STEADY</span>
                  </div>
                </div>
              </div>

              {/* Camera Mode Row & Shutter */}
              <div>
                <div className="mb-2.5 flex items-center justify-center gap-3 text-[11px] font-medium text-slate-400">
                  <span className="font-semibold text-[#389BFF]">Document</span>
                  <span>·</span>
                  <span>ID Card</span>
                  <span>·</span>
                  <span>Book</span>
                  <span>·</span>
                  <span>QR Code</span>
                </div>
                <div className="flex items-center justify-between px-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[11px] font-mono text-white tabular-nums">
                    03
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white p-1">
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0381FE]">
                      <Camera className="h-4 w-4 text-white" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold text-[#389BFF]">Save PDF</div>
                </div>
              </div>
            </div>
          )}

          {/* Screen 2: Enhance & Signature Studio */}
          {activeScreen.id === 'enhance' && (
            <div className="flex h-[390px] flex-col justify-between bg-[#0E1628] p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-white">Enhance &amp; Sign</span>
                <span className="text-[11px] font-medium text-emerald-400">Magic Color Active</span>
              </div>

              <div className="my-2 flex-1 rounded-xl border border-white/10 bg-white p-4 text-slate-900 shadow-inner">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="text-[11px] font-bold tracking-tight text-slate-900">
                    SERVICE AGREEMENT
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">Page 1 / 2</span>
                </div>

                <div className="mt-3 space-y-2 text-[10px] leading-relaxed text-slate-600">
                  <p>
                    1. All scanned pages are de-shadowed and contrast-balanced locally using Magic Color.
                  </p>
                  <p className="rounded bg-amber-100/90 px-1.5 py-0.5 font-medium text-slate-900">
                    2. Highlighted Clause: Retained 100% offline under client custody.
                  </p>
                </div>

                {/* Extracted Real Ink Signature Box */}
                <div className="mt-4 rounded-lg border border-dashed border-[#0381FE] bg-[#EFF7FF] p-2.5">
                  <div className="flex items-center justify-between text-[9px] font-semibold text-[#0054B4]">
                    <span>INK SIGNATURE · EXTRACTED</span>
                    <span>Transparent PNG</span>
                  </div>
                  <svg
                    viewBox="0 0 180 42"
                    className="mt-1 h-9 w-full"
                    fill="none"
                    aria-label="Extracted ink signature preview"
                  >
                    <path
                      d="M12 31C22 14 31 10 35 25C38 35 48 15 58 18C67 21 63 32 74 28C86 24 98 11 107 21C114 29 124 23 142 19C152 17 161 18 169 16"
                      stroke="#0047AB"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Filter & Studio Controls */}
              <div className="space-y-2">
                <div className="grid grid-cols-3 gap-1.5 text-center text-[11px] font-medium">
                  <div className="rounded-lg bg-[#0381FE] py-1.5 text-white">Magic Color</div>
                  <div className="rounded-lg bg-white/5 py-1.5 text-slate-300">Crisp B&amp;W</div>
                  <div className="rounded-lg bg-white/5 py-1.5 text-slate-300">Grayscale</div>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-[11px] text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <PenTool className="h-3.5 w-3.5 text-[#389BFF]" />
                    Signature &amp; Markup
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <Sliders className="h-3.5 w-3.5" />
                    Tone +14%
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Screen 3: PDF Tools Hub */}
          {activeScreen.id === 'hub' && (
            <div className="flex h-[390px] flex-col justify-between bg-[#0B1221] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-white">Offline PDF Studio</div>
                  <div className="text-[11px] text-slate-400">15+ Local Document Tools</div>
                </div>
                <span className="font-mono text-[10px] text-[#389BFF]">0 KB Cloud</span>
              </div>

              <div className="my-2 grid grid-cols-2 gap-2">
                {[
                  { icon: Layers, name: 'Merge PDF', sub: 'Combine files' },
                  { icon: Minimize2, name: 'Compress KB', sub: 'Exact KB solver' },
                  { icon: Lock, name: 'Protect PDF', sub: 'Password lock' },
                  { icon: FileSpreadsheet, name: 'Word to PDF', sub: '.docx offline' },
                  { icon: PenTool, name: 'Sign & Form', sub: 'Ink & AcroForm' },
                  { icon: Sliders, name: 'Photo Resizer', sub: 'Exact px & DPI' },
                ].map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <div
                      key={tool.name}
                      className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5"
                    >
                      <Icon className="h-4 w-4 text-[#389BFF]" aria-hidden="true" />
                      <div className="mt-1.5 text-[11px] font-semibold text-white">{tool.name}</div>
                      <div className="text-[10px] text-slate-400">{tool.sub}</div>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-xl border border-[#389BFF]/30 bg-[#0381FE]/10 px-3 py-2.5 text-[11px] text-slate-200">
                <div className="flex items-center justify-between font-semibold text-white">
                  <span>Target KB Solver Ready</span>
                  <span className="font-mono text-[#389BFF] tabular-nums">&le; 200 KB</span>
                </div>
                <div className="mt-0.5 text-[10px] text-slate-300">
                  Portal-ready PDF &amp; signature sizing on-device
                </div>
              </div>
            </div>
          )}

          {/* Screen 4: Private Files Library */}
          {activeScreen.id === 'library' && (
            <div className="flex h-[390px] flex-col justify-between bg-[#0B1221] p-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">Private Files Library</span>
                  <FolderLock className="h-4 w-4 text-[#389BFF]" aria-hidden="true" />
                </div>
                <div className="mt-2.5 flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] text-slate-400">
                  <Search className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>Search titles &amp; offline OCR text...</span>
                </div>
              </div>

              <div className="my-2 space-y-2">
                {[
                  {
                    title: 'Employment_Contract_Signed.pdf',
                    meta: '4 pages · 248 KB · Password Locked',
                    locked: true,
                  },
                  {
                    title: 'Passport_ID_DualSide_300DPI.pdf',
                    meta: '1 page · 142 KB · ID Card Mode',
                    locked: true,
                  },
                  {
                    title: 'Q4_Expense_Receipts_Batch.pdf',
                    meta: '9 pages · 410 KB · OCR Indexed',
                    locked: false,
                  },
                  {
                    title: 'Exam_Portal_Signature_18KB.jpg',
                    meta: '140×60 px · 18.4 KB · Resized',
                    locked: false,
                  },
                ].map((doc) => (
                  <div
                    key={doc.title}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5"
                  >
                    <div className="min-w-0 pr-2">
                      <div className="truncate text-[11px] font-semibold text-white">
                        {doc.title}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] text-slate-400 tabular-nums">
                        {doc.meta}
                      </div>
                    </div>
                    {doc.locked ? (
                      <Lock className="h-3.5 w-3.5 shrink-0 text-[#389BFF]" aria-label="Encrypted" />
                    ) : (
                      <FileText className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                    )}
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] text-slate-400">
                <span>App Sandbox Storage</span>
                <span className="text-emerald-400">Zero Cloud Sync</span>
              </div>
            </div>
          )}

          {/* Screen 5: True OLED Dark Mode OCR */}
          {activeScreen.id === 'ocr' && (
            <div className="flex h-[390px] flex-col justify-between bg-[#000000] p-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                  <Moon className="h-3.5 w-3.5 text-[#389BFF]" aria-hidden="true" />
                  True OLED Night OCR
                </span>
                <span className="font-mono text-[10px] text-slate-400">#000000 AMOLED</span>
              </div>

              <div className="my-2 flex-1 rounded-xl border border-white/15 bg-[#050505] p-3.5 text-[11px] leading-relaxed text-slate-200">
                <div className="mb-2 flex items-center justify-between text-[10px] text-slate-400">
                  <span>EXTRACTED TEXT · OFFLINE</span>
                  <span className="font-mono text-emerald-400 tabular-nums">194 words</span>
                </div>
                <p className="text-slate-200">
                  Invoice <span className="rounded bg-[#0381FE]/30 px-1 text-white">#INV-2048</span>{' '}
                  verified on-device. Total remittance due within 30 calendar days of receipt.
                </p>
                <p className="mt-2.5 text-slate-300">
                  All recognized text blocks remain searchable and selectable inside Smart Scanner with zero network requests.
                </p>
                <div className="mt-3 flex items-center gap-1.5 text-[10px] font-medium text-[#389BFF]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ready to copy, share, or export as .TXT / PDF</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 text-[10px] text-slate-400">
                  <span>Day</span>
                  <span>·</span>
                  <span>Sepia</span>
                  <span>·</span>
                  <span className="font-semibold text-white">True OLED</span>
                </div>
                <span className="rounded-lg bg-[#0381FE] px-3 py-1.5 text-[11px] font-semibold text-white">
                  Copy Text
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Screen Caption + Prev/Next Stepper */}
      <div className="mt-4 flex w-full max-w-[380px] items-start justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
        <div className="min-w-0">
          <div className="text-xs font-semibold text-white">{activeScreen.title}</div>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">{activeScreen.caption}</p>
          <div className="mt-1.5 text-[11px] font-medium text-[#389BFF]">{activeScreen.specLine}</div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous phone screen"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#389BFF]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next phone screen"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#389BFF]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
