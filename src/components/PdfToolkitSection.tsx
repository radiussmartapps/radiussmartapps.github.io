import React, { useMemo, useState } from 'react';
import {
  Archive,
  FileCheck2,
  FileImage,
  FilePlus2,
  FileSpreadsheet,
  Files,
  Hash,
  Images,
  LayoutGrid,
  Lock,
  Maximize2,
  Minimize2,
  PenLine,
  Scissors,
  Search,
  Stamp,
  Unlock,
  X,
} from 'lucide-react';
import {
  TOOLKIT_ITEMS,
  TOOLKIT_TABS,
  type ToolkitItem,
  type ToolkitTab,
} from '../data/scannerData';
import { countToolsByTab, filterToolkitItems } from '../utils/toolkitFilter';

function renderToolIcon(iconName: ToolkitItem['iconName']) {
  const cls = 'h-4 w-4 text-[#0381FE] shrink-0';
  switch (iconName) {
    case 'merge':
      return <Files className={cls} aria-hidden="true" />;
    case 'split':
      return <Scissors className={cls} aria-hidden="true" />;
    case 'compress':
      return <Minimize2 className={cls} aria-hidden="true" />;
    case 'organize':
      return <LayoutGrid className={cls} aria-hidden="true" />;
    case 'lock':
      return <Lock className={cls} aria-hidden="true" />;
    case 'unlock':
      return <Unlock className={cls} aria-hidden="true" />;
    case 'watermark':
      return <Stamp className={cls} aria-hidden="true" />;
    case 'numbers':
      return <Hash className={cls} aria-hidden="true" />;
    case 'forms':
      return <FileCheck2 className={cls} aria-hidden="true" />;
    case 'create':
      return <FilePlus2 className={cls} aria-hidden="true" />;
    case 'docx':
      return <FileSpreadsheet className={cls} aria-hidden="true" />;
    case 'img2pdf':
      return <Images className={cls} aria-hidden="true" />;
    case 'pdf2img':
      return <FileImage className={cls} aria-hidden="true" />;
    case 'zip':
      return <Archive className={cls} aria-hidden="true" />;
    case 'resizer':
      return <Maximize2 className={cls} aria-hidden="true" />;
    case 'sigresize':
      return <PenLine className={cls} aria-hidden="true" />;
  }
}

export const PdfToolkitSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ToolkitTab>('All');
  const [query, setQuery] = useState('');

  const filteredTools = useMemo(
    () => filterToolkitItems(TOOLKIT_ITEMS, activeTab, query),
    [activeTab, query]
  );

  return (
    <section id="toolkit" className="border-t border-slate-200/80 bg-white py-16 sm:py-22 text-slate-900">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Clean Header + Search */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="text-xs font-semibold tracking-wide text-[#0381FE]">
              Offline PDF Toolkit
            </div>
            <h2 className="mt-1.5 font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-950">
              15+ local PDF, conversion &amp; exact-KB tools.
            </h2>
          </div>

          <div className="w-full lg:w-68 shrink-0">
            <label htmlFor="toolkit-search" className="sr-only">
              Filter PDF and resize tools
            </label>
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="toolkit-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tools (KB, DOCX, ZIP)..."
                className="w-full rounded-xl border border-slate-200 bg-[#F7F8FA] py-2 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#0381FE] focus:bg-white focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear tool filter"
                  className="absolute right-2.5 rounded p-1 text-slate-400 hover:text-slate-700"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-4">
          <div
            role="tablist"
            aria-label="Filter PDF and Resize tools by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200/80 bg-[#F7F8FA] p-1"
          >
            {TOOLKIT_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              const count = countToolsByTab(TOOLKIT_ITEMS, tab.id);
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0381FE] ${
                    isSelected
                      ? 'bg-[#0381FE] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isSelected ? 'text-white/85' : 'text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="font-mono text-xs text-slate-500 tabular-nums">
            {filteredTools.length} / {TOOLKIT_ITEMS.length} tools
          </div>
        </div>

        {/* Compact, Scannable Tool Cards */}
        {filteredTools.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredTools.map((tool) => (
              <article
                key={tool.id}
                className="flex items-start gap-3.5 rounded-2xl border border-slate-200/85 bg-[#F7F8FA]/70 p-4 transition-colors duration-150 hover:border-[#0381FE]/40 hover:bg-white"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white">
                  {renderToolIcon(tool.iconName)}
                </div>

                <div className="min-w-0">
                  <h3 className="font-display text-sm font-bold text-slate-950">
                    {tool.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {tool.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-[#F7F8FA] p-8 text-center">
            <p className="font-display text-sm font-semibold text-slate-900">
              No tools matched &ldquo;{query}&rdquo; in {activeTab}.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab('All');
                setQuery('');
              }}
              className="mt-3 inline-flex items-center justify-center rounded-lg bg-[#0381FE] px-4 py-2 text-xs font-semibold text-white hover:bg-[#006BE0] whitespace-nowrap shrink-0"
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
