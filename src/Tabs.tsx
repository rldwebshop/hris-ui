'use client';

import { useId, useState, type ReactNode } from 'react';
import { cx } from './cx';
import styles from './styles.module.css';

export interface TabItem {
  key: string;
  label: string;
  content: ReactNode;
}

export interface TabsProps {
  tabs: TabItem[];
  /** Initial active tab key. Defaults to the first tab. */
  defaultKey?: string;
}

export function Tabs({ tabs, defaultKey }: TabsProps) {
  const baseId = useId();
  const [activeKey, setActiveKey] = useState<string>(defaultKey ?? tabs[0]?.key ?? '');
  const active = tabs.find((tab) => tab.key === activeKey) ?? tabs[0];

  if (tabs.length === 0) return null;

  return (
    <div>
      <div className={styles.tabList} role="tablist">
        {tabs.map((tab) => {
          const selected = active?.key === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              id={`${baseId}-tab-${tab.key}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${tab.key}`}
              tabIndex={selected ? 0 : -1}
              className={cx(styles.tab, selected ? styles.tabActive : undefined)}
              onClick={() => setActiveKey(tab.key)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {active ? (
        <div
          role="tabpanel"
          id={`${baseId}-panel-${active.key}`}
          aria-labelledby={`${baseId}-tab-${active.key}`}
          className={styles.tabPanel}
          tabIndex={0}
        >
          {active.content}
        </div>
      ) : null}
    </div>
  );
}
