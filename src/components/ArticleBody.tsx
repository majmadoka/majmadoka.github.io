import type { ContentBlock } from 'virtual:garden-content';
import { PrussianLatticeSvg } from '@/components/exhibits/PrussianLatticeSvg';
import { PrussianTimeline } from '@/components/exhibits/PrussianTimeline';
import { WhaleImpulseSvg } from '@/components/exhibits/WhaleImpulseSvg';

const renderExhibit = (id: string) => {
  switch (id) {
    case 'prussian-timeline':
      return <PrussianTimeline />;
    case 'prussian-lattice':
      return <PrussianLatticeSvg />;
    case 'whale-impulse':
      return <WhaleImpulseSvg />;
    default:
      return null;
  }
};

interface ArticleBodyProps {
  blocks: ContentBlock[];
  kind: 'story' | 'note';
  fontScale?: 'base' | 'lg';
}

export const ArticleBody = ({
  blocks,
  kind,
  fontScale = 'base',
}: ArticleBodyProps) => {
  const sizeClass = fontScale === 'lg' ? 'text-[1.12rem]' : 'text-[1.02rem]';
  const proseClass =
    kind === 'story' ? 'garden-prose garden-prose--story' : 'garden-prose';

  return (
    <div className={`${proseClass} ${sizeClass}`}>
      {blocks.map((block) => {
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
