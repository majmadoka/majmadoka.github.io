import { notes, stories } from 'virtual:garden-content';
import { createFileRoute, Link, Navigate } from '@tanstack/react-router';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { ArticleBody } from '@/components/ArticleBody';
import { GardenLayout } from '@/components/GardenLayout';
import { PANEL_TRANSITION } from '@/lib/motion';

const StoryPage = () => {
  const { slug } = Route.useParams();
  const [serif, setSerif] = useState(true);

  const normalizedSlug = slug.replace(/\.html$/i, '');
  const storyIndex = stories.findIndex((item) => item.slug === normalizedSlug);
  const story = storyIndex >= 0 ? stories[storyIndex] : undefined;

  useEffect(() => {
    document.title = story ? `${story.title} — Madoka` : '404 — Madoka';
  }, [story]);

  if (slug !== normalizedSlug) {
    return (
      <Navigate to="/stories/$slug" params={{ slug: normalizedSlug }} replace />
    );
  }

  if (!story) {
    return (
      <GardenLayout>
        <section className="py-12">
          <h1 className="text-lg font-semibold text-ink">404</h1>
          <p className="mt-2 text-sm text-muted">没有找到这篇小说。</p>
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
  }

  const prevStory = storyIndex > 0 ? stories[storyIndex - 1] : undefined;
  const nextStory =
    storyIndex < stories.length - 1 ? stories[storyIndex + 1] : undefined;
  const firstNote = notes[0];

  return (
    <GardenLayout title={story.title}>
      <article>
        <header className="mb-10">
          <h1 className="m-0 text-2xl font-semibold tracking-tight text-ink">
            {story.title}
          </h1>
          {story.subtitle ? (
            <p className="mt-1.5 text-sm text-muted">{story.subtitle}</p>
          ) : null}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-faint">
            <div className="flex items-center gap-2 font-mono tabular-nums">
              <time dateTime={story.date}>{story.date}</time>
              <span>·</span>
              <span>约 {story.charCount.toLocaleString('zh-CN')} 字</span>
            </div>

            <button
              type="button"
              onClick={() => setSerif((prev) => !prev)}
              className="cursor-pointer border-0 bg-transparent p-0 text-xs text-faint transition-colors hover:text-ink"
            >
              {serif ? '切换无衬线' : '切换宋体'}
            </button>
          </div>
        </header>

        <motion.div
          key={serif ? 'serif' : 'sans'}
          initial={{ opacity: 0.55 }}
          animate={{ opacity: 1 }}
          transition={PANEL_TRANSITION}
        >
          <ArticleBody blocks={story.blocks} kind="story" serif={serif} />
        </motion.div>

        <nav
          aria-label="文章导航"
          className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm text-muted"
        >
          {prevStory ? (
            <Link
              to="/stories/$slug"
              params={{ slug: prevStory.slug }}
              className="transition-colors hover:text-ink"
            >
              ← {prevStory.title}
            </Link>
          ) : (
            <Link to="/" className="transition-colors hover:text-ink">
              ← 返回首页
            </Link>
          )}

          {nextStory ? (
            <Link
              to="/stories/$slug"
              params={{ slug: nextStory.slug }}
              className="transition-colors hover:text-ink"
            >
              {nextStory.title} →
            </Link>
          ) : firstNote ? (
            <Link
              to="/notes/$slug"
              params={{ slug: firstNote.slug }}
              className="transition-colors hover:text-ink"
            >
              {firstNote.title} →
            </Link>
          ) : null}
        </nav>
      </article>
    </GardenLayout>
  );
};

export const Route = createFileRoute('/stories/$slug')({
  component: StoryPage,
});
