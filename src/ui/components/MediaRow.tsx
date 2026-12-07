import {useRef} from 'react';
import {AnimeSummary} from '../types';
import {AnimeCard} from './AnimeCard';
import {Icon} from './Icon';
import {SkeletonRow, TerminalEmpty, TerminalError} from './Skeletons';

interface MediaRowProps {
  title: string;
  items: AnimeSummary[] | null;
  loading: boolean;
  error: string | null;
  onRetry?: () => void;
  onSelect: (anime: AnimeSummary) => void;
  showProgress?: boolean;
  isActiveRow?: boolean;
  selectedColIndex?: number;
  emptyLabel?: string;
}

export function MediaRow({
  title,
  items,
  loading,
  error,
  onRetry,
  onSelect,
  showProgress = false,
  isActiveRow = false,
  selectedColIndex = -1,
  emptyLabel = '-- empty row --',
}: MediaRowProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const scrollByAmount = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({left: direction * 540, behavior: 'smooth'});
  };

  return (
    <section className="space-y-3 group/row">
      {/* Terminal Section Header with Aqua rule */}
      <div className="flex items-center justify-between border-b border-gb-aqua/40 pb-1.5">
        <div className="flex items-center gap-2">
          {isActiveRow && <span className="text-gb-yellow font-bold text-xs">▌</span>}
          <h2 className="text-sm font-semibold text-gb-aqua tracking-wide">{title}</h2>
          {items && !loading && (
            <span className="text-xs text-gb-fg4">({items.length})</span>
          )}
        </div>
        <div className="flex items-center gap-1.5 opacity-0 group-hover/row:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            aria-label={`Scroll ${title} left`}
            className="group px-2 py-1 text-xs bg-gb-bg0 border border-gb-bg2 hover:border-gb-aqua rounded-[2px] cursor-pointer flex items-center"
          >
            <Icon name="prev" size="inline" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label={`Scroll ${title} right`}
            className="group px-2 py-1 text-xs bg-gb-bg0 border border-gb-bg2 hover:border-gb-aqua rounded-[2px] cursor-pointer flex items-center"
          >
            <Icon name="next" size="inline" />
          </button>
        </div>
      </div>

      {/* Content States */}
      {loading ? (
        <SkeletonRow count={6} />
      ) : error ? (
        <TerminalError message={error} onRetry={onRetry} />
      ) : !items || items.length === 0 ? (
        <TerminalEmpty label={emptyLabel} />
      ) : (
        <div className="relative">
          <div
            ref={scrollerRef}
            className="flex gap-4 overflow-x-auto pb-2 scroll-smooth"
          >
            {items.map((anime, idx) => {
              const isSelected = isActiveRow && idx === selectedColIndex;
              return (
                <div key={anime.id} className="w-44 shrink-0">
                  <AnimeCard
                    anime={anime}
                    selected={isSelected}
                    onSelect={onSelect}
                    showProgress={showProgress}
                    cardRef={(el) => {
                      cardRefs.current[idx] = el;
                      if (el && isSelected) {
                        el.scrollIntoView({
                          block: 'nearest',
                          inline: 'nearest',
                          behavior: 'smooth',
                        });
                      }
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
