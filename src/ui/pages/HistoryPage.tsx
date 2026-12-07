import {useEffect} from 'react';
import {getHistory} from '../api';
import {Icon} from '../components/Icon';
import {SkeletonGrid, TerminalEmpty, TerminalError} from '../components/Skeletons';
import {useAsyncData} from '../hooks/useAsyncData';
import {AudioMode, HistoryEntry, VideoQuality} from '../types';
import {formatRelativeTime, padEpisode, renderBlockProgress} from '../utils/terminal';

interface HistoryPageProps {
  onOpenDetails: (id: string) => void;
  onResume: (id: string, episode: number, quality: VideoQuality, mode: AudioMode) => void;
  onBrowseHome: () => void;
  selectedIndex: number;
  onItemCountChange: (count: number) => void;
  onRegisterEnterAction: (fn: () => void) => void;
}

export function HistoryPage({
  onOpenDetails,
  onResume,
  onBrowseHome,
  selectedIndex,
  onItemCountChange,
  onRegisterEnterAction,
}: HistoryPageProps) {
  const history = useAsyncData<HistoryEntry[]>(() => getHistory(), []);

  useEffect(() => {
    onItemCountChange(history.data?.length ?? 0);
  }, [history.data, onItemCountChange]);

  useEffect(() => {
    onRegisterEnterAction(() => {
      const entry = history.data?.[selectedIndex];
      if (entry) {
        onResume(entry.animeId, entry.episode, entry.quality, entry.mode);
      }
    });
  }, [history.data, selectedIndex, onResume, onRegisterEnterAction]);

  return (
    <div className="px-8 py-6 space-y-6 pb-10">
      {/* Blue history page accent rule */}
      <div className="flex items-center justify-between border-b border-gb-blue/60 pb-3">
        <h1 className="text-sm font-semibold text-gb-blue">── Watch History ──</h1>
        {history.data && !history.loading && (
          <span className="text-xs text-gb-fg4">{history.data.length} recent</span>
        )}
      </div>

      {history.loading ? (
        <SkeletonGrid count={5} />
      ) : history.error ? (
        <TerminalError message={history.error} onRetry={history.reload} />
      ) : !history.data || history.data.length === 0 ? (
        <TerminalEmpty
          label="-- watch history empty --"
          hint="Episodes you start playing will appear here for quick resume."
          actionLabel="[ Browse Home ]"
          onAction={onBrowseHome}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {history.data.map((entry, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <div
                key={entry.animeId}
                ref={(el) => {
                  if (el && isSelected) {
                    el.scrollIntoView({block: 'nearest', behavior: 'smooth'});
                  }
                }}
                className={`group bg-gb-bg1 rounded-[3px] p-3 flex gap-3.5 transition-colors ${
                  isSelected
                    ? 'border-2 border-gb-yellow bg-gb-bg2'
                    : 'border border-gb-bg2 hover:border-gb-bg4'
                }`}
              >
                {/* Thumbnail */}
                <button
                  type="button"
                  onClick={() => onOpenDetails(entry.animeId)}
                  className="relative w-24 aspect-[3/4] shrink-0 overflow-hidden rounded-[2px] bg-gb-bg0 border border-gb-bg2 cursor-pointer"
                >
                  <img
                    src={entry.coverUrl}
                    alt={entry.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover gruvbox-media"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 gruvbox-tint-overlay pointer-events-none"
                  />
                </button>

                {/* Info */}
                <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenDetails(entry.animeId)}
                        className="text-left text-xs font-semibold text-gb-fg0 hover:text-gb-yellow line-clamp-2 cursor-pointer"
                      >
                        {entry.title}
                      </button>
                      <span className="text-xs text-gb-fg4 shrink-0">
                        {formatRelativeTime(entry.watchedAt)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-gb-blue font-semibold">
                        resume ep {padEpisode(entry.episode)}
                      </span>
                      <span className="text-gb-bg4">/</span>
                      <span className="text-gb-fg4">{entry.episodesTotal}</span>
                      <span className="text-gb-fg4 ml-auto">
                        [{entry.mode}/{entry.quality}]
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-0.5">
                      <span className="text-gb-green tracking-tight">
                        {renderBlockProgress(entry.progressPercent, 8)}
                      </span>
                      <span className="text-xs text-gb-fg4">
                        {entry.progressPercent}%
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-3">
                    <button
                      type="button"
                      onClick={() =>
                        onResume(entry.animeId, entry.episode, entry.quality, entry.mode)
                      }
                      className="group/btn flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-gb-yellow text-gb-bg0 hover:bg-gb-fg0 rounded-[2px] cursor-pointer whitespace-nowrap"
                    >
                      <Icon name="play" size="inline" inverted />
                      <span>resume ep {entry.episode}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenDetails(entry.animeId)}
                      className="px-3 py-1.5 text-xs bg-gb-bg0 border border-gb-aqua/50 text-gb-aqua hover:border-gb-aqua hover:bg-gb-bg2 rounded-[2px] cursor-pointer whitespace-nowrap"
                    >
                      [ Details ]
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
