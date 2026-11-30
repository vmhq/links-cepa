import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { cloudflare } from '@cloudflare/vite-plugin';

const PLACEHOLDER_MARKER = '0029VaExampleChannelLink';

function cloudflareWebAnalytics(token?: string): Plugin {
  const cleanToken = token?.trim();

  return {
    name: 'cloudflare-web-analytics',
    transformIndexHtml(html) {
      if (!cleanToken) return html;
      return {
        html,
        tags: [
          {
            tag: 'script',
            attrs: {
              defer: true,
              src: 'https://static.cloudflareinsights.com/beacon.min.js',
              'data-cf-beacon': JSON.stringify({ token: cleanToken }),
            },
            injectTo: 'body',
          },
        ],
      };
    },
  };
}

function validateOfficialLinks(whatsappEnvUrl?: string, strictLinks = false): Plugin {
  return {
    name: 'validate-official-links',
    apply: 'build',
    buildStart() {
      const envUrl = whatsappEnvUrl?.trim();
      const siteConfigPath = resolve(process.cwd(), 'src/config/site.ts');
      const siteConfigSource = readFileSync(siteConfigPath, 'utf-8');
      const fallbackStillPlaceholder = siteConfigSource.includes(PLACEHOLDER_MARKER);
      const resolvedUsesPlaceholder = envUrl
        ? envUrl.includes(PLACEHOLDER_MARKER)
        : fallbackStillPlaceholder;

      if (!resolvedUsesPlaceholder) return;

      const message =
        '[links-cepa] El enlace de WhatsApp sigue usando la URL de ejemplo (0029VaExampleChannelLink). ' +
        'Define VITE_WHATSAPP_CHANNEL_URL o reemplázala en src/config/site.ts antes de publicar en producción.';

      if (strictLinks) {
        this.error(message);
      } else {
        this.warn(message);
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const strictLinks = env.STRICT_LINKS === 'true' || process.env.STRICT_LINKS === 'true';

  return {
    plugins: [
      react(),
      tailwindcss(),
      cloudflare(),
      cloudflareWebAnalytics(env.VITE_CF_WEB_ANALYTICS_TOKEN),
      validateOfficialLinks(env.VITE_WHATSAPP_CHANNEL_URL, strictLinks),
    ],
  };
});
