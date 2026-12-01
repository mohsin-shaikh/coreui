import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['@coreui/config/vitest/setup'],
    css: false,
  },
});
