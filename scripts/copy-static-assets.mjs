import { cp, copyFile, mkdir, access } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = process.cwd();
const dist = resolve(root, 'dist');
await mkdir(dist, { recursive: true });
const assets = resolve(root, 'assets');
await access(assets);
await cp(assets, resolve(dist, 'assets'), { recursive: true, force: true });
for (const file of ['manifest.webmanifest', 'sw.js']) {
  await copyFile(resolve(root, file), resolve(dist, file));
}
console.log('Copied assets/, manifest.webmanifest and sw.js into dist/.');
