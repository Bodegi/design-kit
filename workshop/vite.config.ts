import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import path from 'node:path';

// The kit's own version drives the workshop's header badge, so it can't drift
// from the published release the way a hardcoded string does.
const { version } = JSON.parse(
  readFileSync(path.resolve(import.meta.dirname, '../package.json'), 'utf8'),
);

export default defineConfig({
  root: import.meta.dirname,
  base: './',
  define: {
    __APP_VERSION__: JSON.stringify(version),
  },
  server: {
    port: 5173,
    open: false
  },
  build: {
    outDir: path.resolve(import.meta.dirname, '../dist/workshop'),
    emptyOutDir: true
  }
});
