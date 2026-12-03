import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const siteUrl = (process.env.VITE_SITE_URL || '').replace(/\/+$/, '');

function seoMetaPlugin() {
  return {
    name: 'seo-meta-url',
    transformIndexHtml(html) {
      if (!siteUrl) return html;
      return html
        .replace(/content="\/meta\.webp"/g, `content="${siteUrl}/meta.webp"`)
        .replace(/"\/meta\.webp"/g, `"${siteUrl}/meta.webp"`)
        .replace(
          '</head>',
          `    <link rel="canonical" href="${siteUrl}/" />\n    <meta property="og:url" content="${siteUrl}/" />\n  </head>`
        );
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
