import type { ToolkitItem, ToolkitTab } from '../data/scannerData';

/**
 * Filters the PDF & Resize toolkit items by active category tab and search query.
 */
export function filterToolkitItems(
  items: readonly ToolkitItem[],
  activeTab: ToolkitTab,
  rawQuery: string
): ToolkitItem[] {
  const normalizedQuery = rawQuery.trim().toLowerCase();

  return items.filter((item) => {
    const matchesTab =
      activeTab === 'All' || item.categories.some((cat) => cat === activeTab);
    if (!matchesTab) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      item.title,
      item.summary,
      item.specNote,
      ...item.categories,
      ...item.keywords,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

/**
 * Returns the exact number of tools available under a specific filter tab.
 */
export function countToolsByTab(
  items: readonly ToolkitItem[],
  tab: ToolkitTab
): number {
  if (tab === 'All') {
    return items.length;
  }
  return items.filter((item) => item.categories.includes(tab)).length;
}
