import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import rehypeStringify from 'rehype-stringify';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';
import type { Plugin } from 'vite';
import { parse as parseYaml } from 'yaml';

export interface ContentBlock {
  key: string;
  kind: 'html' | 'exhibit';
  html?: string;
  id?: string;
}

export interface GardenEntry {
  slug: string;
  kind: 'story' | 'note';
  title: string;
  subtitle: string;
  eyebrow: string;
  date: string;
  tag: string;
  summary: string;
  charCount: number;
  readingMinutes: number;
  blocks: ContentBlock[];
}

const VIRTUAL_ID = 'virtual:garden-content';
const RESOLVED_VIRTUAL_ID = `\0${VIRTUAL_ID}`;
const FRONTMATTER_RE = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;
const EXHIBIT_RE = /<!--\s*exhibit:([a-zA-Z0-9_-]+)\s*-->/g;

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeStringify);

const renderMarkdown = (md: string): string => {
  const trimmed = md.trim();
  if (!trimmed) {
    return '';
  }
  return String(processor.processSync(trimmed));
};

const countChars = (text: string): number => {
  const stripped = text
    .replace(EXHIBIT_RE, '')
    .replace(/[#>*_`~[\]()-]/g, '')
    .replace(/\s+/g, '');
  return stripped.length;
};

const parseEntryFile = (
  filePath: string,
  kind: 'story' | 'note',
): GardenEntry => {
  const raw = readFileSync(filePath, 'utf8');
  const match = raw.match(FRONTMATTER_RE);
  if (!match) {
    throw new Error(`Missing YAML frontmatter in ${filePath}`);
  }
  const meta = (parseYaml(match[1]) ?? {}) as Record<string, unknown>;
  const body = match[2];
  const slug = basename(filePath, '.md');

  const blocks: ContentBlock[] = [];
  let cursor = 0;
  let seq = 0;
  for (const hit of body.matchAll(EXHIBIT_RE)) {
    const start = hit.index ?? 0;
    const chunk = body.slice(cursor, start);
    const html = renderMarkdown(chunk);
    if (html) {
      blocks.push({ key: `${slug}-html-${seq++}`, kind: 'html', html });
    }
    blocks.push({
      key: `${slug}-exhibit-${hit[1]}-${seq++}`,
      kind: 'exhibit',
      id: hit[1],
    });
    cursor = start + hit[0].length;
  }
  const tailHtml = renderMarkdown(body.slice(cursor));
  if (tailHtml) {
    blocks.push({ key: `${slug}-html-${seq++}`, kind: 'html', html: tailHtml });
  }

  const charCount = countChars(body);
  return {
    slug,
    kind,
    title: String(meta.title ?? slug),
    subtitle: String(meta.subtitle ?? ''),
    eyebrow: String(
      meta.eyebrow ?? (kind === 'story' ? 'SHORT FICTION' : 'FIELD NOTE'),
    ),
    date: String(meta.date ?? ''),
    tag: String(meta.tag ?? (kind === 'story' ? '短篇小说' : '田野笔记')),
    summary: String(meta.summary ?? ''),
    charCount,
    readingMinutes: Math.max(1, Math.round(charCount / 420)),
    blocks,
  };
};

const loadAllEntries = (rootDir: string): GardenEntry[] => {
  const specs: Array<{ dir: string; kind: 'story' | 'note' }> = [
    { dir: join(rootDir, 'content', 'stories'), kind: 'story' },
    { dir: join(rootDir, 'content', 'notes'), kind: 'note' },
  ];
  const entries: GardenEntry[] = [];
  for (const { dir, kind } of specs) {
    if (!existsSync(dir)) {
      continue;
    }
    const files = readdirSync(dir)
      .filter((f) => f.endsWith('.md'))
      .sort();
    for (const file of files) {
      entries.push(parseEntryFile(join(dir, file), kind));
    }
  }
  entries.sort(
    (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
  );
  return entries;
};

export const gardenContentPlugin = (): Plugin => {
  let rootDir = process.cwd();

  return {
    name: 'garden-content',
    configResolved: (config) => {
      rootDir = config.root;
    },
    resolveId: (id) => {
      if (id === VIRTUAL_ID) {
        return RESOLVED_VIRTUAL_ID;
      }
      return null;
    },
    load: (id) => {
      if (id !== RESOLVED_VIRTUAL_ID) {
        return null;
      }
      const entries = loadAllEntries(rootDir);
      const stories = entries.filter((e) => e.kind === 'story');
      const notes = entries.filter((e) => e.kind === 'note');
      return [
        `export const allEntries = ${JSON.stringify(entries)};`,
        `export const stories = ${JSON.stringify(stories)};`,
        `export const notes = ${JSON.stringify(notes)};`,
      ].join('\n');
    },
    configureServer: (server) => {
      const contentDir = resolve(rootDir, 'content');
      server.watcher.add(contentDir);
      server.watcher.on('change', (file) => {
        if (file.startsWith(contentDir)) {
          const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_ID);
          if (mod) {
            server.moduleGraph.invalidateModule(mod);
          }
          server.ws.send({ type: 'full-reload' });
        }
      });
    },
  };
};
