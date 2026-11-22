'use client';

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { cx } from './cx';
import styles from './styles.module.css';

export type ToastTone = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: string;
  tone: ToastTone;
  message: string;
}

export interface ToastContextValue {
  /** Push a toast; auto-dismisses after a short delay. */
  notify: (message: string, tone?: ToastTone) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

let counter = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const notify = useCallback(
    (message: string, tone: ToastTone = 'info') => {
      counter += 1;
      const id = `toast-${counter}`;
      setToasts((current) => [...current, { id, tone, message }]);
      setTimeout(() => dismiss(id), 6000);
    },
    [dismiss],
  );

  const value = useMemo<ToastContextValue>(() => ({ notify }), [notify]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className={styles.toastRegion} role="status" aria-live="polite">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={cx(
              styles.toast,
              toast.tone === 'success' ? styles.toastSuccess : undefined,
              toast.tone === 'error' ? styles.toastError : undefined,
              toast.tone === 'info' ? styles.toastInfo : undefined,
            )}
          >
            <div className={styles.toastBody}>{toast.message}</div>
            <button type="button" className={styles.toastClose} aria-label="Dismiss notification" onClick={() => dismiss(toast.id)}>
              ×
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

/** Access the toast bus. Returns a no-op notifier when used outside a provider. */
export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  return context ?? { notify: () => undefined };
}
