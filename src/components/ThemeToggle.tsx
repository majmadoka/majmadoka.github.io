import { AnimatePresence, motion } from 'motion/react';
import { useTheme } from '@/lib/theme';

const ICON_TRANSITION = {
  type: 'spring',
  stiffness: 420,
  damping: 30,
  mass: 0.75,
  opacity: { duration: 0.16, ease: 'easeOut' },
} as const;

const TAP_SPRING = {
  type: 'spring',
  stiffness: 560,
  damping: 32,
} as const;

const SunIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="block"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="m4.93 4.93 1.41 1.41" />
    <path d="m17.66 17.66 1.41 1.41" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
    <path d="m6.34 17.66-1.41 1.41" />
    <path d="m19.07 4.93-1.41 1.41" />
  </svg>
);

const MoonIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="block"
    aria-hidden="true"
  >
    <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
  </svg>
);

interface ThemeToggleProps {
  className?: string;
}

export const ThemeToggle = ({ className }: ThemeToggleProps) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? '切换到浅色模式' : '切换到深色模式'}
      title={isDark ? '切换到浅色模式' : '切换到深色模式'}
      whileTap={{ scale: 0.9 }}
      transition={TAP_SPRING}
      style={{ transformOrigin: '50% 50%' }}
      className={`relative flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-transparent p-0 text-muted transition-colors hover:bg-subtle hover:text-ink ${className ?? ''}`}
    >
      <AnimatePresence initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.5, rotate: 90 }}
          transition={ICON_TRANSITION}
          style={{ transformOrigin: '50% 50%' }}
          className="pointer-events-none absolute top-0 left-0 flex h-full w-full items-center justify-center"
        >
          {isDark ? <SunIcon /> : <MoonIcon />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
};
