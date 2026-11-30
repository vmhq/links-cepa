export type LinkId = 'instagram' | 'whatsapp';

export interface SocialLink {
  id: LinkId;
  name: string;
  subtitle: string;
  href: string;
  shortPath: string;
}

export type SecondaryLinkIcon = 'globe' | 'mail' | 'calendar' | 'file' | 'external';

export interface SecondaryLink {
  id: string;
  name: string;
  subtitle?: string;
  href: string;
  icon?: SecondaryLinkIcon;
}

export type AnnouncementTone = 'info' | 'highlight';

export interface Announcement {
  title: string;
  text?: string;
  href?: string;
  ctaLabel?: string;
  /** Fecha límite opcional: 'YYYY-MM-DD' (visible todo ese día) o ISO completo. */
  expiresAt?: string;
  tone?: AnnouncementTone;
}

export const WHATSAPP_PLACEHOLDER_URL =
  'https://whatsapp.com/channel/0029VaExampleChannelLink';

/**
 * URLs por defecto. Puedes editarlas directamente aquí o sobrescribirlas
 * con variables de entorno de Vite (VITE_SITE_URL, VITE_INSTAGRAM_URL,
 * VITE_WHATSAPP_CHANNEL_URL).
 */
export const DEFAULT_SITE_URL = 'https://linkscepa.vmhq.cl/';
export const DEFAULT_INSTAGRAM_URL = 'https://www.instagram.com/cepasalesianosalameda/';
export const DEFAULT_WHATSAPP_URL = WHATSAPP_PLACEHOLDER_URL;

export function isPlaceholderUrl(url: string): boolean {
  return url.includes('0029VaExampleChannelLink');
}

function normalizeSiteUrl(url: string): string {
  const trimmed = url.trim();
  return trimmed.endsWith('/') ? trimmed : `${trimmed}/`;
}

function extractInstagramHandle(url: string): string {
  try {
    const parsed = new URL(url);
    const segment = parsed.pathname.split('/').filter(Boolean)[0];
    if (segment && !['p', 'reel', 'stories', 'explore'].includes(segment)) {
      return `@${segment.replace(/^@/, '')}`;
    }
  } catch {
    // Fallback to default subtitle
  }
  return 'Perfil oficial';
}

const siteUrl = normalizeSiteUrl(import.meta.env.VITE_SITE_URL || DEFAULT_SITE_URL);
const instagramUrl = (import.meta.env.VITE_INSTAGRAM_URL || DEFAULT_INSTAGRAM_URL).trim();
const whatsappUrl = (import.meta.env.VITE_WHATSAPP_CHANNEL_URL || DEFAULT_WHATSAPP_URL).trim();

export const SITE_CONFIG = {
  shortName: 'CEPA',
  fullTitle: 'CEPA Salesianos Alameda',
  titlePrimary: 'Centro de Padres',
  titleSecondary: 'Salesianos Alameda',
  subtitle: 'Canales oficiales de la comunidad',
  description: 'Canales oficiales del Centro de Padres Salesianos Alameda.',
  footerText: 'Centro de Padres Salesianos Alameda',
  url: siteUrl,
  displayUrl: siteUrl.replace(/^https?:\/\//, '').replace(/\/$/, ''),
} as const;

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    subtitle: extractInstagramHandle(instagramUrl),
    href: instagramUrl,
    shortPath: '/ig',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    subtitle: 'Canal oficial',
    href: whatsappUrl,
    shortPath: '/wa',
  },
] as const;

/**
 * Aviso temporal opcional (ej. próxima reunión general, cuota CEPA o rifa).
 * Si defines `expiresAt`, el aviso se oculta automáticamente pasada esa fecha.
 * También puede configurarse vía variables de entorno VITE_ANNOUNCEMENT_*.
 *
 * Ejemplo:
 * const STATIC_ANNOUNCEMENT: Announcement | null = {
 *   title: 'Reunión general de apoderados',
 *   text: 'Jueves 10 de abril · 19:00 hrs en el gimnasio del colegio.',
 *   href: 'https://...',
 *   ctaLabel: 'Ver detalles',
 *   expiresAt: '2026-04-10',
 *   tone: 'highlight',
 * };
 */
const STATIC_ANNOUNCEMENT: Announcement | null = null;

function resolveAnnouncement(): Announcement | null {
  const envTitle = import.meta.env.VITE_ANNOUNCEMENT_TITLE?.trim();
  if (envTitle) {
    const rawTone = import.meta.env.VITE_ANNOUNCEMENT_TONE?.trim();
    const tone: AnnouncementTone = rawTone === 'highlight' ? 'highlight' : 'info';

    return {
      title: envTitle,
      text: import.meta.env.VITE_ANNOUNCEMENT_TEXT?.trim() || undefined,
      href: import.meta.env.VITE_ANNOUNCEMENT_URL?.trim() || undefined,
      ctaLabel: import.meta.env.VITE_ANNOUNCEMENT_LABEL?.trim() || undefined,
      expiresAt: import.meta.env.VITE_ANNOUNCEMENT_EXPIRES_AT?.trim() || undefined,
      tone,
    };
  }

  return STATIC_ANNOUNCEMENT;
}

export const ANNOUNCEMENT: Announcement | null = resolveAnnouncement();

export function isAnnouncementActive(
  announcement: Announcement | null,
  now: Date = new Date(),
): announcement is Announcement {
  if (!announcement || !announcement.title.trim()) return false;
  if (!announcement.expiresAt) return true;

  const raw = announcement.expiresAt.trim();
  const dateOnlyMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);

  const expiryTime = dateOnlyMatch
    ? new Date(
        Number(dateOnlyMatch[1]),
        Number(dateOnlyMatch[2]) - 1,
        Number(dateOnlyMatch[3]),
        23,
        59,
        59,
        999,
      ).getTime()
    : Date.parse(raw);

  if (Number.isNaN(expiryTime)) return true;
  return now.getTime() <= expiryTime;
}

/**
 * Enlaces secundarios opcionales (correo institucional, sitio del colegio,
 * estatutos, calendario o formularios). Cuando agregues uno o más elementos,
 * se renderizarán automáticamente debajo de las tarjetas principales.
 *
 * Ejemplo:
 * {
 *   id: 'email',
 *   name: 'Correo de contacto',
 *   subtitle: 'contacto@cepasalesianosalameda.cl',
 *   href: 'mailto:contacto@cepasalesianosalameda.cl',
 *   icon: 'mail',
 * },
 */
export const SECONDARY_LINKS: readonly SecondaryLink[] = [] as const;
