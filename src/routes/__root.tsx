import {
  createRootRoute,
  type ErrorComponentProps,
  Link,
  Outlet,
} from '@tanstack/react-router';
import { MotionConfig } from 'motion/react';
import { GardenLayout } from '@/components/GardenLayout';

const RootNotFound = () => (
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

const RootError = ({ error }: ErrorComponentProps) => (
  <GardenLayout>
    <section className="py-12">
      <h1 className="text-lg font-semibold text-ink">页面出了点问题</h1>
      <p className="mt-2 font-mono text-xs text-muted">
        {error instanceof Error ? error.message : String(error)}
      </p>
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

export const Route = createRootRoute({
  component: () => (
    <MotionConfig reducedMotion="user">
      <GardenLayout>
        <Outlet />
      </GardenLayout>
    </MotionConfig>
  ),
  notFoundComponent: RootNotFound,
  errorComponent: RootError,
});
