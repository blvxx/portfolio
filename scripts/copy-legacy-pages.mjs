#!/usr/bin/env node
/**
 * Copies legacy static pages from the repository root into dist/ after a
 * Vite build. Files are copied when present; a missing file is skipped
 * silently so this script also works in the intermediate redesign repo,
 * before the merge with blvxx/portfolio brings the legacy pages back.
 *
 * The legacy index.html is intentionally NOT copied: the React build
 * produces the new index.html for /portfolio/.
 */
import { cpSync, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const repoRoot = process.cwd();
const dist = join(repoRoot, 'dist');

if (!existsSync(dist)) {
  console.error('dist/ not found. Run "vite build" before this script.');
  process.exit(1);
}

const legacyPages = [
  'now.html',
  'journal.html',
  'case-studies.html',
  'engineering-map.html',
  'ci-status.html',
  'integration-qa.html',
  'integration-qa-ru.html',
  'payment-integration-checklist.html',
  'payment-integration-checklist-ru.html',
  'security-data-handling.html',
  'security-data-handling-ru.html',
  'website-development.html',
  '404.html',
];

const sharedAssets = ['styles.css', 'assets/', 'partials/', 'docs/', 'engineering/'];
const rootFiles = ['robots.txt', 'sitemap.xml'];

/** Copy a directory's contents without replacing the target directory itself. */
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

let copied = 0;
let skipped = 0;

for (const file of legacyPages) {
  const src = join(repoRoot, file);
  if (file === 'index.html') continue;
  if (!existsSync(src)) {
    skipped += 1;
    continue;
  }
  cpSync(src, join(dist, file));
  copied += 1;
}

for (const name of sharedAssets) {
  const src = join(repoRoot, name);
  if (!existsSync(src)) {
    skipped += 1;
    continue;
  }
  if (statSync(src).isDirectory()) {
    copyInto(src, join(dist, name.replace(/\/$/, '')));
  } else {
    cpSync(src, join(dist, name));
  }
  copied += 1;
}

for (const file of rootFiles) {
  const src = join(repoRoot, file);
  if (!existsSync(src)) {
    skipped += 1;
    continue;
  }
  cpSync(src, join(dist, file));
  copied += 1;
}

console.log(`copy-legacy-pages: copied ${copied} item(s), skipped ${skipped} (not present yet).`);
