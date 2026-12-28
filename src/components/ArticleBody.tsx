import type { ContentBlock } from 'virtual:garden-content';
import { AntihydraWalk } from '@/components/exhibits/AntihydraWalk';
import { MonotileLab } from '@/components/exhibits/MonotileLab';
import { PrussianLatticeSvg } from '@/components/exhibits/PrussianLatticeSvg';
import { TuningLab } from '@/components/exhibits/TuningLab';
import { WhaleImpulseSvg } from '@/components/exhibits/WhaleImpulseSvg';
import { ContentTabs } from '@/components/ui/Tabs';

const renderExhibit = (id: string) => {
  switch (id) {
    case 'antihydra-walk':
      return <AntihydraWalk />;
    case 'monotile-lab':
      return <MonotileLab />;
    case 'prussian-lattice':
      return <PrussianLatticeSvg />;
    case 'tuning-lab':
      return <TuningLab />;
    case 'whale-impulse':
      return <WhaleImpulseSvg />;
    default:
      return null;
  }
};

interface ArticleBodyProps {
  blocks: ContentBlock[];
  kind: 'story' | 'note';
  serif?: boolean;
}

export const ArticleBody = ({
  blocks,
  kind,
  serif = false,
}: ArticleBodyProps) => {
  const proseClass = kind === 'story' ? 'prose prose--story' : 'prose';
  const fontClass = serif
    ? 'font-serif text-[1.04rem]'
    : 'font-sans text-[0.98rem]';

  return (
    <div className={`${proseClass} ${fontClass} text-ink`}>
      {blocks.map((block) => {
        if (block.kind === 'tabs' && block.items) {
          return <ContentTabs key={block.key} items={block.items} />;
        }
        if (block.kind === 'exhibit' && block.id) {
          return <div key={block.key}>{renderExhibit(block.id)}</div>;
        }
        return (
          <div
            key={block.key}
            dangerouslySetInnerHTML={{ __html: block.html ?? '' }}
          />
        );
      })}
    </div>
  );
};
