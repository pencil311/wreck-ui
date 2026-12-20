import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // Dev mirrors production: /api/* is proxied to the deployed WRECK app so
      // the browser stays on one origin and its session cookie keeps working.
      // vercel.json carries the same rewrite in production.
      proxy: {
        '/api': {
          target: 'https://wreck-alpha.vercel.app',
          changeOrigin: true,
          secure: true,
          cookieDomainRewrite: '',
        },
      },
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
