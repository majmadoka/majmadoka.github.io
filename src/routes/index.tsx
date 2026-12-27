import { notes, stories } from 'virtual:garden-content';
import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect } from 'react';
import { GardenLayout } from '@/components/GardenLayout';
import { OPEN_WORKS } from '@/data/works';

const HomePage = () => {
  useEffect(() => {
    document.title = '鹿目圆';
  }, []);

  return (
    <GardenLayout>
      <section className="mb-14">
        <h1 className="m-0 text-xl font-semibold tracking-tight text-ink">
          鹿目圆
        </h1>
        <p className="mt-4 text-[0.96rem] leading-[1.8] text-muted">
          这里是我的个人主页，放一些自己写的短篇小说、翻完一手资料后顺手整理的笔记，还有几个放在
          GitHub 上的开源小东西。
        </p>
        <p className="mt-2.5 text-[0.96rem] leading-[1.8] text-muted">
          没什么固定更新频率，写完了或者想通了什么就往这儿放。
        </p>
      </section>

      <section id="writing" className="mb-12 scroll-mt-10">
        <h2 className="mb-4 text-sm font-medium text-faint">小说</h2>
        <ul className="m-0 list-none space-y-5 p-0">
          {stories.map((story) => (
            <li key={story.slug}>
              <Link
                to="/stories/$slug"
                params={{ slug: story.slug }}
                className="group block"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[1rem] font-medium text-ink transition-colors group-hover:text-accent">
                    {story.title}
                    {story.subtitle ? (
                      <span className="ml-2 text-sm font-normal text-faint">
                        {story.subtitle}
                      </span>
                    ) : null}
                  </span>
                  <time
                    dateTime={story.date}
                    className="shrink-0 font-mono text-xs tabular-nums text-faint"
                  >
                    {story.date}
                  </time>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {story.summary}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 text-sm font-medium text-faint">笔记</h2>
        <ul className="m-0 list-none space-y-5 p-0">
          {notes.map((note) => (
            <li key={note.slug}>
              <Link
                to="/notes/$slug"
                params={{ slug: note.slug }}
                className="group block"
              >
                <div className="flex items-baseline justify-between gap-4">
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
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {note.summary}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="projects" className="scroll-mt-10">
        <h2 className="mb-4 text-sm font-medium text-faint">项目</h2>
        <ul className="m-0 list-none space-y-4 p-0">
          {OPEN_WORKS.map((work) => (
            <li key={work.name}>
              <a
                href={work.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                {work.name}
              </a>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {work.description}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </GardenLayout>
  );
};

export const Route = createFileRoute('/')({
  component: HomePage,
});
