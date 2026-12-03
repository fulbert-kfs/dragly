import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  root: '.',
  build: {
    outDir: 'dist-demo',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'demo/index.html'),
        docs: resolve(__dirname, 'docs/index.html'),
        docsDemo: resolve(__dirname, 'docs/demo.html'),
      },
    },
  },
});
