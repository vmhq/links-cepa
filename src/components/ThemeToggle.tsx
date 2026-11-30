import { Monitor, Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../hooks/useTheme';

interface ThemeToggleProps {
  mode: ThemeMode;
  onChange: (mode: ThemeMode) => void;
}

const MODE_META: Record<
  ThemeMode,
  {
    label: string;
    next: ThemeMode;
    nextLabel: string;
    Icon: typeof Sun;
  }
> = {
  light: {
    label: 'Día',
    next: 'dark',
    nextLabel: 'noche',
    Icon: Sun,
  },
  dark: {
    label: 'Noche',
    next: 'system',
    nextLabel: 'automático',
    Icon: Moon,
  },
  system: {
    label: 'Automático',
    next: 'light',
    nextLabel: 'día',
    Icon: Monitor,
  },
};

export function ThemeToggle({ mode, onChange }: ThemeToggleProps) {
  const { label, next, nextLabel, Icon } = MODE_META[mode];
  const description = `Tema: ${label}. Cambiar a modo ${nextLabel}`;

  return (
    <button
      type="button"
      aria-label={description}
      title={description}
      onClick={() => onChange(next)}
      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200/90 bg-white/85 text-slate-700 shadow-sm shadow-slate-900/5 backdrop-blur-md transition-all duration-200 motion-reduce:transition-none hover:border-slate-300 hover:bg-white hover:text-slate-950 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f8fb] dark:border-white/10 dark:bg-slate-900/80 dark:text-slate-200 dark:shadow-black/30 dark:hover:border-white/20 dark:hover:bg-slate-900 dark:hover:text-white dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-[#080c15]"
    >
      <Icon className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />
    </button>
  );
}
