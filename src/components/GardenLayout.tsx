import { Link, useRouterState } from '@tanstack/react-router';
import { motion } from 'motion/react';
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
      <header className="sticky top-3 z-40 mb-12">
        <div
          data-scrolled={scrolled ? 'true' : 'false'}
          className={`garden-pill grid h-12 grid-cols-[5.25rem_minmax(0,1fr)_5.25rem] items-center gap-3 rounded-full ${
            scrolled
              ? '-mx-3.5 pl-5 pr-2 sm:-mx-6 sm:pl-6 sm:pr-2 md:-mx-12 md:pl-6 md:pr-2'
              : 'mx-0 px-0'
          }`}
        >
          <Link
            to="/"
            onClick={handleBrandClick}
            className="inline-flex justify-self-start items-center gap-1.5 text-sm font-semibold tracking-tight text-ink transition-colors hover:text-accent"
          >
            {!isHome ? (
              <span aria-hidden="true" className="text-faint">
                ←
              </span>
            ) : null}
            <span>Madoka</span>
          </Link>

          <div className="min-w-0 text-center">
            {!isHome && title ? (
              <motion.span
                initial={false}
                animate={{
                  opacity: scrolled ? 1 : 0,
                  y: scrolled ? 0 : 4,
                }}
                transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                aria-hidden={!scrolled}
                className="pointer-events-none block truncate text-xs text-muted"
              >
                {title}
              </motion.span>
            ) : null}
          </div>

          <ThemeToggle className="justify-self-end" />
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
