import { SocialCard } from './components/SocialCard';
import { ThemeToggle } from './components/ThemeToggle';
import { SITE_CONFIG, SOCIAL_LINKS } from './config/site';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { mode, setMode } = useTheme();
  const currentYear = new Date().getFullYear();

  return (
    <div className="page-backdrop relative flex min-h-dvh flex-col">
      {/* Top navigation / theme switcher */}
      <header className="mx-auto flex w-full max-w-3xl items-center justify-center px-4 pt-5 sm:justify-end sm:px-6 sm:pt-7">
        <ThemeToggle mode={mode} onChange={setMode} />
      </header>

      {/* Main Linktree-style centered canvas */}
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-4 py-8 sm:px-6 sm:py-10">
        {/* Institutional badge & title */}
        <section className="flex flex-col items-center text-center">
          <div
            aria-hidden="true"
            className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-900 via-blue-950 to-slate-950 text-sm font-bold tracking-[0.14em] text-white shadow-lg shadow-blue-950/20 ring-1 ring-amber-300/35 dark:from-blue-600 dark:via-blue-800 dark:to-slate-900 dark:shadow-blue-950/50 sm:h-[4.5rem] sm:w-[4.5rem] sm:rounded-[1.25rem] sm:text-base"
          >
            {SITE_CONFIG.shortName}
          </div>

          <h1 className="text-balance text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            <span className="block">{SITE_CONFIG.titlePrimary}</span>
            <span className="mt-0.5 block bg-gradient-to-r from-blue-900 via-blue-700 to-blue-900 bg-clip-text text-transparent dark:from-blue-300 dark:via-sky-200 dark:to-blue-300">
              {SITE_CONFIG.titleSecondary}
            </span>
          </h1>

          <p className="mt-3 max-w-sm text-sm text-slate-600 dark:text-slate-400 sm:text-base">
            {SITE_CONFIG.subtitle}
          </p>
        </section>

        {/* Two responsive square link tiles */}
        <section
          aria-label="Enlaces oficiales"
          className="mt-8 grid w-full grid-cols-1 gap-3.5 min-[340px]:grid-cols-2 sm:mt-10 sm:gap-6"
        >
          {SOCIAL_LINKS.map((link) => (
            <SocialCard key={link.id} link={link} />
          ))}
        </section>
      </main>

      {/* Minimal footer */}
      <footer className="mx-auto w-full max-w-xl px-4 pb-6 pt-2 text-center text-xs text-slate-500 dark:text-slate-500">
        © {currentYear} {SITE_CONFIG.footerText}
      </footer>
    </div>
  );
}

export default App;
