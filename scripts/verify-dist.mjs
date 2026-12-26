import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const indexPath = path.join(distDir, 'index.html');

function fail(message) {
  console.error(`[verify-dist] FAIL: ${message}`);
  process.exit(1);
}

if (!fs.existsSync(indexPath)) {
  fail('dist/index.html is missing. Run "npm run build" first.');
}

const html = fs.readFileSync(indexPath, 'utf8');

if (/src=["']\/?src\/main\.tsx["']/i.test(html) || /\.tsx["']/i.test(html)) {
  fail('dist/index.html still references an unbundled .tsx source file.');
}

if (!/http-equiv=["']Content-Security-Policy["']/i.test(html)) {
  fail('dist/index.html is missing the Content-Security-Policy meta tag.');
}

if (!fs.existsSync(path.join(distDir, '.nojekyll'))) {
  fail('dist/.nojekyll is missing (required for GitHub Pages).');
}

// Check all local script src and stylesheet/asset href references resolve inside dist/
const attrRegex = /(?:src|href)=["']([^"']+)["']/gi;
let match;
let checkedAssets = 0;

while ((match = attrRegex.exec(html)) !== null) {
  const ref = match[1];
  if (
    ref.startsWith('http://') ||
    ref.startsWith('https://') ||
    ref.startsWith('data:') ||
    ref.startsWith('#')
  ) {
    continue;
  }

  if (ref.startsWith('/')) {
    fail(`Absolute root path "${ref}" found in dist/index.html — breaks GitHub Pages subpaths. Use relative "./" base.`);
  }

  const resolved = path.resolve(distDir, ref);
  if (!fs.existsSync(resolved)) {
    fail(`Referenced asset "${ref}" does not exist at ${resolved}.`);
  }
  checkedAssets += 1;
}

if (checkedAssets === 0) {
  fail('No local built JS/CSS assets were found in dist/index.html.');
}

console.log(`[verify-dist] OK: Verified dist/index.html, CSP meta tag, .nojekyll, and ${checkedAssets} relative asset reference(s).`);
