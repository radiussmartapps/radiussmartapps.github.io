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
  Stamp,
  Unlock,
} from 'lucide-react';
import {
  TOOLKIT_ITEMS,
  TOOLKIT_TABS,
  type ToolkitItem,
  type ToolkitTab,
} from '../data/scannerData';
import { filterToolkitItems } from '../utils/toolkitFilter';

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

  const filteredTools = useMemo(
    () => filterToolkitItems(TOOLKIT_ITEMS, activeTab, ''),
    [activeTab]
  );

  return (
    <section id="toolkit" className="border-t border-slate-200/80 bg-white py-16 sm:py-22 text-slate-900">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Clean Header + Minimal Segmented Filter */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-xs font-semibold tracking-wide text-[#0381FE]">PDF Toolkit</div>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              15+ offline PDF &amp; resize tools.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter PDF and Resize tools"
            className="flex items-center gap-1 rounded-xl border border-slate-200/80 bg-[#F7F8FA] p-1 self-start sm:self-auto"
          >
            {TOOLKIT_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0381FE] ${
                    isSelected
                      ? 'bg-[#0381FE] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Quiet, Compact 4-Column Directory (Zero Paragraph Bloat) */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {filteredTools.map((tool) => (
            <div
              key={tool.id}
              className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-[#F7F8FA]/55 px-3.5 py-3 transition-colors duration-150 hover:border-slate-300 hover:bg-white"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200/90 bg-white">
                {renderToolIcon(tool.iconName)}
              </div>
              <div className="min-w-0">
                <h3 className="truncate font-display text-sm font-semibold text-slate-950">
                  {tool.title}
                </h3>
                <p className="truncate text-xs text-slate-500">{tool.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
