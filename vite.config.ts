import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Plain HTML pages: the React store page, the Web Components variant and the sign-in return page.
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        elements: resolve(import.meta.dirname, 'elements.html'),
        callback: resolve(import.meta.dirname, 'callback.html'),
      },
    },
  },
});
