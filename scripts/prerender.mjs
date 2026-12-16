// Writes the server-rendered app into dist/index.html so crawlers that don't run JavaScript see the content.
import { readFile, rm, writeFile } from 'node:fs/promises';

const { render } = await import('../dist-ssr/entry-server.js');
const file = new URL('../dist/index.html', import.meta.url);
const html = await readFile(file, 'utf8');
if (!html.includes('<!--app-->')) throw new Error('dist/index.html has no <!--app--> placeholder');
await writeFile(file, html.replace('<!--app-->', render()));
await rm(new URL('../dist-ssr', import.meta.url), { recursive: true, force: true });
console.log('prerendered dist/index.html');
