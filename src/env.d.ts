declare const __GIT_HASH__: string;

declare module 'virtual:garden-content' {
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

  export const allEntries: GardenEntry[];
  export const stories: GardenEntry[];
  export const notes: GardenEntry[];
}
