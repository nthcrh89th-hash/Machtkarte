// Baut das Räume-Projekt ohne Vite: esbuild bündelt TS/CSS, three.js kommt per Import-Map vom CDN.
// Aufruf: node werkzeuge/raeume-bauen.mjs <Quellordner des Räume-Projekts> raeume
// Braucht esbuild (npm i -g esbuild oder ESBUILD_PFAD=<ordner mit node_modules>).
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const require = createRequire(process.env.ESBUILD_PFAD || import.meta.url);
const esbuild = require('esbuild');
const [quelle, ziel] = process.argv.slice(2);
fs.rmSync(ziel, { recursive: true, force: true });
const urlPlugin = { name: 'url', setup(b) {
  b.onResolve({ filter: /\?url$/ }, (a) => ({ path: path.resolve(a.resolveDir, a.path.replace(/\?url$/, '')) }));
}};
await esbuild.build({
  entryPoints: { app: path.join(quelle, 'src/main.ts') },
  bundle: true, format: 'esm', minify: true, target: 'es2022',
  outdir: path.join(ziel, 'assets'), assetNames: '[name]-[hash]', entryNames: '[name]-[hash]',
  loader: { '.glb': 'file' }, publicPath: 'assets', external: ['three', 'three/*'],
  define: { 'import.meta.env.DEV': 'false' }, plugins: [urlPlugin], metafile: true,
}).then((r) => {
  const out = Object.keys(r.metafile.outputs).map((f) => path.relative(ziel, f));
  const js = out.find((f) => f.endsWith('.js')), css = out.find((f) => f.endsWith('.css'));
  let html = fs.readFileSync(path.join(quelle, 'index.html'), 'utf8');
  const map = `<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/"}}</script>`;
  html = html.replace('href="/favicon.png"', 'href="favicon.png"')
    .replace(/<script type="module" src="[^"]*"><\/script>/, '')
    .replace('href="./">K<span>', 'href="../" title="Zur Startseite">K<span>')
    .replace('<span class="edition">', '<a class="zur-startseite" href="../">← Startseite</a><span class="edition">')
    .replace('</head>', `    <style>.zur-startseite{font-size:10px;letter-spacing:2px;color:inherit;text-decoration:none;border:1px solid #aeb3a4;padding:8px 10px}.zur-startseite:hover{background:#d9d9c9}@media(max-width:650px){.edition{display:none}}</style>\n  </head>`)
    .replace('</head>', `    ${map}\n    <link rel="stylesheet" href="${css}" />\n    <script type="module" src="${js}"></script>\n  </head>`);
  fs.writeFileSync(path.join(ziel, 'index.html'), html);
  fs.copyFileSync(path.join(quelle, 'public/favicon.png'), path.join(ziel, 'favicon.png'));
  console.log(out.join('\n'));
});
