import { notes } from 'virtual:garden-content';
import { createFileRoute, Link, Navigate } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect } from 'react';
import { ArticleBody } from '@/components/ArticleBody';
import { GardenLayout } from '@/components/GardenLayout';

const NotePage = () => {
  const { slug } = Route.useParams();

  const normalizedSlug = slug.replace(/\.html$/i, '');
  const noteIndex = notes.findIndex((item) => item.slug === normalizedSlug);
  const note = noteIndex >= 0 ? notes[noteIndex] : undefined;

  useEffect(() => {
    if (note) {
      document.title = `${note.title} — 鹿目圆的数字花园`;
    } else {
      document.title = '未找到笔记 — 鹿目圆的数字花园';
    }
  }, [note]);

  if (slug !== normalizedSlug) {
    return (
      <Navigate to="/notes/$slug" params={{ slug: normalizedSlug }} replace />
    );
  }

  if (!note) {
    return (
      <GardenLayout>
        <section className="py-12">
          <p className="font-mono text-xs uppercase tracking-widest text-sakura">
            404 · Note
          </p>
          <h1 className="mt-2 font-serif text-2xl font-semibold text-prussian">
            没有找到这篇田野笔记
          </h1>
          <div className="mt-6">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 font-sans text-sm text-prussian hover:text-sakura"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>回到数字花园</span>
            </Link>
          </div>
        </section>
      </GardenLayout>
    );
  }

  const prevNote = noteIndex > 0 ? notes[noteIndex - 1] : undefined;
  const nextNote =
    noteIndex < notes.length - 1 ? notes[noteIndex + 1] : undefined;

  return (
    <GardenLayout>
      <article>
        <header className="mb-10 border-b border-rule pb-8">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-sakura">
            {note.eyebrow || 'Field Note'}
          </p>
          <h1 className="mt-3 font-serif text-[1.85rem] font-semibold leading-[1.35] text-prussian sm:text-[2.05rem]">
            {note.title}
          </h1>
          {note.subtitle ? (
            <p className="mt-2 text-base leading-relaxed text-muted">
              {note.subtitle}
            </p>
          ) : null}

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-faint">
            <time dateTime={note.date}>{note.date}</time>
            <span>·</span>
            <span className="rounded bg-prussian-soft px-2 py-0.5 text-prussian">
              {note.tag}
            </span>
            <span>·</span>
            <span>约 {note.charCount.toLocaleString('zh-CN')} 字</span>
            <span>·</span>
            <span>阅读约 {note.readingMinutes} 分钟</span>
          </div>
        </header>

        <ArticleBody blocks={note.blocks} kind="note" />

        <nav
          aria-label="笔记导航"
          className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6 font-sans text-sm"
        >
          {prevNote ? (
            <Link
              to="/notes/$slug"
              params={{ slug: prevNote.slug }}
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-prussian"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>上一篇：{prevNote.title}</span>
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

          {nextNote ? (
            <Link
              to="/notes/$slug"
              params={{ slug: nextNote.slug }}
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-prussian"
            >
              <span>下一篇：{nextNote.title}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          ) : (
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-prussian"
            >
              <span>回到花园首页</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </nav>
      </article>
    </GardenLayout>
  );
};

export const Route = createFileRoute('/notes/$slug')({
  component: NotePage,
});
