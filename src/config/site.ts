export type LinkId = 'instagram' | 'whatsapp';

export interface SocialLink {
  id: LinkId;
  name: string;
  subtitle: string;
  description: string;
  href: string;
}

export const SITE_CONFIG = {
  shortName: 'CEPA',
  titlePrimary: 'Centro de Padres',
  titleSecondary: 'Salesianos Alameda',
  subtitle: 'Canales oficiales de la comunidad',
  footerText: 'Centro de Padres Salesianos Alameda',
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
    subtitle: 'Perfil oficial',
    description: 'Fotos, actividades y novedades de la comunidad',
    href:
      import.meta.env.VITE_INSTAGRAM_URL ||
      'https://www.instagram.com/cepasalesianosalameda/',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    subtitle: 'Canal oficial',
    description: 'Avisos importantes y comunicados al instante',
    href:
      import.meta.env.VITE_WHATSAPP_CHANNEL_URL ||
      'https://whatsapp.com/channel/0029VaExampleChannelLink',
  },
] as const;
