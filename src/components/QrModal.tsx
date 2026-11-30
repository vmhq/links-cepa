import { useEffect, useId, useRef, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface QrModalProps {
  open: boolean;
  onClose: () => void;
  onCopyUrl: () => Promise<boolean>;
}

export function QrModal({ open, onClose, onCopyUrl }: QrModalProps) {
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (!open) return;

    let cancelled = false;

    import('qrcode')
      .then((QRCode) =>
        QRCode.toDataURL(SITE_CONFIG.url, {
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
        if (!cancelled) setQrDataUrl(dataUrl);
      })
      .catch(() => {
        // Ignore generation failure
      });

    return () => {
      cancelled = true;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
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

  const handleCopy = async () => {
    const ok = await onCopyUrl();
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPng = async () => {
    if (!qrDataUrl || downloading) return;
    setDownloading(true);

    try {
      const width = 900;
      const height = 1120;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Clean print-friendly card background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);

      // Subtle top accent bar
      const gradient = ctx.createLinearGradient(0, 0, width, 0);
      gradient.addColorStop(0, '#1e3a8a');
      gradient.addColorStop(0.5, '#1d4ed8');
      gradient.addColorStop(1, '#1e3a8a');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, 16);

      // Load QR image
      const qrImg = await new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = qrDataUrl;
      });

      // Header text
      ctx.fillStyle = '#0f172a';
      ctx.textAlign = 'center';
      ctx.font = '700 44px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(SITE_CONFIG.fullTitle, width / 2, 118);

      ctx.fillStyle = '#475569';
      ctx.font = '500 26px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(SITE_CONFIG.subtitle, width / 2, 162);

      // QR frame
      const qrSize = 620;
      const qrX = (width - qrSize) / 2;
      const qrY = 220;

      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(qrX - 24, qrY - 24, qrSize + 48, qrSize + 48, 36);
      ctx.stroke();

      ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);

      // Footer instructions + URL
      ctx.fillStyle = '#1e3a8a';
      ctx.font = '700 32px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(SITE_CONFIG.displayUrl, width / 2, 956);

      ctx.fillStyle = '#64748b';
      ctx.font = '500 24px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText('Escanea el código con la cámara de tu celular', width / 2, 1004);

      const link = document.createElement('a');
      link.download = 'qr-cepa-salesianos-alameda.png';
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
      <div className="relative z-10 w-full max-w-sm rounded-3xl border border-slate-200/90 bg-white p-6 text-center shadow-2xl shadow-slate-950/25 dark:border-white/10 dark:bg-slate-900 dark:shadow-black/60">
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

        {/* High-contrast white QR container (always white so cameras scan reliably in dark mode) */}
        <div className="mx-auto mt-5 flex aspect-square w-56 items-center justify-center rounded-2xl border border-slate-200 bg-white p-3 shadow-inner shadow-slate-900/5">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt={`Código QR para abrir ${SITE_CONFIG.displayUrl}`}
              width={200}
              height={200}
              className="h-full w-full rounded-lg object-contain"
            />
          ) : (
            <div className="h-full w-full animate-pulse rounded-lg bg-slate-100 motion-reduce:animate-none" />
          )}
        </div>

        <p className="mt-3 text-sm font-semibold text-blue-900 dark:text-blue-300">
          {SITE_CONFIG.displayUrl}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2.5">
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
