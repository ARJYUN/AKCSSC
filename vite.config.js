import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const DEFAULT_SITE_URL = 'https://www.akcssc.org';

function seoMetaPlugin() {
  const overrideUrl = (process.env.VITE_SITE_URL || '').replace(/\/+$/, '');
  return {
    name: 'seo-meta-url',
    transformIndexHtml(html) {
      if (!overrideUrl || overrideUrl === DEFAULT_SITE_URL) return html;
      return html.replace(/https:\/\/www\.akcssc\.org/g, overrideUrl);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), seoMetaPlugin()],
  server: {
    watch: {
      usePolling: true,
      interval: 1000,
    },
  },
});
