import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const built = path.join(root, 'dist/client');
const output = path.join(root, 'docs');
if (!fs.existsSync(path.join(built, 'index.html'))) throw new Error('Build the static site first.');
fs.mkdirSync(output, { recursive: true });
for (const file of ['index.html', 'index.rsc']) {
  fs.copyFileSync(path.join(built, file), path.join(output, file));
}
for (const folder of ['assets', 'downloads']) {
  fs.cpSync(path.join(built, folder), path.join(output, folder), { recursive: true });
}
fs.cpSync(path.join(built, 'data-quality-portfolio/_next'), path.join(output, '_next'), { recursive: true });
fs.writeFileSync(path.join(output, '.nojekyll'), '');
const html = fs.readFileSync(path.join(output, 'index.html'), 'utf8');
for (const match of html.matchAll(/(?:src|href)="(\/data-quality-portfolio\/[^"?#]+)"/g)) {
  const local = path.join(output, match[1].replace('/data-quality-portfolio/', ''));
  if (!fs.existsSync(local)) throw new Error(`Missing public asset: ${match[1]}`);
}
console.log('GitHub Pages export ready in docs/. All local HTML asset references exist.');
