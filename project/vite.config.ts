import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/phonepe': {
        target: 'https://api-preprod.phonepe.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/phonepe/, ''),
        secure: false
      }
    }
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
