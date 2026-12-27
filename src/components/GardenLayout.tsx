import { Link } from '@tanstack/react-router';
import { Moon, Sun } from 'lucide-react';
import { type ReactNode, useEffect, useState } from 'react';

interface GardenLayoutProps {
  narrow?: boolean;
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

export const GardenLayout = ({
  narrow = false,
  children,
}: GardenLayoutProps) => {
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
    <div
      className={`mx-auto px-5 pb-20 pt-10 sm:px-6 sm:pt-14 ${
        narrow ? 'max-w-[680px]' : 'max-w-[760px]'
      }`}
    >
      <header className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-4 font-sans sm:mb-12">
        <Link
          to="/"
          className="font-serif text-[1.08rem] font-semibold tracking-wide text-prussian hover:text-sakura transition-colors"
        >
          鹿目圆
          <small className="ml-2 font-mono text-xs font-normal text-faint">
            majmadoka.github.io
          </small>
        </Link>

        <nav
          aria-label="主导航"
          className="flex items-center gap-4 text-sm sm:gap-5"
        >
          <Link
            to="/"
            hash="stories"
            className="text-muted transition-colors hover:text-prussian"
          >
            小说室
          </Link>
          <Link
            to="/"
            hash="notes"
            className="text-muted transition-colors hover:text-prussian"
          >
            田野笔记
          </Link>
          <Link
            to="/"
            hash="works"
            className="text-muted transition-colors hover:text-prussian"
          >
            公开实验
          </Link>
          <a
            href="https://github.com/majmadoka"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors hover:text-prussian"
          >
            GitHub
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? '切换到和纸日间模式'
                : '切换到深海普鲁士蓝夜间模式'
            }
            title={theme === 'dark' ? '和纸日间' : '普鲁士蓝夜读'}
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-rule bg-surface text-muted transition-colors hover:border-prussian hover:text-prussian"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>
        </nav>
      </header>

      <main>{children}</main>

      <footer className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-5 font-mono text-xs text-faint">
        <span>Kaname Madoka · Vite 8 + React 19 + TanStack Router</span>
        <span className="flex items-center gap-3">
          <span>rev {__GIT_HASH__}</span>
          <a
            href="https://github.com/majmadoka/majmadoka.github.io"
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-rule text-faint transition-colors hover:border-sakura hover:text-sakura"
          >
            Source
          </a>
        </span>
      </footer>
    </div>
  );
};
