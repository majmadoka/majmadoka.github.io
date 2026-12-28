import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import rehypeStringify from 'rehype-stringify';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';
import type { Plugin } from 'vite';
import { parse as parseYaml } from 'yaml';

export interface ContentTabItem {
  label: string;
  html: string;
}

export interface ContentBlock {
  key: string;
  kind: 'html' | 'exhibit' | 'tabs';
  html?: string;
  id?: string;
  items?: ContentTabItem[];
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
const EXHIBIT_LINE_RE = /^\s*<!--\s*exhibit:([a-zA-Z0-9_-]+)\s*-->\s*$/;
const EXHIBIT_INLINE_RE = /<!--\s*exhibit:([a-zA-Z0-9_-]+)\s*-->/g;
const TAB_HEAD_RE = /^===\s+(["'])([^"']+)\1\s*$/;
const FENCE_RE = /^ {0,3}(`{3,}|~{3,})/;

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

const dedentTabLine = (line: string): string | null => {
  if (line.startsWith('    ')) return line.slice(4);
  if (line.startsWith('\t')) return line.slice(1);
  return null;
};

const parseBodyBlocks = (slug: string, body: string): ContentBlock[] => {
  const lines = body.split(/\r?\n/);
  const blocks: ContentBlock[] = [];
  let htmlLines: string[] = [];
  let seq = 0;
  let fenceChar: '`' | '~' | null = null;
  let fenceLen = 0;

  const flushHtml = () => {
    if (htmlLines.length === 0) return;
    const html = renderMarkdown(htmlLines.join('\n'));
    htmlLines = [];
    if (html) {
      blocks.push({ key: `${slug}-html-${seq++}`, kind: 'html', html });
    }
  };

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];

    // Track fenced code blocks so `===` or `<!-- exhibit:... -->` inside code stays literal
    const fenceMatch = line.match(FENCE_RE);
    if (fenceMatch) {
      const marker = fenceMatch[1];
      const ch = marker[0] as '`' | '~';
      if (fenceChar === null) {
        fenceChar = ch;
        fenceLen = marker.length;
      } else if (fenceChar === ch && marker.length >= fenceLen) {
        fenceChar = null;
        fenceLen = 0;
      }
      htmlLines.push(line);
      i += 1;
      continue;
    }

    if (fenceChar !== null) {
      htmlLines.push(line);
      i += 1;
      continue;
    }

    // Standalone exhibit directive: <!-- exhibit:id -->
    const exhibitMatch = line.match(EXHIBIT_LINE_RE);
    if (exhibitMatch) {
      flushHtml();
      blocks.push({
        key: `${slug}-exhibit-${exhibitMatch[1]}-${seq++}`,
        kind: 'exhibit',
        id: exhibitMatch[1],
      });
      i += 1;
      continue;
    }

    // Content tabs convention (MkDocs / openlib style):
    // === "Tab Title"
    //     Indented markdown body (4 spaces or 1 tab)
    const tabMatch = line.match(TAB_HEAD_RE);
    if (tabMatch) {
      flushHtml();
      const rawTabs: Array<{ label: string; bodyLines: string[] }> = [];

      while (i < lines.length) {
        const cur = lines[i];
        const head = cur.match(TAB_HEAD_RE);
        if (head) {
          rawTabs.push({ label: head[2].trim(), bodyLines: [] });
          i += 1;
          continue;
        }
        if (cur.trim() === '') {
          rawTabs[rawTabs.length - 1]?.bodyLines.push('');
          i += 1;
          continue;
        }
        const dedented = dedentTabLine(cur);
        if (dedented !== null) {
          rawTabs[rawTabs.length - 1]?.bodyLines.push(dedented);
          i += 1;
          continue;
        }
        break;
      }

      const items: ContentTabItem[] = rawTabs.map((tab) => ({
        label: tab.label,
        html: renderMarkdown(tab.bodyLines.join('\n')),
      }));
      if (items.length > 0) {
        blocks.push({
          key: `${slug}-tabs-${seq++}`,
          kind: 'tabs',
          items,
        });
      }
      continue;
    }

    htmlLines.push(line);
    i += 1;
  }

  flushHtml();
  return blocks;
};

const countChars = (text: string): number => {
  const stripped = text
    .replace(EXHIBIT_INLINE_RE, '')
    .replace(/^===\s+(["'])([^"']+)\1\s*$/gm, '$2')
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
  const blocks = parseBodyBlocks(slug, body);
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
