import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const apiBaseUrl = new URL(env.VITE_API_URL || 'http://localhost:5000/api');
  const apiPath = apiBaseUrl.pathname.replace(/\/+$/, '');

  return {
    plugins: [react()],
    server: {
      host: '0.0.0.0',
      port: 5173,
      strictPort: true,
      allowedHosts: true,
      proxy: {
        '/api': {
          target: apiBaseUrl.origin,
          changeOrigin: true,
          rewrite: path => `${apiPath}${path.slice('/api'.length)}`
        }
      }
    },
    build: {
      outDir: 'dist',
      sourcemap: true,
      rollupOptions: {
        external: ['@rollup/rollup-linux-x64-gnu']
      }
    },
    optimizeDeps: {
      exclude: ['@rollup/rollup-linux-x64-gnu']
    }
  };
});

