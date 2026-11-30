import { Monitor, Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../hooks/useTheme';

interface ThemeToggleProps {
  mode: ThemeMode;
  onChange: (mode: ThemeMode) => void;
}

const OPTIONS: readonly {
  value: ThemeMode;
  label: string;
  shortLabel: string;
  ariaLabel: string;
  Icon: typeof Sun;
}[] = [
  {
    value: 'light',
    label: 'Día',
    shortLabel: 'Día',
    ariaLabel: 'Activar modo día',
    Icon: Sun,
  },
  {
    value: 'system',
    label: 'Automático',
    shortLabel: 'Auto',
    ariaLabel: 'Usar tema automático según el sistema',
    Icon: Monitor,
  },
  {
    value: 'dark',
    label: 'Oscuro',
    shortLabel: 'Oscuro',
    ariaLabel: 'Activar modo oscuro',
    Icon: Moon,
  },
];

export function ThemeToggle({ mode, onChange }: ThemeToggleProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Selector de apariencia"
      className="inline-flex items-center gap-0.5 rounded-full border border-slate-200/90 bg-white/85 p-1 shadow-sm shadow-slate-900/5 backdrop-blur-md transition-colors dark:border-white/10 dark:bg-slate-900/80 dark:shadow-black/30"
    >
      {OPTIONS.map(({ value, label, shortLabel, ariaLabel, Icon }) => {
        const isActive = mode === value;

        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={ariaLabel}
            title={ariaLabel}
            onClick={() => onChange(value)}
            className={[
              'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-slate-950 sm:px-3.5 sm:text-sm',
              isActive
                ? 'bg-slate-900 text-white shadow-sm dark:bg-white dark:text-slate-950'
                : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white',
            ].join(' ')}
          >
            <Icon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" strokeWidth={2} />
            <span className="sm:hidden">{shortLabel}</span>
            <span className="hidden sm:inline">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
