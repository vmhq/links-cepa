import { useCallback, useState } from 'react';
import { Check, QrCode, Share2 } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { QrModal } from './QrModal';

const ICON_BUTTON_CLASS =
  'inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200/90 bg-white/85 text-slate-700 shadow-sm shadow-slate-900/5 backdrop-blur-md transition-all duration-200 motion-reduce:transition-none hover:border-slate-300 hover:bg-white hover:text-slate-950 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f8fb] dark:border-white/10 dark:bg-slate-900/80 dark:text-slate-200 dark:shadow-black/30 dark:hover:border-white/20 dark:hover:bg-slate-900 dark:hover:text-white dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-[#080c15]';

async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function ShareActions() {
  const [copied, setCopied] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  const handleCopyUrl = useCallback(async () => {
    const ok = await copyText(SITE_CONFIG.url);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
    return ok;
  }, []);

  const handleShare = useCallback(async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: SITE_CONFIG.fullTitle,
          text: SITE_CONFIG.subtitle,
          url: SITE_CONFIG.url,
        });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return;
        }
      }
    }

    await handleCopyUrl();
  }, [handleCopyUrl]);

  return (
    <>
      <div className="relative flex items-center gap-2">
        <span
          role="status"
          aria-live="polite"
          className={[
            'pointer-events-none select-none rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 shadow-sm transition-opacity duration-200 motion-reduce:transition-none dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300',
            copied ? 'opacity-100' : 'opacity-0',
          ].join(' ')}
        >
          Enlace copiado
        </span>

        <button
          type="button"
          onClick={() => setQrOpen(true)}
          aria-label="Mostrar código QR de esta página"
          title="Código QR"
          className={ICON_BUTTON_CLASS}
        >
          <QrCode className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={handleShare}
          aria-label={copied ? 'Enlace copiado al portapapeles' : 'Compartir o copiar enlace'}
          title={copied ? 'Enlace copiado' : 'Compartir enlace'}
          className={ICON_BUTTON_CLASS}
        >
          {copied ? (
            <Check
              className="h-[18px] w-[18px] text-emerald-600 dark:text-emerald-400"
              strokeWidth={2.25}
              aria-hidden="true"
            />
          ) : (
            <Share2 className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />
          )}
        </button>
      </div>

      <QrModal open={qrOpen} onClose={() => setQrOpen(false)} onCopyUrl={handleCopyUrl} />
    </>
  );
}
