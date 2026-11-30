/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_INSTAGRAM_URL?: string;
  readonly VITE_WHATSAPP_CHANNEL_URL?: string;
  readonly VITE_SITE_URL?: string;
  readonly VITE_CF_WEB_ANALYTICS_TOKEN?: string;
  readonly VITE_ANNOUNCEMENT_TITLE?: string;
  readonly VITE_ANNOUNCEMENT_TEXT?: string;
  readonly VITE_ANNOUNCEMENT_URL?: string;
  readonly VITE_ANNOUNCEMENT_LABEL?: string;
  readonly VITE_ANNOUNCEMENT_EXPIRES_AT?: string;
  readonly VITE_ANNOUNCEMENT_TONE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface Window {
  __cepaTheme?: {
    storageKey: string;
    colors: Record<'light' | 'dark', string>;
    apply: (resolved: 'light' | 'dark') => void;
  };
}
