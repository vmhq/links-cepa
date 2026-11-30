import { ArrowUpRight, Megaphone } from 'lucide-react';
import { isAnnouncementActive, type Announcement } from '../config/site';

interface AnnouncementBannerProps {
  announcement: Announcement | null;
}

export function AnnouncementBanner({ announcement }: AnnouncementBannerProps) {
  if (!isAnnouncementActive(announcement)) return null;

  const isHighlight = announcement.tone === 'highlight';
  const href = announcement.href?.trim();
  const isExternal = Boolean(href && /^https?:\/\//i.test(href));

  const containerTone = isHighlight
    ? 'border-amber-300/90 bg-amber-50/90 text-amber-950 shadow-amber-900/[0.05] dark:border-amber-400/30 dark:bg-amber-500/12 dark:text-amber-50'
    : 'border-blue-200/90 bg-blue-50/85 text-slate-900 shadow-blue-950/[0.04] dark:border-blue-400/25 dark:bg-blue-500/12 dark:text-slate-100';

  const iconTone = isHighlight
    ? 'bg-amber-500/15 text-amber-700 dark:bg-amber-400/20 dark:text-amber-300'
    : 'bg-blue-600/12 text-blue-700 dark:bg-blue-400/20 dark:text-blue-300';

  const textTone = isHighlight
    ? 'text-amber-900/80 dark:text-amber-100/80'
    : 'text-slate-600 dark:text-slate-300';

  const ctaTone = isHighlight
    ? 'text-amber-800 dark:text-amber-200'
    : 'text-blue-800 dark:text-blue-300';

  const content = (
    <>
      <span
        className={[
          'mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl',
          iconTone,
        ].join(' ')}
      >
        <Megaphone className="h-[18px] w-[18px]" aria-hidden="true" />
      </span>

      <span className="min-w-0 flex-1 text-left">
        <span className="block text-sm font-semibold leading-snug sm:text-[15px]">
          {announcement.title}
        </span>
        {announcement.text && (
          <span className={['mt-0.5 block text-xs leading-relaxed sm:text-sm', textTone].join(' ')}>
            {announcement.text}
          </span>
        )}
        {href && announcement.ctaLabel && (
          <span
            className={[
              'mt-1.5 inline-flex items-center gap-1 text-xs font-semibold',
              ctaTone,
            ].join(' ')}
          >
            {announcement.ctaLabel}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        )}
      </span>

      {href && !announcement.ctaLabel && (
        <ArrowUpRight
          className={[
            'mt-1 h-4 w-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5',
            ctaTone,
          ].join(' ')}
          aria-hidden="true"
        />
      )}
    </>
  );

  const baseClass = [
    'mt-6 flex w-full items-start gap-3 rounded-2xl border px-4 py-3.5 shadow-sm backdrop-blur-md',
    containerTone,
  ].join(' ');

  return (
    <section aria-label="Aviso importante" className="w-full">
      {href ? (
        <a
          href={href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          aria-label={
            isExternal
              ? `${announcement.title}${announcement.text ? ` — ${announcement.text}` : ''} (se abre en una nueva pestaña)`
              : `${announcement.title}${announcement.text ? ` — ${announcement.text}` : ''}`
          }
          className={[
            baseClass,
            'group transition-all duration-200 motion-reduce:transition-none motion-safe:hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f8fb] dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-[#080c15]',
          ].join(' ')}
        >
          {content}
        </a>
      ) : (
        <div className={baseClass}>{content}</div>
      )}
    </section>
  );
}
