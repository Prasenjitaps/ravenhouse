import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: '.',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        messages: resolve(import.meta.dirname, 'messages.html')
      }
    }
  },
  server: {
    port: 3000
  }
});
