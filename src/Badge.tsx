'use client';

import type { ReactNode } from 'react';
import { cx } from './cx';
import styles from './styles.module.css';

export type BadgeTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

export interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  /** Show the leading dot. Status is also conveyed by the label text, not color alone. */
  withDot?: boolean;
  className?: string;
}

function toneClass(tone: BadgeTone): string {
  switch (tone) {
    case 'success':
      return styles.badgeSuccess ?? '';
    case 'warning':
      return styles.badgeWarning ?? '';
    case 'danger':
      return styles.badgeDanger ?? '';
    case 'info':
      return styles.badgeInfo ?? '';
    default:
      return styles.badgeNeutral ?? '';
  }
}

export function Badge({ children, tone = 'neutral', withDot = false, className }: BadgeProps) {
  return (
    <span className={cx(styles.badge, toneClass(tone), className)}>
      {withDot ? <span className={styles.badgeDot} aria-hidden="true" /> : null}
      {children}
    </span>
  );
}

export interface StatusPillProps {
  /** Human-readable status text. Always required so status is never color-only. */
  label: string;
  tone?: BadgeTone;
  className?: string;
}

export function StatusPill({ label, tone = 'neutral', className }: StatusPillProps) {
  return (
    <Badge tone={tone} withDot className={className}>
      {label}
    </Badge>
  );
}
