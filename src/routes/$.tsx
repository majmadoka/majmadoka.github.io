import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect } from 'react';
import { GardenLayout } from '@/components/GardenLayout';

const CatchAllNotFound = () => {
  useEffect(() => {
    document.title = '404 — Madoka';
  }, []);

  return (
    <GardenLayout>
      <section className="py-12">
        <h1 className="text-lg font-semibold text-ink">404</h1>
        <p className="mt-2 text-sm text-muted">这里没有东西。</p>
        <div className="mt-6">
          <Link
            to="/"
            className="text-sm text-muted underline underline-offset-4 hover:text-ink"
          >
            ← 返回首页
          </Link>
        </div>
      </section>
    </GardenLayout>
  );
};

export const Route = createFileRoute('/$')({
  component: CatchAllNotFound,
});
