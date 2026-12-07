import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function resolveSiteUrl() {
  const explicit =
    process.env.VITE_SITE_URL ||
    process.env.URL ||
    process.env.CF_PAGES_URL ||
    process.env.RENDER_EXTERNAL_URL ||
    '';
  if (explicit) return explicit.replace(/\/+$/, '');
  const host =
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    process.env.RAILWAY_PUBLIC_DOMAIN ||
    '';
  if (host) {
    return (host.startsWith('http') ? host : `https://${host}`).replace(/\/+$/, '');
  }
  return '';
}

function seoMetaPlugin() {
  const siteUrl = resolveSiteUrl();
  return {
    name: 'seo-meta-url',
    transformIndexHtml(html) {
      if (!siteUrl) return html;
      const imageUrl = `${siteUrl}/m.jpg`;
      const secureTag = siteUrl.startsWith('https://')
        ? `\n  <meta property="og:image:secure_url" content="${imageUrl}" />`
        : '';
      return html
        .replace(/content="\/m\.jpg"/g, `content="${imageUrl}"`)
        .replace(/"\/m\.jpg"/g, `"${imageUrl}"`)
        .replace(/(<meta property="og:image"[^>]*\/>)/, `$1${secureTag}`)
        .replace(
          '</head>',
          `  <link rel="canonical" href="${siteUrl}/" />\n  <meta property="og:url" content="${siteUrl}/" />\n</head>`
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
