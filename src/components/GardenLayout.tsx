import { Link, useRouterState } from '@tanstack/react-router';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { PAGE_TRANSITION } from '@/lib/motion';

interface GardenLayoutProps {
  children: ReactNode;
}

export const GardenLayout = ({ children }: GardenLayoutProps) => {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  return (
    <div className="mx-auto max-w-[650px] px-5 pb-24 pt-10 sm:px-6 sm:pt-14">
      <header className="mb-14 flex items-baseline justify-between gap-4 text-sm">
        <Link
          to="/"
          className="font-semibold tracking-tight text-ink transition-colors hover:text-accent"
        >
          Madoka
        </Link>

        <a
          href="https://github.com/majmadoka"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted transition-colors hover:text-ink"
        >
          GitHub
        </a>
      </header>

      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={PAGE_TRANSITION}
      >
        {children}
      </motion.main>

      <footer className="mt-20 flex items-center justify-between gap-4 border-t border-line pt-6 text-xs text-faint">
        <span>Madoka · 2026</span>
        <a
          href="https://github.com/majmadoka/majmadoka.github.io"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-ink"
        >
          源码
        </a>
      </footer>
    </div>
  );
};
