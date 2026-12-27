import {
  createRootRoute,
  type ErrorComponentProps,
  Link,
  Outlet,
} from '@tanstack/react-router';
import { GardenLayout } from '@/components/GardenLayout';

const RootNotFound = () => (
  <GardenLayout narrow>
    <section className="py-12">
      <p className="font-mono text-xs uppercase tracking-widest text-sakura">
        404 · Not Found
      </p>
      <h1 className="mt-2 font-serif text-2xl font-semibold text-prussian">
        这片纸页还没种在这里
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        也许链接多打了一个字符，或者这篇小札还在草稿盒里慢慢晾干
      </p>
      <div className="mt-7">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-md border border-rule bg-surface px-3.5 py-1.5 font-sans text-sm text-prussian transition-colors hover:border-prussian"
        >
          ← 回到数字花园首页
        </Link>
      </div>
    </section>
  </GardenLayout>
);

const RootError = ({ error }: ErrorComponentProps) => (
  <GardenLayout narrow>
    <section className="py-12">
      <p className="font-mono text-xs uppercase tracking-widest text-sakura">
        Render Error
      </p>
      <h1 className="mt-2 font-serif text-2xl font-semibold text-prussian">
        页面渲染出了点小插曲
      </h1>
      <p className="mt-3 font-mono text-xs text-muted">
        {error instanceof Error ? error.message : String(error)}
      </p>
      <div className="mt-7">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-md border border-rule bg-surface px-3.5 py-1.5 font-sans text-sm text-prussian transition-colors hover:border-prussian"
        >
          ← 回到首页
        </Link>
      </div>
    </section>
  </GardenLayout>
);

export const Route = createRootRoute({
  component: () => <Outlet />,
  notFoundComponent: RootNotFound,
  errorComponent: RootError,
});
