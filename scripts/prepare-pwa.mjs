import { copyFile, readFile, writeFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const shell = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
for (const file of shell.slice(2)) await copyFile(file, 'dist/'+file.slice(2));
const assets = (await readdir('dist/assets')).sort().map(name=>'./assets/'+name);
const hash = createHash('sha256');
for (const path of assets) hash.update(await readFile('dist/'+path.slice(2)));
hash.update(await readFile('dist/index.html'));
let sw = await readFile('sw.js','utf8');
sw = sw.replace(/const CACHE = "[^"]+";/, 'const CACHE = "pocket-ledger-glass-preview-'+hash.digest('hex').slice(0,12)+'";')
       .replace(/const SHELL = \[[^\n]+\];/, 'const SHELL = '+JSON.stringify([...shell,...assets])+';');
await writeFile('dist/sw.js',sw);
console.log('PWA shell prepared with '+assets.length+' local build assets.');
