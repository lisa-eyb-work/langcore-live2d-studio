import React from 'react';
import { useI18n } from '../i18n/translations';

/**
 * EYB Tech credit.
 *
 * The mark is the real EYB Tech artwork (one ink: pure black or pure white),
 * used from `public/brand/`. The light lockup is the default; the white lockup
 * takes over on dark surfaces through the `data-theme` attribute. No colour
 * version, no gradients, no redraw.
 */
export const EybCredit: React.FC<{ className?: string; compact?: boolean }> = ({
  className = '',
  compact = false,
}) => {
  const { t } = useI18n();
  return (
    <a
      href="https://eybtech.com"
      target="_blank"
      rel="noreferrer"
      title="EYB Tech"
      aria-label="EYB Tech"
      className={`eyb-credit inline-flex items-center gap-1.5 opacity-70 hover:opacity-100 transition-opacity no-underline ${className}`}
      dir="ltr"
    >
      <img
        src="./brand/eybtech-logo-horizontal-black.svg"
        alt="EYB Tech"
        className="eyb-credit-logo-light"
        style={{ height: compact ? 14 : 18, width: 'auto' }}
      />
      <img
        src="./brand/eybtech-logo-horizontal-white.svg"
        alt=""
        aria-hidden="true"
        className="eyb-credit-logo-dark"
        style={{ height: compact ? 14 : 18, width: 'auto' }}
      />
      <span
        className="text-[10px] font-medium truncate"
        style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
      >
        {t.creditNames}
      </span>
    </a>
  );
};
