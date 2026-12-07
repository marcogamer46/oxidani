import {useState} from 'react';
import {AnimeSummary} from '../types';
import {getGenreAccentClass, padEpisode, renderBlockProgress} from '../utils/terminal';
import {Icon} from './Icon';

interface AnimeCardProps {
  anime: AnimeSummary;
  selected?: boolean;
  onSelect: (anime: AnimeSummary) => void;
  showProgress?: boolean;
  cardRef?: (el: HTMLButtonElement | null) => void;
}

export function AnimeCard({
  anime,
  selected = false,
  onSelect,
  showProgress = false,
  cardRef,
}: AnimeCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={() => onSelect(anime)}
      className={`group w-[176px] shrink-0 text-left bg-gb-bg1 rounded-[3px] overflow-hidden flex flex-col transition-colors cursor-pointer focus:outline-none ${
        selected
          ? 'ring-2 ring-inset ring-gb-yellow bg-gb-bg2'
          : 'ring-1 ring-inset ring-gb-bg2 hover:ring-gb-yellow hover:bg-gb-bg2'
      }`}
    >
      {/* Fixed 176px x 256px (aspect-[2/3]) Poster Container */}
      <div className="relative w-[176px] h-[256px] aspect-[2/3] shrink-0 overflow-hidden bg-gb-bg0 border-b border-gb-bg2">
        {!imgFailed ? (
          <img
            src={anime.coverUrl}
            alt={anime.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover gruvbox-media"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center bg-gb-bg0">
            <span className="text-xs font-bold text-gb-yellow">{anime.studio}</span>
            <span className="text-xs text-gb-fg3 mt-1 line-clamp-3">{anime.title}</span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none gruvbox-tint-overlay"
        />

        {/* AIRING badge inside poster container */}
        {anime.status === 'AIRING' && (
          <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-gb-bg0-h/95 border border-gb-green text-gb-green text-xs font-semibold rounded-[2px]">
            AIRING
          </div>
        )}

        {/* Bottom score & episode strip inside poster container */}
        <div className="absolute bottom-0 inset-x-0 bg-gb-bg0-h/95 px-2 py-1 flex items-center justify-between text-xs border-t border-gb-bg2">
          <span className="flex items-center gap-1 text-gb-orange font-semibold">
            <Icon name="star" size="inline" />
            <span>{anime.score.toFixed(1)}</span>
          </span>
          <span className="text-gb-fg3">
            {anime.status === 'AIRING'
              ? `ep ${anime.episodesAired}/${anime.episodesTotal}`
              : `${anime.episodesTotal} ep`}
          </span>
        </div>
      </div>

      {/* Fixed-height Title & Tags Block */}
      <div className="w-full p-2.5 flex flex-col gap-1.5">
        <h3
          className={`text-xs font-semibold leading-5 h-5 truncate ${
            selected ? 'text-gb-yellow' : 'text-gb-fg0 group-hover:text-gb-yellow'
          }`}
        >
          {anime.title}
        </h3>

        <div className="text-xs leading-4 h-4 truncate whitespace-nowrap overflow-hidden">
          {anime.genres.slice(0, 2).map((genre, i) => (
            <span
              key={genre}
              className={`${getGenreAccentClass(genre)} ${i > 0 ? 'ml-1.5' : ''}`}
            >
              [{genre}]
            </span>
          ))}
        </div>

        {showProgress && anime.progressEpisode !== undefined && (
          <div className="pt-1.5 border-t border-dotted border-gb-bg3 flex items-center justify-between text-xs leading-4">
            <span className="text-gb-blue font-medium">
              ep {padEpisode(anime.progressEpisode)}
            </span>
            <span className="text-gb-green tracking-tighter">
              {renderBlockProgress(anime.progressPercent ?? 50, 5)}
            </span>
          </div>
        )}
      </div>
    </button>
  );
}
