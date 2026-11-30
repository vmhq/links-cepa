import type { ComponentType } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { isPlaceholderUrl, SITE_CONFIG, type LinkId, type SocialLink } from '../config/site';
import { InstagramLogo, WhatsAppLogo } from './BrandLogos';

interface SocialCardProps {
  link: SocialLink;
}

interface BrandConfig {
  Logo: ComponentType<{ className?: string }>;
  hoverBorder: string;
  glow: string;
  badgeHover: string;
}

const BRAND_REGISTRY: Record<LinkId, BrandConfig> = {
  instagram: {
    Logo: InstagramLogo,
    hoverBorder:
      'hover:border-pink-400/60 dark:hover:border-pink-400/40 focus-visible:ring-pink-500',
    glow: 'from-amber-400/18 via-pink-500/16 to-violet-600/18 dark:from-amber-400/16 dark:via-pink-500/18 dark:to-violet-500/20',
    badgeHover:
      'group-hover:border-pink-300/80 group-hover:bg-pink-50 group-hover:text-pink-600 dark:group-hover:border-pink-400/30 dark:group-hover:bg-pink-500/15 dark:group-hover:text-pink-300',
  },
  whatsapp: {
    Logo: WhatsAppLogo,
    hoverBorder:
      'hover:border-emerald-400/65 dark:hover:border-emerald-400/40 focus-visible:ring-emerald-500',
    glow: 'from-emerald-400/18 via-green-500/14 to-teal-500/16 dark:from-emerald-400/16 dark:via-green-500/18 dark:to-teal-500/18',
    badgeHover:
      'group-hover:border-emerald-300/80 group-hover:bg-emerald-50 group-hover:text-emerald-700 dark:group-hover:border-emerald-400/30 dark:group-hover:bg-emerald-500/15 dark:group-hover:text-emerald-300',
  },
};

export function SocialCard({ link }: SocialCardProps) {
  const { Logo, hoverBorder, glow, badgeHover } = BRAND_REGISTRY[link.id];
  const isComingSoon = isPlaceholderUrl(link.href);

  if (isComingSoon) {
    return (
      <div
        role="group"
        aria-disabled="true"
        aria-label={`${link.name} — Próximamente disponible`}
        className="relative flex aspect-square select-none flex-col items-center justify-between overflow-hidden rounded-3xl border border-dashed border-slate-300/90 bg-white/65 p-4 text-center opacity-80 backdrop-blur-md dark:border-white/15 dark:bg-slate-900/50 sm:rounded-[2rem] sm:p-7"
      >
        <div className="relative z-10 flex w-full justify-end">
          <span className="inline-flex items-center rounded-full border border-slate-200/90 bg-slate-100/90 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300">
            Próximamente
          </span>
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center">
          <Logo className="h-14 w-14 rounded-2xl opacity-60 grayscale-[35%] sm:h-20 sm:w-20" />
        </div>

        <div className="relative z-10 flex w-full min-w-0 flex-col items-center gap-0.5 sm:gap-1">
          <h2 className="text-base font-semibold tracking-tight text-slate-700 dark:text-slate-200 sm:text-xl">
            {link.name}
          </h2>
          <p className="max-w-full truncate text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
            En preparación
          </p>
        </div>
      </div>
    );
  }

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${link.name} — ${link.subtitle} (se abre en una nueva pestaña)`}
      className={[
        'group relative flex aspect-square flex-col items-center justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white/90 p-4 text-center shadow-lg shadow-slate-900/[0.04] backdrop-blur-md transition-all duration-300 ease-out motion-safe:hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/[0.08] motion-safe:active:scale-[0.98] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f8fb] dark:border-white/10 dark:bg-slate-900/75 dark:shadow-black/35 dark:hover:bg-slate-900/90 dark:hover:shadow-black/55 dark:focus-visible:ring-offset-[#080c15] sm:rounded-[2rem] sm:p-7',
        hoverBorder,
      ].join(' ')}
    >
      {/* Subtle hover ambient wash */}
      <div
        aria-hidden="true"
        className={[
          'pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 motion-reduce:transition-none group-hover:opacity-100 print:hidden',
          glow,
        ].join(' ')}
      />

      {/* Top row: subtle external link badge */}
      <div className="relative z-10 flex w-full justify-end print:hidden">
        <span
          className={[
            'inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200/80 bg-slate-50/90 text-slate-400 transition-all duration-200 motion-reduce:transition-none dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400 sm:h-9 sm:w-9',
            badgeHover,
          ].join(' ')}
        >
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 motion-reduce:transition-none motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
        </span>
      </div>

      {/* Center: brand logo */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        <Logo className="h-14 w-14 rounded-2xl shadow-md shadow-slate-900/10 transition-transform duration-300 ease-out motion-reduce:transition-none motion-safe:group-hover:scale-105 dark:shadow-black/40 sm:h-20 sm:w-20" />
      </div>

      {/* Bottom: label + subtitle */}
      <div className="relative z-10 flex w-full min-w-0 flex-col items-center gap-0.5 sm:gap-1">
        <h2 className="text-base font-semibold tracking-tight text-slate-900 dark:text-white sm:text-xl">
          {link.name}
        </h2>
        <p className="max-w-full truncate text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
          {link.subtitle}
        </p>
        <p className="hidden max-w-full truncate text-[11px] font-medium text-blue-900 print:block">
          {SITE_CONFIG.displayUrl}
          {link.shortPath}
        </p>
      </div>
    </a>
  );
}
