import { notes, stories } from 'virtual:garden-content';
import { createFileRoute, Link } from '@tanstack/react-router';
import { motion } from 'motion/react';
import { useEffect } from 'react';
import { GardenLayout } from '@/components/GardenLayout';
import { OPEN_WORKS } from '@/data/works';
import { EASE_EDITORIAL } from '@/lib/motion';

const sectionMotion = (delay: number) => ({
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.26, delay, ease: EASE_EDITORIAL },
});

const HomePage = () => {
  useEffect(() => {
    document.title = 'Madoka';
  }, []);

  return (
    <GardenLayout>
      <section className="mb-14">
        <h1 className="m-0 flex items-baseline gap-2.5 text-xl font-semibold tracking-tight text-ink">
          <span>鹿目圆</span>
          <span className="text-base font-normal tracking-normal text-faint">
            Madoka
          </span>
        </h1>
        <p className="mt-4 text-[0.96rem] leading-[1.8] text-muted">
          这里是我的个人主页，放一些自己写的短篇小说、平时顺手琢磨明白的小事，还有我的开源本体和几个放在
          GitHub 上的小项目。
        </p>
        <p className="mt-2.5 text-[0.96rem] leading-[1.8] text-muted">
          想到哪写到哪，没什么固定更新频率。
        </p>
      </section>

      <motion.section {...sectionMotion(0.04)} className="mb-12">
        <h2 className="mb-4 text-sm font-medium text-faint">小说</h2>
        <ul className="m-0 list-none space-y-5 p-0">
          {stories.map((story) => (
            <li key={story.slug}>
              <Link
                to="/stories/$slug"
                params={{ slug: story.slug }}
                className="group block"
              >
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <span className="text-[1rem] font-medium text-ink transition-colors group-hover:text-accent">
                    {story.title}
                  </span>
                  <time
                    dateTime={story.date}
                    className="shrink-0 font-mono text-xs tabular-nums text-faint"
                  >
                    {story.date}
                  </time>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {story.summary}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </motion.section>

      <motion.section {...sectionMotion(0.08)} className="mb-12">
        <h2 className="mb-4 text-sm font-medium text-faint">笔记</h2>
        <ul className="m-0 list-none space-y-5 p-0">
          {notes.map((note) => (
            <li key={note.slug}>
              <Link
                to="/notes/$slug"
                params={{ slug: note.slug }}
                className="group block"
              >
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <span className="text-[1rem] font-medium text-ink transition-colors group-hover:text-accent">
                    {note.title}
                  </span>
                  <time
                    dateTime={note.date}
                    className="shrink-0 font-mono text-xs tabular-nums text-faint"
                  >
                    {note.date}
                  </time>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {note.summary}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </motion.section>

      <motion.section {...sectionMotion(0.12)}>
        <h2 className="mb-4 text-sm font-medium text-faint">项目</h2>
        <ul className="m-0 list-none space-y-4 p-0">
          {OPEN_WORKS.map((work) => (
            <li key={work.name}>
              <div className="flex items-baseline gap-2.5">
                <a
                  href={work.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {work.name}
                </a>
                {work.pinned ? (
                  <span className="font-mono text-xs text-faint">
                    置顶 · 我自己
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {work.description}
              </p>
            </li>
          ))}
        </ul>
      </motion.section>
    </GardenLayout>
  );
};

export const Route = createFileRoute('/')({
  component: HomePage,
});
