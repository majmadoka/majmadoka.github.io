import { AnimatePresence, motion } from 'motion/react';
import { type KeyboardEvent, type ReactNode, useId, useState } from 'react';
import { PANEL_TRANSITION, TAB_SPRING } from '@/lib/motion';

export interface TabOption<T extends string = string> {
  readonly id: T;
  readonly label: string;
}

interface TabBarProps<T extends string> {
  readonly items: ReadonlyArray<TabOption<T>>;
  readonly value: T;
  readonly onChange: (id: T) => void;
  readonly ariaLabel?: string;
  readonly variant?: 'underline' | 'compact';
  readonly tone?: 'accent' | 'ink';
  readonly extra?: ReactNode;
  readonly className?: string;
}

export const TabBar = <T extends string>({
  items,
  value,
  onChange,
  ariaLabel,
  variant = 'underline',
  tone = 'ink',
  extra,
  className,
}: TabBarProps<T>) => {
  const uid = useId();
  const indicatorColor = tone === 'accent' ? 'bg-accent' : 'bg-ink';

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const idx = items.findIndex((item) => item.id === value);
    if (idx < 0 || items.length <= 1) return;

    let nextIdx: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIdx = (idx + 1) % items.length;
    } else if (event.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + items.length) % items.length;
    } else if (event.key === 'Home') {
      nextIdx = 0;
    } else if (event.key === 'End') {
      nextIdx = items.length - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      onChange(items[nextIdx].id);
    }
  };

  if (variant === 'compact') {
    return (
      <div
        role="tablist"
        aria-label={ariaLabel}
        onKeyDown={handleKeyDown}
        className={`flex flex-wrap items-center gap-x-3.5 gap-y-1.5 font-mono text-xs ${className ?? ''}`}
      >
        {items.map((item) => {
          const selected = item.id === value;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => onChange(item.id)}
              className={`relative cursor-pointer border-0 bg-transparent px-0 pb-1 transition-colors ${
                selected
                  ? 'font-semibold text-ink'
                  : 'text-faint hover:text-ink'
              }`}
            >
              {item.label}
              {selected ? (
                <motion.span
                  layoutId={`tab-underline-${uid}`}
                  transition={TAB_SPRING}
                  className={`absolute inset-x-0 bottom-0 h-[1.5px] ${indicatorColor}`}
                />
              ) : null}
            </button>
          );
        })}
      </div>
    );
  }

  const list = (
    <div
      role="tablist"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      className="flex flex-wrap gap-x-5 gap-y-2"
    >
      {items.map((item) => {
        const selected = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(item.id)}
            className={`relative -mb-px cursor-pointer border-0 bg-transparent px-0 pb-2 text-xs transition-colors ${
              selected ? 'font-medium text-ink' : 'text-faint hover:text-ink'
            }`}
          >
            {item.label}
            {selected ? (
              <motion.span
                layoutId={`tab-underline-${uid}`}
                transition={TAB_SPRING}
                className={`absolute inset-x-0 bottom-0 h-[2px] ${indicatorColor}`}
              />
            ) : null}
          </button>
        );
      })}
    </div>
  );

  if (!extra) {
    return (
      <div className={`mb-4 border-b border-line ${className ?? ''}`}>
        {list}
      </div>
    );
  }

  return (
    <div
      className={`mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-line ${className ?? ''}`}
    >
      {list}
      <div className="pb-1.5">{extra}</div>
    </div>
  );
};

interface TabPanelProps {
  readonly panelKey: string;
  readonly children: ReactNode;
  readonly className?: string;
}

export const TabPanel = ({ panelKey, children, className }: TabPanelProps) => (
  <AnimatePresence mode="wait" initial={false}>
    <motion.div
      key={panelKey}
      role="tabpanel"
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -3 }}
      transition={PANEL_TRANSITION}
      className={className}
    >
      {children}
    </motion.div>
  </AnimatePresence>
);

export interface ContentTabItem {
  readonly label: string;
  readonly html: string;
}

interface ContentTabsProps {
  readonly items: ReadonlyArray<ContentTabItem>;
  readonly ariaLabel?: string;
}

export const ContentTabs = ({ items, ariaLabel }: ContentTabsProps) => {
  const [activeIdx, setActiveIdx] = useState(0);

  if (items.length === 0) return null;

  const safeIdx = Math.min(activeIdx, items.length - 1);
  const current = items[safeIdx];
  const options: TabOption[] = items.map((item, idx) => ({
    id: String(idx),
    label: item.label,
  }));

  return (
    <figure className="my-9 border-y border-line py-5 not-prose">
      <TabBar
        items={options}
        value={String(safeIdx)}
        onChange={(id) => setActiveIdx(Number(id))}
        ariaLabel={ariaLabel ?? '内容切换'}
        tone="accent"
      />
      <TabPanel panelKey={`${safeIdx}-${current.label}`}>
        <div
          className="tab-panel-prose"
          dangerouslySetInnerHTML={{ __html: current.html }}
        />
      </TabPanel>
    </figure>
  );
};
