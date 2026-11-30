import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import { isPlaceholderUrl, SITE_CONFIG, SOCIAL_LINKS } from '../config/site';
import { copyText } from '../utils/clipboard';

interface QrModalProps {
  open: boolean;
  onClose: () => void;
}

interface QrTarget {
  id: string;
  label: string;
  subtitle: string;
  url: string;
  displayUrl: string;
  filename: string;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export function QrModal({ open, onClose }: QrModalProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const copyTimeoutRef = useRef<number | null>(null);

  const targets = useMemo<QrTarget[]>(() => {
    const list: QrTarget[] = [
      {
        id: 'site',
        label: 'Sitio',
        subtitle: SITE_CONFIG.subtitle,
        url: SITE_CONFIG.url,
        displayUrl: SITE_CONFIG.displayUrl,
        filename: 'qr-cepa-salesianos-alameda.png',
      },
    ];

    for (const link of SOCIAL_LINKS) {
      if (isPlaceholderUrl(link.href)) continue;
      list.push({
        id: link.id,
        label: link.name,
        subtitle:
          link.id === 'instagram'
            ? `Instagram oficial · ${link.subtitle}`
            : 'Canal oficial de WhatsApp',
        url: link.href,
        displayUrl: `${SITE_CONFIG.displayUrl}${link.shortPath}`,
        filename: `qr-cepa-${link.id}.png`,
      });
    }

    return list;
  }, []);

  const [selectedId, setSelectedId] = useState<string>('site');
  const [qrCache, setQrCache] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const activeTarget = targets.find((target) => target.id === selectedId) ?? targets[0];
  const qrDataUrl = qrCache[activeTarget.url] ?? null;

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!open) {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
        copyTimeoutRef.current = null;
      }
      setCopied(false);
      return;
    }

    if (qrCache[activeTarget.url]) return;

    let cancelled = false;

    import('qrcode')
      .then((QRCode) =>
        QRCode.toDataURL(activeTarget.url, {
          width: 560,
          margin: 2,
          errorCorrectionLevel: 'M',
          color: {
            dark: '#0f172a',
            light: '#ffffff',
          },
        }),
      )
      .then((dataUrl) => {
        if (!cancelled) {
          setQrCache((prev) => ({ ...prev, [activeTarget.url]: dataUrl }));
        }
      })
      .catch(() => {
        // Ignore generation failure
      });

    return () => {
      cancelled = true;
    };
  }, [open, activeTarget.url, qrCache]);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!active || active === first || !dialogRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !dialogRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSelectTarget = (id: string) => {
    setSelectedId(id);
    if (copyTimeoutRef.current !== null) {
      window.clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = null;
    }
    setCopied(false);
  };

  const handleCopy = async () => {
    const ok = await copyText(activeTarget.url);
    if (!ok) return;
    if (copyTimeoutRef.current !== null) {
      window.clearTimeout(copyTimeoutRef.current);
    }
    setCopied(true);
    copyTimeoutRef.current = window.setTimeout(() => {
      setCopied(false);
      copyTimeoutRef.current = null;
    }, 2000);
  };

  const handleDownloadPng = async () => {
    if (!qrDataUrl || downloading) return;
    setDownloading(true);

    try {
      const width = 900;
      const height = 1240;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Clean print-friendly card background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);

      // Subtle top institutional accent bar
      const gradient = ctx.createLinearGradient(0, 0, width, 0);
      gradient.addColorStop(0, '#1e3a8a');
      gradient.addColorStop(0.5, '#1d4ed8');
      gradient.addColorStop(1, '#1e3a8a');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, 18);

      // Load QR and institutional insignia in parallel
      const [qrImg, crestImg] = await Promise.all([
        loadImage(qrDataUrl),
        loadImage('/insignia.png').catch(() => null),
      ]);

      // Institutional crest badge
      let headerTopY = 126;
      if (crestImg) {
        const badgeSize = 148;
        const badgeX = (width - badgeSize) / 2;
        const badgeY = 64;

        ctx.save();
        ctx.fillStyle = '#f8fafc';
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(badgeX, badgeY, badgeSize, badgeSize, 32);
        ctx.fill();
        ctx.stroke();

        const maxLogoSize = 112;
        const ratio = crestImg.naturalWidth / crestImg.naturalHeight;
        const drawH = maxLogoSize;
        const drawW = drawH * ratio;
        ctx.drawImage(
          crestImg,
          (width - drawW) / 2,
          badgeY + (badgeSize - drawH) / 2,
          drawW,
          drawH,
        );
        ctx.restore();

        headerTopY = 274;
      }

      // Header text
      ctx.fillStyle = '#0f172a';
      ctx.textAlign = 'center';
      ctx.font = '700 44px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(SITE_CONFIG.fullTitle, width / 2, headerTopY);

      ctx.fillStyle = '#475569';
      ctx.font = '500 25px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(activeTarget.subtitle, width / 2, headerTopY + 44);

      // QR frame
      const qrSize = 600;
      const qrX = (width - qrSize) / 2;
      const qrY = headerTopY + 98;

      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(qrX - 24, qrY - 24, qrSize + 48, qrSize + 48, 36);
      ctx.stroke();

      ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);

      // Footer instructions + URL
      const footerUrlY = qrY + qrSize + 102;
      ctx.fillStyle = '#1e3a8a';
      ctx.font = '700 32px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(activeTarget.displayUrl, width / 2, footerUrlY);

      ctx.fillStyle = '#64748b';
      ctx.font = '500 24px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText('Escanea el código con la cámara de tu celular', width / 2, footerUrlY + 48);

      const link = document.createElement('a');
      link.download = activeTarget.filename;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
      />

      {/* Modal card */}
      <div
        ref={dialogRef}
        className="relative z-10 w-full max-w-sm rounded-3xl border border-slate-200/90 bg-white p-6 text-center shadow-2xl shadow-slate-950/25 dark:border-white/10 dark:bg-slate-900 dark:shadow-black/60"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Cerrar código QR"
          className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200/80 bg-slate-50 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <h2
          id={titleId}
          className="text-lg font-bold tracking-tight text-slate-900 dark:text-white"
        >
          Código QR oficial
        </h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Compártelo en reuniones, salas o grupos de curso
        </p>

        {/* Channel selector (Site / Instagram / WhatsApp) */}
        {targets.length > 1 && (
          <div
            role="tablist"
            aria-label="Seleccionar enlace para el código QR"
            className="mt-4 inline-flex w-full rounded-xl border border-slate-200/90 bg-slate-100/80 p-1 dark:border-white/10 dark:bg-white/[0.04]"
          >
            {targets.map((target) => {
              const isSelected = target.id === activeTarget.id;
              return (
                <button
                  key={target.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectTarget(target.id)}
                  className={[
                    'flex-1 cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400',
                    isSelected
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white',
                  ].join(' ')}
                >
                  {target.label}
                </button>
              );
            })}
          </div>
        )}

        {/* High-contrast white QR container (always white so cameras scan reliably in dark mode) */}
        <div className="mx-auto mt-4 flex aspect-square w-56 items-center justify-center rounded-2xl border border-slate-200 bg-white p-3 shadow-inner shadow-slate-900/5">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt={`Código QR para abrir ${activeTarget.displayUrl}`}
              width={200}
              height={200}
              className="h-full w-full rounded-lg object-contain"
            />
          ) : (
            <div className="h-full w-full animate-pulse rounded-lg bg-slate-100 motion-reduce:animate-none" />
          )}
        </div>

        <p className="mt-3 truncate text-sm font-semibold text-blue-900 dark:text-blue-300">
          {activeTarget.displayUrl}
        </p>

        <span role="status" aria-live="polite" aria-atomic="true" className="sr-only">
          {copied ? `Enlace de ${activeTarget.label} copiado al portapapeles` : ''}
        </span>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={!qrDataUrl || downloading}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-900 px-3.5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-blue-600 dark:hover:bg-blue-500 dark:focus-visible:ring-offset-slate-900 sm:text-sm"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Descargar PNG
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white dark:focus-visible:ring-offset-slate-900 sm:text-sm"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                Copiado
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Copiar enlace
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
