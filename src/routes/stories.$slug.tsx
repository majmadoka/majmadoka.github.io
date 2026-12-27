import { notes, stories } from 'virtual:garden-content';
import { createFileRoute, Link, Navigate } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ArticleBody } from '@/components/ArticleBody';
import { GardenLayout } from '@/components/GardenLayout';

const StoryPage = () => {
  const { slug } = Route.useParams();
  const [fontScale, setFontScale] = useState<'base' | 'lg'>('base');

  const normalizedSlug = slug.replace(/\.html$/i, '');
  const storyIndex = stories.findIndex((item) => item.slug === normalizedSlug);
  const story = storyIndex >= 0 ? stories[storyIndex] : undefined;

  useEffect(() => {
    if (story) {
      document.title = `${story.title} — 鹿目圆的数字花园`;
    } else {
      document.title = '未找到篇目 — 鹿目圆的数字花园';
    }
  }, [story]);

  if (slug !== normalizedSlug) {
    return (
      <Navigate to="/stories/$slug" params={{ slug: normalizedSlug }} replace />
    );
  }

  if (!story) {
    return (
      <GardenLayout narrow>
        <section className="py-12">
          <p className="font-mono text-xs uppercase tracking-widest text-sakura">
            404 · Story
          </p>
          <h1 className="mt-2 font-serif text-2xl font-semibold text-prussian">
            没有找到这篇小说
          </h1>
          <div className="mt-6">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 font-sans text-sm text-prussian hover:text-sakura"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>回到小说室</span>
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
    <GardenLayout narrow>
      <article>
        <header className="mb-10 border-b border-rule pb-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-sakura">
              {story.eyebrow || 'Short Fiction'}
            </p>
            <fieldset
              className="m-0 inline-flex items-center rounded-md border border-rule bg-surface p-0.5 font-sans text-xs"
              aria-label="正文阅读字号"
            >
              <button
                type="button"
                onClick={() => setFontScale('base')}
                className={`cursor-pointer rounded px-2 py-0.5 transition-colors ${
                  fontScale === 'base'
                    ? 'bg-prussian-soft text-prussian font-medium'
                    : 'text-muted hover:text-prussian'
                }`}
              >
                标准
              </button>
              <button
                type="button"
                onClick={() => setFontScale('lg')}
                className={`cursor-pointer rounded px-2 py-0.5 transition-colors ${
                  fontScale === 'lg'
                    ? 'bg-prussian-soft text-prussian font-medium'
                    : 'text-muted hover:text-prussian'
                }`}
              >
                舒朗
              </button>
            </fieldset>
          </div>

          <h1 className="mt-3 font-serif text-[1.95rem] font-semibold leading-[1.35] text-prussian sm:text-[2.15rem]">
            {story.title}
          </h1>
          {story.subtitle ? (
            <p className="mt-1.5 font-serif text-base text-muted">
              {story.subtitle}
            </p>
          ) : null}

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-faint">
            <time dateTime={story.date}>{story.date}</time>
            <span>·</span>
            <span>{story.tag}</span>
            <span>·</span>
            <span>约 {story.charCount.toLocaleString('zh-CN')} 字</span>
            <span>·</span>
            <span>阅读约 {story.readingMinutes} 分钟</span>
          </div>
        </header>

        <ArticleBody blocks={story.blocks} kind="story" fontScale={fontScale} />

        <nav
          aria-label="文章导航"
          className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6 font-sans text-sm"
        >
          {prevStory ? (
            <Link
              to="/stories/$slug"
              params={{ slug: prevStory.slug }}
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-prussian"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>上一篇：{prevStory.title}</span>
            </Link>
          ) : (
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-prussian"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>回到花园目录</span>
            </Link>
          )}

          {nextStory ? (
            <Link
              to="/stories/$slug"
              params={{ slug: nextStory.slug }}
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-prussian"
            >
              <span>下一篇：{nextStory.title}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          ) : firstNote ? (
            <Link
              to="/notes/$slug"
              params={{ slug: firstNote.slug }}
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-prussian"
            >
              <span>去翻田野笔记：{firstNote.title}</span>
              <ArrowRight className="h-3.5 w-3.5" />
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
