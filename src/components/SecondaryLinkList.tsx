import { ArrowUpRight, Calendar, ExternalLink, FileText, Globe, Mail } from 'lucide-react';
import type { SecondaryLink, SecondaryLinkIcon } from '../config/site';

interface SecondaryLinkListProps {
  links: readonly SecondaryLink[];
}

const ICONS: Record<SecondaryLinkIcon, typeof Globe> = {
  globe: Globe,
  mail: Mail,
  calendar: Calendar,
  file: FileText,
  external: ExternalLink,
};

export function SecondaryLinkList({ links }: SecondaryLinkListProps) {
  if (links.length === 0) return null;

  return (
    <section aria-label="Otros enlaces" className="mt-4 w-full space-y-2.5 sm:mt-6">
      {links.map((link) => {
        const Icon = ICONS[link.icon ?? 'external'];
        const isExternal = /^https?:\/\//i.test(link.href);

        return (
          <a
            key={link.id}
            href={link.href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            aria-label={
              isExternal
                ? `${link.name}${link.subtitle ? ` — ${link.subtitle}` : ''} (se abre en una nueva pestaña)`
                : `${link.name}${link.subtitle ? ` — ${link.subtitle}` : ''}`
            }
            className="group flex w-full items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white/85 px-4 py-3.5 text-left shadow-sm shadow-slate-900/[0.03] backdrop-blur-md transition-all duration-200 motion-reduce:transition-none hover:border-blue-300/80 hover:bg-white hover:shadow-md motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f8fb] dark:border-white/10 dark:bg-slate-900/75 dark:shadow-black/30 dark:hover:border-blue-400/35 dark:hover:bg-slate-900/90 dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-[#080c15]"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 text-blue-800 transition-colors duration-200 group-hover:border-blue-200 group-hover:bg-blue-50 dark:border-white/10 dark:bg-white/[0.04] dark:text-blue-300 dark:group-hover:border-blue-400/30 dark:group-hover:bg-blue-500/15">
              <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-slate-900 dark:text-white sm:text-base">
                {link.name}
              </span>
              {link.subtitle && (
                <span className="block truncate text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                  {link.subtitle}
                </span>
              )}
            </span>

            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 motion-reduce:transition-none group-hover:text-blue-700 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 dark:group-hover:text-blue-300"
              aria-hidden="true"
            />
          </a>
        );
      })}
    </section>
  );
}
