import React, { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, MonitorPlay, X } from 'lucide-react';
import { useI18n } from '../i18n/translations';
import { buildStreamUrl, streamLayouts, type StreamLayout } from '../stage/streamMode';

interface StreamModeDialogProps {
  open: boolean;
  onClose: () => void;
  onToast: (message: string) => void;
}

/**
 * One URL per layout, ready to paste into an OBS Browser Source.
 * Nothing here changes the studio; it only hands out the stream links.
 */
export const StreamModeDialog: React.FC<StreamModeDialogProps> = ({ open, onClose, onToast }) => {
  const { t } = useI18n();
  const [copied, setCopied] = useState<StreamLayout | null>(null);

  const links = useMemo(() => {
    if (!open || typeof window === 'undefined') return null;
    const base = `${window.location.origin}${window.location.pathname}`;
    return {
      vertical: buildStreamUrl(base, 'vertical'),
      horizontal: buildStreamUrl(base, 'horizontal'),
    };
  }, [open]);

  if (!open || !links) return null;

  const copy = async (layout: StreamLayout, url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(layout);
      onToast(t.streamCopied);
      window.setTimeout(() => setCopied((c) => (c === layout ? null : c)), 1600);
    } catch {
      onToast(t.copyFailed);
    }
  };

  const rows = streamLayouts().map((entry) => ({
    ...entry,
    label: entry.layout === 'vertical' ? t.streamVertical : t.streamHorizontal,
    url: links[entry.layout],
  }));

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      style={{ background: 'rgba(8, 12, 22, 0.55)' }}
      onClick={onClose}
    >
      <div
        className="w-[min(520px,calc(100vw-24px))] rounded-[24px] hig-material-elevated p-5 flex flex-col gap-3"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={t.streamTitle}
      >
        <div className="flex items-start gap-2">
          <div
            className="w-9 h-9 rounded-2xl flex items-center justify-center shrink-0"
            style={{
              background: 'var(--md-sys-color-primary-container)',
              color: 'var(--md-sys-color-on-primary-container)',
            }}
          >
            <MonitorPlay className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-[15px] font-semibold">{t.streamTitle}</h2>
            <p className="text-[11.5px] leading-relaxed text-[var(--md-sys-color-on-surface-variant)]">
              {t.streamBody}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.streamClose}
            className="md3-interactive w-8 h-8 rounded-full flex items-center justify-center cursor-pointer shrink-0"
            style={{
              background: 'var(--md-sys-color-surface-container)',
              color: 'var(--md-sys-color-on-surface-variant)',
            }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {rows.map((row) => (
          <div
            key={row.layout}
            className="rounded-[16px] p-2.5 flex flex-col gap-1.5"
            style={{ background: 'var(--md-sys-color-surface-container)' }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-baseline gap-1.5 min-w-0">
                <span className="text-[12px] font-semibold">{row.label}</span>
                <span
                  dir="ltr"
                  className="font-mono-num text-[11px] text-[var(--md-sys-color-on-surface-variant)]"
                >
                  {row.width}×{row.height}
                </span>
              </span>
              <div className="flex items-center gap-1 shrink-0">
                <a
                  href={row.url}
                  target="_blank"
                  rel="noreferrer"
                  title={t.streamOpen}
                  aria-label={t.streamOpen}
                  className="md3-interactive w-7 h-7 rounded-full flex items-center justify-center cursor-pointer"
                  style={{
                    background: 'var(--md-sys-color-surface-container-high)',
                    color: 'var(--md-sys-color-on-surface-variant)',
                  }}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => void copy(row.layout, row.url)}
                  className="md3-interactive h-7 px-2.5 rounded-full text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                  style={{
                    background: 'var(--md-sys-color-primary-container)',
                    color: 'var(--md-sys-color-on-primary-container)',
                  }}
                >
                  {copied === row.layout ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copied === row.layout ? t.streamCopied : t.streamCopy}</span>
                </button>
              </div>
            </div>
            <code
              dir="ltr"
              className="text-[10.5px] leading-snug break-all rounded-lg px-2 py-1.5"
              style={{
                background: 'var(--md-sys-color-surface-container-high)',
                color: 'var(--md-sys-color-on-surface-variant)',
                fontFamily: 'var(--font-mono, ui-monospace, monospace)',
              }}
            >
              {row.url}
            </code>
          </div>
        ))}

        <p className="text-[11px] leading-relaxed text-[var(--md-sys-color-on-surface-variant)]">
          {t.streamHint}
        </p>
      </div>
    </div>
  );
};
