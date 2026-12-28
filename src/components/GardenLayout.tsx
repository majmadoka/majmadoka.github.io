import { notes, stories } from 'virtual:garden-content';
import { Link, useRouter, useRouterState } from '@tanstack/react-router';
import { motion } from 'motion/react';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { EASE_EDITORIAL, PAGE_TRANSITION } from '@/lib/motion';

interface GardenLayoutProps {
  children: ReactNode;
  title?: string;
}

const resolveTitleFromPath = (pathname: string): string | undefined => {
  const storyMatch = pathname.match(/^\/stories\/([^/]+?)(?:\.html)?\/?$/);
  if (storyMatch) {
    const slug = decodeURIComponent(storyMatch[1]);
    return stories.find((item) => item.slug === slug)?.title;
  }
  const noteMatch = pathname.match(/^\/notes\/([^/]+?)(?:\.html)?\/?$/);
  if (noteMatch) {
    const slug = decodeURIComponent(noteMatch[1]);
    return notes.find((item) => item.slug === slug)?.title;
  }
  return undefined;
};

export const GardenLayout = ({ children, title }: GardenLayoutProps) => {
  const router = useRouter();
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const isHome = pathname === '/';
  const headerTitle = title ?? resolveTitleFromPath(pathname);
  const pillRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(
    () => typeof window !== 'undefined' && window.scrollY > 44,
  );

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

  useEffect(() => {
    let raf1 = 0;
    let raf2 = 0;
    const unsub = router.subscribe('onResolved', () => {
      const pill = pillRef.current;
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      if (pill) {
        pill.classList.add('garden-pill--instant');
      }
      setScrolled(window.scrollY > 44);
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          pill?.classList.remove('garden-pill--instant');
        });
      });
    });
    return () => {
      unsub();
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      pillRef.current?.classList.remove('garden-pill--instant');
    };
  }, [router]);

  const handleBrandClick = () => {
    if (isHome && window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="mx-auto max-w-[650px] px-5 pb-24 pt-7 sm:px-6 sm:pt-11">
      <header className="sticky top-3 z-40 mb-12">
        <div
          ref={pillRef}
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
            className="inline-flex justify-self-start items-center text-sm font-semibold tracking-tight text-ink transition-colors hover:text-accent"
          >
            Madoka
          </Link>

          <div className="min-w-0 text-center">
            {!isHome && headerTitle ? (
              <motion.span
                key={pathname}
                initial={false}
                animate={{
                  opacity: scrolled ? 1 : 0,
                  y: scrolled ? 0 : 4,
                }}
                transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                aria-hidden={!scrolled}
                className="pointer-events-none block truncate text-xs text-muted"
              >
                {headerTitle}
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
