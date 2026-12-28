import { Link } from '@tanstack/react-router';
import { type ReactNode, useEffect, useState } from 'react';

interface GardenLayoutProps {
  children: ReactNode;
}

const getInitialTheme = (): 'light' | 'dark' => {
  if (typeof document === 'undefined') {
    return 'light';
  }
  return document.documentElement.getAttribute('data-theme') === 'dark'
    ? 'dark'
    : 'light';
};

export const GardenLayout = ({ children }: GardenLayoutProps) => {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('garden-theme', theme);
    } catch {}
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="mx-auto max-w-[650px] px-5 pb-24 pt-10 sm:px-6 sm:pt-14">
      <header className="mb-14 flex items-baseline justify-between gap-4 text-sm">
        <Link
          to="/"
          className="font-semibold tracking-tight text-ink transition-colors hover:text-accent"
        >
          Madoka
        </Link>

        <nav aria-label="主导航" className="flex items-center gap-5 text-muted">
          <Link
            to="/"
            hash="writing"
            className="transition-colors hover:text-ink"
          >
            文字
          </Link>
          <Link
            to="/"
            hash="projects"
            className="transition-colors hover:text-ink"
          >
            项目
          </Link>
          <a
            href="https://github.com/majmadoka"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            GitHub
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            className="cursor-pointer border-0 bg-transparent p-0 text-sm text-faint transition-colors hover:text-ink"
          >
            {theme === 'dark' ? '浅色' : '深色'}
          </button>
        </nav>
      </header>

      <main>{children}</main>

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
