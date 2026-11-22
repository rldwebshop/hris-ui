'use client';

import type { ReactNode } from 'react';
import { cx } from './cx';
import styles from './styles.module.css';

export interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return <section className={cx(styles.card, className)}>{children}</section>;
}

export interface CardHeaderProps {
  title: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export function CardHeader({ title, actions, className }: CardHeaderProps) {
  return (
    <header className={cx(styles.cardHeader, className)}>
      <h3 className={styles.cardTitle}>{title}</h3>
      {actions ? <div>{actions}</div> : null}
    </header>
  );
}

export function CardBody({ children, className }: CardProps) {
  return <div className={cx(styles.cardBody, className)}>{children}</div>;
}

export function CardFooter({ children, className }: CardProps) {
  return <footer className={cx(styles.cardFooter, className)}>{children}</footer>;
}
