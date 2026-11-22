'use client';

import type { ReactNode } from 'react';
import { cx } from './cx';
import styles from './styles.module.css';

export interface Column<T> {
  key: string;
  header: ReactNode;
  /** Custom cell renderer. When omitted the row value at `key` is rendered as text. */
  render?: (row: T, index: number) => ReactNode;
  width?: string;
  align?: 'left' | 'right' | 'center';
}

export interface TableProps<T> {
  columns: Array<Column<T>>;
  rows: T[];
  rowKey: (row: T, index: number) => string;
  caption?: string;
  loading?: boolean;
  emptyMessage?: string;
  /** Rendered inside the table wrapper, below the grid (e.g. a Pagination control). */
  footer?: ReactNode;
  onRowClick?: (row: T) => void;
  className?: string;
}

function alignClass(align: Column<unknown>['align']): string | undefined {
  if (align === 'right') return styles.alignRight;
  if (align === 'center') return styles.alignCenter;
  return undefined;
}

export function Table<T>({
  columns,
  rows,
  rowKey,
  caption,
  loading = false,
  emptyMessage = 'No records.',
  footer,
  onRowClick,
  className,
}: TableProps<T>) {
  const isEmpty = !loading && rows.length === 0;

  return (
    <div className={cx(styles.tableWrap, className)}>
      <table className={styles.table}>
        {caption ? <caption>{caption}</caption> : null}
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} scope="col" style={column.width ? { width: column.width } : undefined} className={alignClass(column.align)}>
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td className={styles.emptyCell} colSpan={columns.length}>
                Loading…
              </td>
            </tr>
          ) : null}

          {isEmpty ? (
            <tr>
              <td className={styles.emptyCell} colSpan={columns.length}>
                {emptyMessage}
              </td>
            </tr>
          ) : null}

          {!loading
            ? rows.map((row, index) => {
                const key = rowKey(row, index);
                return (
                  <tr
                    key={key}
                    className={onRowClick ? styles.rowClickable : undefined}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    tabIndex={onRowClick ? 0 : undefined}
                    role={onRowClick ? 'button' : undefined}
                    onKeyDown={
                      onRowClick
                        ? (event) => {
                            if (event.key === 'Enter' || event.key === ' ') {
                              event.preventDefault();
                              onRowClick(row);
                            }
                          }
                        : undefined
                    }
                  >
                    {columns.map((column) => (
                      <td key={column.key} className={alignClass(column.align)}>
                        {column.render
                          ? column.render(row, index)
                          : renderFallback((row as Record<string, unknown>)[column.key])}
                      </td>
                    ))}
                  </tr>
                );
              })
            : null}
        </tbody>
      </table>
      {footer ? <div className={styles.tableFooter}>{footer}</div> : null}
    </div>
  );
}

function renderFallback(value: unknown): ReactNode {
  if (value === null || value === undefined || value === '') return '—';
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') return String(value);
  return '—';
}
