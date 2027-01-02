import test from 'node:test';
import assert from 'node:assert/strict';
import { TOOLKIT_ITEMS } from '../data/scannerData';
import { countToolsByTab, filterToolkitItems } from './toolkitFilter';

test('All tab returns all 16 offline PDF, conversion, and resize tools', () => {
  const all = filterToolkitItems(TOOLKIT_ITEMS, 'All', '');
  assert.equal(all.length, 16);
  assert.equal(countToolsByTab(TOOLKIT_ITEMS, 'All'), 16);
});

test('Category tabs filter accurately across PDF, Convert, and Resize', () => {
  const pdfTools = filterToolkitItems(TOOLKIT_ITEMS, 'PDF', '');
  const convertTools = filterToolkitItems(TOOLKIT_ITEMS, 'Convert', '');
  const resizeTools = filterToolkitItems(TOOLKIT_ITEMS, 'Resize', '');

  assert.ok(pdfTools.length >= 9);
  assert.ok(convertTools.length >= 5);
  assert.ok(resizeTools.length >= 3);

  assert.ok(pdfTools.every((item) => item.categories.includes('PDF')));
  assert.ok(convertTools.every((item) => item.categories.includes('Convert')));
  assert.ok(resizeTools.every((item) => item.categories.includes('Resize')));
});

test('Keyword search matches exact-KB solver, Word (.docx), and Signature Resizer', () => {
  const kbTools = filterToolkitItems(TOOLKIT_ITEMS, 'All', 'KB');
  assert.ok(kbTools.some((item) => item.id === 'compress-pdf'));
  assert.ok(kbTools.some((item) => item.id === 'photo-doc-resizer'));
  assert.ok(kbTools.some((item) => item.id === 'signature-resizer'));

  const docxTools = filterToolkitItems(TOOLKIT_ITEMS, 'Convert', 'docx');
  assert.equal(docxTools.length, 1);
  assert.equal(docxTools[0].id, 'docx-to-pdf');

  const noMatch = filterToolkitItems(TOOLKIT_ITEMS, 'Resize', 'nonexistent-tool-xyz');
  assert.equal(noMatch.length, 0);
});
