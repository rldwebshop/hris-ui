'use client';

import { cx } from './cx';
import styles from './styles.module.css';

export interface SkeletonProps {
  width?: string;
  height?: string;
  /** Number of stacked lines to render. */
  lines?: number;
  className?: string;
}

export function Skeleton({ width = '100%', height = '14px', lines = 1, className }: SkeletonProps) {
  if (lines <= 1) {
    return <span className={cx(styles.skeleton, className)} style={{ width, height }} aria-hidden="true" />;
  }

  return (
    <span className={cx(className)} aria-hidden="true" style={{ display: 'block' }}>
      {Array.from({ length: lines }).map((_, index) => (
        <span
          key={index}
          className={styles.skeleton}
          style={{ width: index === lines - 1 ? '70%' : width, height, marginBottom: index === lines - 1 ? 0 : '8px' }}
        />
      ))}
    </span>
  );
}
