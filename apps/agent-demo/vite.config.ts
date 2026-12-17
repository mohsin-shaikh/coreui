import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5180,
    fs: { allow: ['.', '../..'] },
  },
  build: { outDir: 'out' },
  optimizeDeps: {
    exclude: ['@coreui/ui', '@coreui/utils', '@coreui/tokens'],
  },
});
