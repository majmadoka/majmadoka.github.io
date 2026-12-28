import { notes } from 'virtual:garden-content';
import { createFileRoute, Link, Navigate } from '@tanstack/react-router';
import { useEffect } from 'react';
import { ArticleBody } from '@/components/ArticleBody';
import { GardenLayout } from '@/components/GardenLayout';

const NotePage = () => {
  const { slug } = Route.useParams();

  const normalizedSlug = slug.replace(/\.html$/i, '');
  const noteIndex = notes.findIndex((item) => item.slug === normalizedSlug);
  const note = noteIndex >= 0 ? notes[noteIndex] : undefined;

  useEffect(() => {
    document.title = note ? `${note.title} — Madoka` : '404 — Madoka';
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
          <h1 className="text-lg font-semibold text-ink">404</h1>
          <p className="mt-2 text-sm text-muted">没有找到这篇笔记。</p>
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

  const prevNote = noteIndex > 0 ? notes[noteIndex - 1] : undefined;
  const nextNote =
    noteIndex < notes.length - 1 ? notes[noteIndex + 1] : undefined;

  return (
    <GardenLayout title={note.title}>
      <article>
        <header className="mb-10">
          <h1 className="m-0 text-2xl font-semibold leading-snug tracking-tight text-ink">
            {note.title}
          </h1>
          {note.subtitle ? (
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {note.subtitle}
            </p>
          ) : null}

          <div className="mt-4 flex items-center gap-2 font-mono text-xs tabular-nums text-faint">
            <time dateTime={note.date}>{note.date}</time>
            <span>·</span>
            <span>约 {note.charCount.toLocaleString('zh-CN')} 字</span>
          </div>
        </header>

        <ArticleBody blocks={note.blocks} kind="note" />

        <nav
          aria-label="笔记导航"
          className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm text-muted"
        >
          {prevNote ? (
            <Link
              to="/notes/$slug"
              params={{ slug: prevNote.slug }}
              className="transition-colors hover:text-ink"
            >
              ← {prevNote.title}
            </Link>
          ) : (
            <Link to="/" className="transition-colors hover:text-ink">
              ← 返回首页
            </Link>
          )}

          {nextNote ? (
            <Link
              to="/notes/$slug"
              params={{ slug: nextNote.slug }}
              className="transition-colors hover:text-ink"
            >
              {nextNote.title} →
            </Link>
          ) : (
            <Link to="/" className="transition-colors hover:text-ink">
              返回首页 →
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
