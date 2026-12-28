declare const __GIT_HASH__: string;

declare module 'virtual:garden-content' {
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

  export const allEntries: GardenEntry[];
  export const stories: GardenEntry[];
  export const notes: GardenEntry[];
}
