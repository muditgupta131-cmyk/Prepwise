import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration for PrepWise React application
export default defineConfig({
  plugins: [react()],
  // Vitest: jsdom is a fake browser so React components can render in tests
  test: { environment: 'jsdom', setupFiles: './src/setupTests.js' },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:5001',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
