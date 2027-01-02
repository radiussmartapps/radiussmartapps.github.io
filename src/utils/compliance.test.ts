import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  BRAND_CONFIG,
  FEATURE_SPOTLIGHTS,
  HERO_SHOWCASE_SCREENS,
} from '../data/scannerData';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');

test('index.html preserves exact Google Search Console verification tag inside <head>', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf-8');
  const headEnd = html.indexOf('</head>');
  assert.ok(headEnd > 0, 'index.html must contain </head>');
  const headSection = html.slice(0, headEnd);
  assert.ok(
    headSection.includes(
      `<meta name="google-site-verification" content="${BRAND_CONFIG.googleSiteVerification}" />`
    ),
    'Exact google-site-verification meta tag must remain inside <head>'
  );
});

test('app-ads.txt is preserved verbatim at root and public/app-ads.txt', () => {
  const rootAds = fs.readFileSync(path.join(ROOT, 'app-ads.txt'), 'utf-8').trim();
  const publicAds = fs.readFileSync(path.join(ROOT, 'public/app-ads.txt'), 'utf-8').trim();
  assert.equal(rootAds, BRAND_CONFIG.admobAppAdsLine);
  assert.equal(publicAds, BRAND_CONFIG.admobAppAdsLine);
});

test('all referenced Smart Scanner app screenshots and official icon exist in public/', () => {
  const assetPaths = new Set<string>([
    BRAND_CONFIG.appIconSrc,
    ...HERO_SHOWCASE_SCREENS.map((s) => s.imageSrc),
    ...FEATURE_SPOTLIGHTS.flatMap((f) => f.screens.map((s) => s.imageSrc)),
  ]);

  for (const webPath of assetPaths) {
    const diskPath = path.join(ROOT, 'public', webPath.replace(/^\//, ''));
    assert.ok(fs.existsSync(diskPath), `Missing public asset on disk: ${diskPath}`);
    const stat = fs.statSync(diskPath);
    assert.ok(stat.size > 1000, `Asset appears unexpectedly empty: ${diskPath}`);
  }
});

test('privacy-policy.html and terms.html remain standalone HTML pages with required disclosures', () => {
  const privacyHtml = fs.readFileSync(path.join(ROOT, 'privacy-policy.html'), 'utf-8');
  const termsHtml = fs.readFileSync(path.join(ROOT, 'terms.html'), 'utf-8');

  assert.ok(privacyHtml.startsWith('<!DOCTYPE html>'));
  assert.ok(!privacyHtml.includes("[INSERT TODAY'S DATE]"));
  assert.ok(privacyHtml.includes('100% locally on your Android device'));
  assert.ok(privacyHtml.includes('Google AdMob'));
  assert.ok(privacyHtml.includes('Approximate location'));
  assert.ok(privacyHtml.includes('Crash logs'));
  assert.ok(privacyHtml.includes('User Messaging Platform'));
  assert.ok(privacyHtml.includes(BRAND_CONFIG.supportEmail));
  assert.ok(privacyHtml.includes(BRAND_CONFIG.packageId));

  assert.ok(termsHtml.startsWith('<!DOCTYPE html>'));
  assert.ok(!termsHtml.includes("[INSERT TODAY'S DATE]"));
  assert.ok(termsHtml.includes('Terms of Use'));
  assert.ok(termsHtml.includes(BRAND_CONFIG.supportEmail));
  assert.ok(termsHtml.includes(BRAND_CONFIG.packageId));
});

test('GitHub Pages deployment files (.nojekyll and Node 24 deploy.yml) are present', () => {
  assert.ok(fs.existsSync(path.join(ROOT, '.nojekyll')));
  assert.ok(fs.existsSync(path.join(ROOT, 'public/.nojekyll')));
  const workflowPath = path.join(ROOT, '.github/workflows/deploy.yml');
  assert.ok(fs.existsSync(workflowPath));
  const workflow = fs.readFileSync(workflowPath, 'utf-8');
  assert.ok(workflow.includes('actions/checkout@v7'));
  assert.ok(workflow.includes('actions/setup-node@v7'));
  assert.ok(workflow.includes('actions/configure-pages@v6'));
  assert.ok(workflow.includes('actions/upload-pages-artifact@v5'));
  assert.ok(workflow.includes('actions/deploy-pages@v5'));
});
