import { motion } from 'motion/react';
import { useTheme } from '@/lib/theme';

const ICON_SPRING = {
  type: 'spring',
  stiffness: 420,
  damping: 30,
  mass: 0.75,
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

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? '切换到浅色模式' : '切换到深色模式'}
      title={isDark ? '切换到浅色模式' : '切换到深色模式'}
      whileTap={{ scale: 0.92 }}
      transition={ICON_SPRING}
      className="relative inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-transparent p-0 text-muted transition-colors hover:bg-subtle hover:text-ink"
    >
      <motion.span
        aria-hidden={!isDark}
        initial={false}
        animate={{
          opacity: isDark ? 1 : 0,
          scale: isDark ? 1 : 0.45,
          rotate: isDark ? 0 : -90,
        }}
        transition={ICON_SPRING}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <SunIcon />
      </motion.span>
      <motion.span
        aria-hidden={isDark}
        initial={false}
        animate={{
          opacity: isDark ? 0 : 1,
          scale: isDark ? 0.45 : 1,
          rotate: isDark ? 90 : 0,
        }}
        transition={ICON_SPRING}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <MoonIcon />
      </motion.span>
    </motion.button>
  );
};
