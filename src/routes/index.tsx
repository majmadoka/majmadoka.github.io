import { notes, stories } from 'virtual:garden-content';
import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight, BookOpen, FlaskConical, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { GardenLayout } from '@/components/GardenLayout';
import { OPEN_WORKS } from '@/data/works';

const ALL_TAG = '全部';

const HomePage = () => {
  const [activeTag, setActiveTag] = useState<string>(ALL_TAG);

  useEffect(() => {
    document.title = '鹿目圆的数字花园 — majmadoka.github.io';
  }, []);

  const noteTags = [ALL_TAG, ...Array.from(new Set(notes.map((n) => n.tag)))];
  const visibleNotes =
    activeTag === ALL_TAG
      ? notes
      : notes.filter((entry) => entry.tag === activeTag);

  return (
    <GardenLayout>
      <section className="mb-14 pb-10 border-b border-rule">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-sakura">
          Digital Garden · Kaname Madoka
        </p>
        <h1 className="mt-3 font-serif text-[1.95rem] font-semibold leading-[1.35] tracking-tight text-prussian sm:text-[2.2rem]">
          慢慢种下值得回看的纸页
        </h1>
        <p className="mt-4 max-w-[38rem] text-[1.02rem] leading-[1.9] text-ink/90">
          这里是鹿目圆的公网小书桌。安放自己亲手写下的原创短篇、追着好奇心一路挖到底的科学田野笔记，以及几个还在慢慢长大的开源实验。不追热点，也不急着更新，只在真正想透了一件事的时候落笔。
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-faint">
          <span>{stories.length} 篇原创短篇</span>
          <span>·</span>
          <span>{notes.length} 篇田野笔记</span>
          <span>·</span>
          <span>{OPEN_WORKS.length} 项公开实验</span>
        </div>
      </section>

      <section id="stories" className="mb-14 scroll-mt-10">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h2 className="flex items-center gap-2 font-serif text-lg font-semibold text-prussian">
            <BookOpen className="h-4 w-4 text-sakura" />
            <span>小说室</span>
          </h2>
          <span className="font-mono text-xs text-faint">Short Fiction</span>
        </div>

        <div className="divide-y divide-rule border-y border-rule">
          {stories.map((story) => (
            <Link
              key={story.slug}
              to="/stories/$slug"
              params={{ slug: story.slug }}
              className="group block py-6 transition-colors"
            >
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-faint">
                <time dateTime={story.date}>{story.date}</time>
                <span className="rounded bg-sakura-soft px-2 py-0.5 text-sakura">
                  {story.tag}
                </span>
                <span>
                  约 {story.charCount.toLocaleString('zh-CN')} 字 ·{' '}
                  {story.readingMinutes} 分钟
                </span>
              </div>
              <h3 className="mt-2.5 font-serif text-[1.32rem] font-semibold text-prussian transition-colors group-hover:text-sakura">
                {story.title}
                {story.subtitle ? (
                  <span className="ml-2.5 text-sm font-normal text-muted">
                    {story.subtitle}
                  </span>
                ) : null}
              </h3>
              <p className="mt-2 text-[0.95rem] leading-[1.85] text-muted">
                {story.summary}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section id="notes" className="mb-14 scroll-mt-10">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="flex items-center gap-2 font-serif text-lg font-semibold text-prussian">
            <Sparkles className="h-4 w-4 text-sakura" />
            <span>田野笔记</span>
          </h2>

          {noteTags.length > 2 ? (
            <div className="flex flex-wrap items-center gap-1.5 font-sans text-xs">
              {noteTags.map((tag) => {
                const active = tag === activeTag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setActiveTag(tag)}
                    className={`cursor-pointer rounded-full border px-2.5 py-0.5 transition-colors ${
                      active
                        ? 'border-prussian bg-prussian-soft text-prussian font-medium'
                        : 'border-rule bg-transparent text-muted hover:border-prussian/50 hover:text-prussian'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          ) : (
            <span className="font-mono text-xs text-faint">Field Notes</span>
          )}
        </div>

        <div className="divide-y divide-rule border-y border-rule">
          {visibleNotes.map((note) => (
            <Link
              key={note.slug}
              to="/notes/$slug"
              params={{ slug: note.slug }}
              className="group block py-6 transition-colors"
            >
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-faint">
                <time dateTime={note.date}>{note.date}</time>
                <span className="rounded bg-prussian-soft px-2 py-0.5 text-prussian">
                  {note.tag}
                </span>
                <span>
                  约 {note.charCount.toLocaleString('zh-CN')} 字 ·{' '}
                  {note.readingMinutes} 分钟
                </span>
              </div>
              <h3 className="mt-2.5 font-serif text-[1.24rem] font-semibold text-prussian transition-colors group-hover:text-sakura">
                {note.title}
              </h3>
              <p className="mt-2 text-[0.95rem] leading-[1.85] text-muted">
                {note.summary}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section id="works" className="scroll-mt-10">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h2 className="flex items-center gap-2 font-serif text-lg font-semibold text-prussian">
            <FlaskConical className="h-4 w-4 text-sakura" />
            <span>公开实验与足迹</span>
          </h2>
          <span className="font-mono text-xs text-faint">Open Works</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {OPEN_WORKS.map((work) => (
            <a
              key={work.name}
              href={work.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-lg border border-rule bg-surface p-5 transition-colors hover:border-prussian/60"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[0.72rem] uppercase tracking-wider text-faint">
                    {work.kicker}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sakura" />
                </div>
                <h3 className="mt-2 font-serif text-base font-semibold text-prussian transition-colors group-hover:text-sakura">
                  {work.name}
                </h3>
                <p className="mt-2 text-[0.88rem] leading-[1.75] text-muted">
                  {work.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </GardenLayout>
  );
};

export const Route = createFileRoute('/')({
  component: HomePage,
});
