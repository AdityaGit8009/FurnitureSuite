import { build } from 'esbuild-wasm';
import { copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url));
await build({
  entryPoints: [path('main.jsx')],
  outdir: path('../dist-demo/assets'),
  bundle: true,
  minify: true,
  target: 'es2020',
  define: { 'process.env.NODE_ENV': '"production"' },
});
await copyFile(path('index.html'), path('../dist-demo/index.html'));
