import { AnnouncementBanner } from './components/AnnouncementBanner';
import { SecondaryLinkList } from './components/SecondaryLinkList';
import { ShareActions } from './components/ShareActions';
import { SocialCard } from './components/SocialCard';
import { ThemeToggle } from './components/ThemeToggle';
import { ANNOUNCEMENT, SECONDARY_LINKS, SITE_CONFIG, SOCIAL_LINKS } from './config/site';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { mode, setMode } = useTheme();
  const currentYear = new Date().getFullYear();

  return (
    <div className="page-backdrop relative flex min-h-dvh flex-col">
      {/* Top navigation / share, QR & theme switcher */}
      <header className="mx-auto flex w-full max-w-3xl items-center justify-end gap-2 px-4 pt-5 sm:px-6 sm:pt-7 print:hidden">
        <ShareActions />
        <ThemeToggle mode={mode} onChange={setMode} />
      </header>

      {/* Main Linktree-style centered canvas */}
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-4 py-8 sm:px-6 sm:py-10">
        {/* Institutional crest & title */}
        <section className="flex flex-col items-center text-center">
          <div className="relative mb-5">
            {/* Soft institutional ambient glow behind the crest */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-full bg-blue-600/15 blur-xl dark:bg-blue-400/25 print:hidden"
            />
            <div className="relative rounded-[1.75rem] bg-white/75 p-1.5 shadow-lg shadow-blue-950/10 ring-1 ring-slate-200/90 backdrop-blur-md dark:bg-white/10 dark:shadow-blue-950/60 dark:ring-white/15 print:bg-white print:shadow-none">
              <div className="flex h-24 w-24 items-center justify-center rounded-[1.35rem] bg-gradient-to-b from-white to-slate-50 p-2.5 shadow-inner shadow-slate-900/5 dark:from-slate-100 dark:to-slate-200/95 sm:h-28 sm:w-28 sm:p-3 print:bg-white print:shadow-none">
                <picture className="flex h-full w-full items-center justify-center">
                  <source srcSet="/insignia.webp" type="image/webp" />
                  <img
                    src="/insignia.png"
                    alt="Insignia Salesianos Alameda"
                    width={317}
                    height={400}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-auto object-contain drop-shadow-[0_2px_4px_rgba(15,23,42,0.14)] print:drop-shadow-none"
                  />
                </picture>
              </div>
            </div>
          </div>

          <h1 className="text-balance text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl print:text-slate-900">
            <span className="block">{SITE_CONFIG.titlePrimary}</span>
            <span className="mt-0.5 block bg-gradient-to-r from-blue-900 via-blue-700 to-blue-900 bg-clip-text text-transparent dark:from-blue-300 dark:via-sky-200 dark:to-blue-300 print:bg-none print:text-blue-950">
              {SITE_CONFIG.titleSecondary}
            </span>
          </h1>

          <p className="mt-3 max-w-sm text-sm text-slate-600 dark:text-slate-400 sm:text-base print:text-slate-700">
            {SITE_CONFIG.subtitle}
          </p>

          <p className="mt-1 hidden text-sm font-semibold text-blue-900 print:block">
            {SITE_CONFIG.displayUrl}
          </p>
        </section>

        {/* Optional temporary announcement with auto-expiration */}
        <AnnouncementBanner announcement={ANNOUNCEMENT} />

        {/* Two responsive square link tiles */}
        <section
          aria-label="Enlaces oficiales"
          className="mt-8 grid w-full grid-cols-1 gap-3.5 min-[340px]:grid-cols-2 sm:mt-10 sm:gap-6"
        >
          {SOCIAL_LINKS.map((link) => (
            <SocialCard key={link.id} link={link} />
          ))}
        </section>

        {/* Optional secondary institutional links */}
        <SecondaryLinkList links={SECONDARY_LINKS} />
      </main>

      {/* Minimal footer */}
      <footer className="mx-auto w-full max-w-xl px-4 pb-6 pt-2 text-center text-xs text-slate-500 dark:text-slate-400 print:text-slate-600">
        © {currentYear} {SITE_CONFIG.footerText}
      </footer>
    </div>
  );
}

export default App;
