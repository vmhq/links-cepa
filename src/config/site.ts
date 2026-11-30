export type LinkId = 'instagram' | 'whatsapp';

export interface SocialLink {
  id: LinkId;
  name: string;
  subtitle: string;
  href: string;
}

export type SecondaryLinkIcon = 'globe' | 'mail' | 'calendar' | 'file' | 'external';

export interface SecondaryLink {
  id: string;
  name: string;
  subtitle?: string;
  href: string;
  icon?: SecondaryLinkIcon;
}

export const WHATSAPP_PLACEHOLDER_URL =
  'https://whatsapp.com/channel/0029VaExampleChannelLink';

export function isPlaceholderUrl(url: string): boolean {
  return url.includes('0029VaExampleChannelLink');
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

const siteUrl = (import.meta.env.VITE_SITE_URL || 'https://linkscepa.vmhq.cl/').trim();
const instagramUrl = (
  import.meta.env.VITE_INSTAGRAM_URL ||
  'https://www.instagram.com/cepasalesianosalameda/'
).trim();
const whatsappUrl = (
  import.meta.env.VITE_WHATSAPP_CHANNEL_URL || WHATSAPP_PLACEHOLDER_URL
).trim();

export const SITE_CONFIG = {
  shortName: 'CEPA',
  fullTitle: 'CEPA Salesianos Alameda',
  titlePrimary: 'Centro de Padres',
  titleSecondary: 'Salesianos Alameda',
  subtitle: 'Canales oficiales de la comunidad',
  footerText: 'Centro de Padres Salesianos Alameda',
  url: siteUrl,
  displayUrl: siteUrl.replace(/^https?:\/\//, '').replace(/\/$/, ''),
} as const;

/**
 * Edita aquí las URLs oficiales de Instagram y del Canal de WhatsApp.
 * También puedes sobrescribirlas mediante variables de entorno de Vite
 * (VITE_INSTAGRAM_URL y VITE_WHATSAPP_CHANNEL_URL).
 */
export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    subtitle: extractInstagramHandle(instagramUrl),
    href: instagramUrl,
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    subtitle: 'Canal oficial',
    href: whatsappUrl,
  },
] as const;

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
