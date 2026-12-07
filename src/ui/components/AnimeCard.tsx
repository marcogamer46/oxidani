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
      className={`group text-left bg-gb-bg1 rounded-[3px] p-2 flex flex-col gap-2 transition-colors cursor-pointer focus:outline-none ${
        selected
          ? 'border-2 border-gb-yellow bg-gb-bg2'
          : 'border border-gb-bg2 hover:border-gb-bg4 hover:bg-gb-bg2'
      }`}
    >
      {/* Poster Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-gb-bg0 border border-gb-bg2">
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

        {/* Airing / New badge in green */}
        {anime.status === 'AIRING' && (
          <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 bg-gb-bg0-h/95 border border-gb-green text-gb-green text-xs font-semibold rounded-[2px]">
            AIRING
          </div>
        )}

        {/* Corner telemetry strip (12px minimum) */}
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

      {/* Title & Metadata */}
      <div className="space-y-1 px-0.5">
        <h3
          className={`text-xs font-semibold leading-snug line-clamp-1 ${
            selected ? 'text-gb-yellow' : 'text-gb-fg0 group-hover:text-gb-yellow'
          }`}
        >
          {anime.title}
        </h3>

        <div className="flex items-center gap-1.5 text-xs truncate">
          {anime.genres.slice(0, 2).map((genre) => (
            <span key={genre} className={getGenreAccentClass(genre)}>
              [{genre}]
            </span>
          ))}
        </div>

        {showProgress && anime.progressEpisode !== undefined && (
          <div className="pt-1 border-t border-dotted border-gb-bg3 flex items-center justify-between text-xs">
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
