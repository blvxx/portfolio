#!/usr/bin/env node
/**
 * Copies only focused service/client-support pages and shared resources.
 * Former standalone portfolio pages have been retired; their React equivalents
 * now live on the homepage. Vite itself supplies the React index and public/404.html.
 */
import { cpSync, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const repoRoot = process.cwd();
const dist = join(repoRoot, 'dist');

if (!existsSync(dist)) {
  console.error('dist/ not found. Run "vite build" before this script.');
  process.exit(1);
}

const supportingPages = [
  'integration-qa.html',
  'integration-qa-ru.html',
  'payment-integration-checklist.html',
  'payment-integration-checklist-ru.html',
  'security-data-handling.html',
  'security-data-handling-ru.html',
];

const sharedAssets = ['styles.css', 'assets/', 'partials/', 'docs/', 'engineering/'];
const rootFiles = ['robots.txt', 'sitemap.xml'];

function copyInto(srcDir, destDir) {
  mkdirSync(destDir, { recursive: true });
  for (const entry of readdirSync(srcDir)) {
    const src = join(srcDir, entry);
    const dest = join(destDir, entry);
    if (statSync(src).isDirectory()) {
      copyInto(src, dest);
    } else {
      cpSync(src, dest);
    }
  }
}

let copiedPages = 0;
let skippedPages = 0;
let copiedResources = 0;
let skippedResources = 0;

for (const file of supportingPages) {
  const src = join(repoRoot, file);
  if (!existsSync(src)) {
    skippedPages += 1;
    continue;
  }
  cpSync(src, join(dist, file));
  copiedPages += 1;
}

for (const name of sharedAssets) {
  const src = join(repoRoot, name);
  if (!existsSync(src)) {
    skippedResources += 1;
    continue;
  }
  if (statSync(src).isDirectory()) {
    copyInto(src, join(dist, name.replace(/\/$/, '')));
  } else {
    cpSync(src, join(dist, name));
  }
  copiedResources += 1;
}

for (const file of rootFiles) {
  const src = join(repoRoot, file);
  if (!existsSync(src)) {
    skippedResources += 1;
    continue;
  }
  cpSync(src, join(dist, file));
  copiedResources += 1;
}

console.log(
  `copy-supporting-pages: ${copiedPages} pages, ${copiedResources} resource groups copied; ${skippedPages + skippedResources} optional items absent.`
);
