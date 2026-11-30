import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { cloudflare } from '@cloudflare/vite-plugin';

const PLACEHOLDER_MARKER = '0029VaExampleChannelLink';
const FALLBACK_SITE_URL = 'https://linkscepa.vmhq.cl/';
const FALLBACK_INSTAGRAM_URL = 'https://www.instagram.com/cepasalesianosalameda/';
const FALLBACK_WHATSAPP_URL = `https://whatsapp.com/channel/${PLACEHOLDER_MARKER}`;

interface ResolvedLinks {
  siteUrl: string;
  instagramUrl: string;
  whatsappUrl: string;
  whatsappIsPlaceholder: boolean;
}

function normalizeSiteUrl(url: string): string {
  const trimmed = url.trim();
  return trimmed.endsWith('/') ? trimmed : `${trimmed}/`;
}

function extractConstValue(source: string, name: string, fallback: string): string {
  const pattern = new RegExp(
    `export\\s+const\\s+${name}\\s*=\\s*(?:'([^']+)'|"([^"]+)"|([A-Z0-9_]+))`,
  );
  const match = pattern.exec(source);
  if (!match) return fallback;
  if (match[1]) return match[1].trim();
  if (match[2]) return match[2].trim();
  if (match[3] === 'WHATSAPP_PLACEHOLDER_URL') return FALLBACK_WHATSAPP_URL;
  return fallback;
}

function resolveLinks(env: Record<string, string>): ResolvedLinks {
  const siteConfigPath = resolve(process.cwd(), 'src/config/site.ts');
  const source = readFileSync(siteConfigPath, 'utf-8');

  const defaultSiteUrl = extractConstValue(source, 'DEFAULT_SITE_URL', FALLBACK_SITE_URL);
  const defaultInstagramUrl = extractConstValue(
    source,
    'DEFAULT_INSTAGRAM_URL',
    FALLBACK_INSTAGRAM_URL,
  );
  const defaultWhatsAppUrl = extractConstValue(
    source,
    'DEFAULT_WHATSAPP_URL',
    FALLBACK_WHATSAPP_URL,
  );

  const siteUrl = normalizeSiteUrl(env.VITE_SITE_URL?.trim() || defaultSiteUrl);
  const instagramUrl = (env.VITE_INSTAGRAM_URL?.trim() || defaultInstagramUrl).trim();
  const whatsappUrl = (env.VITE_WHATSAPP_CHANNEL_URL?.trim() || defaultWhatsAppUrl).trim();

  return {
    siteUrl,
    instagramUrl,
    whatsappUrl,
    whatsappIsPlaceholder: whatsappUrl.includes(PLACEHOLDER_MARKER),
  };
}

function isHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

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

function validateOfficialLinks(links: ResolvedLinks, strictLinks = false): Plugin {
  return {
    name: 'validate-official-links',
    apply: 'build',
    buildStart() {
      const invalidUrls = [
        ['VITE_SITE_URL', links.siteUrl],
        ['VITE_INSTAGRAM_URL', links.instagramUrl],
        ['VITE_WHATSAPP_CHANNEL_URL', links.whatsappUrl],
      ].filter(([, url]) => !isHttpUrl(url));

      for (const [label, url] of invalidUrls) {
        const message = `[links-cepa] ${label} no es una URL http(s) válida: "${url}".`;
        if (strictLinks) {
          this.error(message);
        } else {
          this.warn(message);
        }
      }

      if (!links.whatsappIsPlaceholder) return;

      const message =
        '[links-cepa] El enlace de WhatsApp sigue usando la URL de ejemplo (0029VaExampleChannelLink). ' +
        'Define VITE_WHATSAPP_CHANNEL_URL o reemplaza DEFAULT_WHATSAPP_URL en src/config/site.ts antes de publicar en producción.';

      if (strictLinks) {
        this.error(message);
      } else {
        this.warn(message);
      }
    },
  };
}

function syncMetadataAndRedirects(links: ResolvedLinks): Plugin {
  return {
    name: 'sync-metadata-and-redirects',
    transformIndexHtml(html) {
      let updated = html;

      if (links.siteUrl !== FALLBACK_SITE_URL) {
        updated = updated.replaceAll(FALLBACK_SITE_URL, links.siteUrl);
      }

      const sameAs = [
        links.instagramUrl,
        ...(links.whatsappIsPlaceholder ? [] : [links.whatsappUrl]),
      ];

      updated = updated.replace(
        /"sameAs":\s*\[[^\]]*\]/,
        `"sameAs": ${JSON.stringify(sameAs)}`,
      );

      return updated;
    },
    generateBundle() {
      const waTarget = links.whatsappIsPlaceholder ? '/' : links.whatsappUrl;
      const redirects = [
        '# Shortlinks oficiales generados automáticamente en build',
        `/ig ${links.instagramUrl} 302`,
        `/instagram ${links.instagramUrl} 302`,
        `/wa ${waTarget} 302`,
        `/whatsapp ${waTarget} 302`,
        '',
      ].join('\n');

      this.emitFile({
        type: 'asset',
        fileName: '_redirects',
        source: redirects,
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const strictLinks = env.STRICT_LINKS === 'true' || process.env.STRICT_LINKS === 'true';
  const links = resolveLinks(env);

  return {
    plugins: [
      react(),
      tailwindcss(),
      cloudflare(),
      cloudflareWebAnalytics(env.VITE_CF_WEB_ANALYTICS_TOKEN),
      validateOfficialLinks(links, strictLinks),
      syncMetadataAndRedirects(links),
    ],
  };
});
