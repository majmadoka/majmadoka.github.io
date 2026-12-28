import { Link, useRouterState } from '@tanstack/react-router';
import { AnimatePresence, motion } from 'motion/react';
import { type ReactNode, useEffect, useState } from 'react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { EASE_EDITORIAL, PAGE_TRANSITION } from '@/lib/motion';

interface GardenLayoutProps {
  children: ReactNode;
  title?: string;
}

export const GardenLayout = ({ children, title }: GardenLayoutProps) => {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const syncScroll = () => {
      const y = window.scrollY;
      setScrolled((prev) => {
        if (prev) return y > 20;
        return y > 44;
      });
    };
    syncScroll();
    window.addEventListener('scroll', syncScroll, { passive: true });
    return () => window.removeEventListener('scroll', syncScroll);
  }, []);

  const handleBrandClick = () => {
    if (isHome && window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="mx-auto max-w-[650px] px-5 pb-24 pt-7 sm:px-6 sm:pt-11">
      <header className="sticky top-3 z-40 mb-12 flex h-11 items-center justify-center">
        <div
          style={
            scrolled
              ? {
                  backgroundColor: 'var(--c-bg-glass)',
                  boxShadow: 'var(--c-pill-shadow)',
                }
              : undefined
          }
          className={`flex h-11 w-full items-center justify-between gap-3 transition-[max-width,padding,background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? `${isHome ? 'max-w-[360px]' : 'max-w-[520px]'} rounded-full border border-line pl-4 pr-2 backdrop-blur-md`
              : 'max-w-[650px] rounded-full border border-transparent px-0'
          }`}
        >
          <Link
            to="/"
            onClick={handleBrandClick}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold tracking-tight text-ink transition-colors hover:text-accent"
          >
            {!isHome && scrolled ? (
              <span aria-hidden="true" className="text-faint">
                ←
              </span>
            ) : null}
            <span>Madoka</span>
          </Link>

          <AnimatePresence>
            {!isHome && scrolled && title ? (
              <motion.span
                key={title}
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                className="min-w-0 truncate text-xs text-faint"
              >
                {title}
              </motion.span>
            ) : null}
          </AnimatePresence>

          <ThemeToggle />
        </div>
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
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/majmadoka"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            GitHub
          </a>
          <a
            href="https://github.com/majmadoka/majmadoka.github.io"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            源码
          </a>
        </div>
      </footer>
    </div>
  );
};
