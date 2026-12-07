import {useEffect, useState} from 'react';
import {getDetails, getEpisodes, getSettings, toggleEpisodeWatched} from '../api';
import {Dropdown, DropdownOption} from '../components/Dropdown';
import {Icon} from '../components/Icon';
import {SkeletonHero, TerminalEmpty, TerminalError} from '../components/Skeletons';
import {useAsyncData} from '../hooks/useAsyncData';
import {AudioMode, EpisodeItem, VideoQuality} from '../types';
import {getGenreAccentClass, padEpisode} from '../utils/terminal';

interface DetailsPageProps {
  animeId: string;
  onBack: () => void;
  onPlay: (id: string, episode: number, quality: VideoQuality, mode: AudioMode) => void;
  selectedEpisodeIdx: number;
  onEpisodeCountChange: (count: number) => void;
  onRegisterEnterAction: (fn: () => void) => void;
}

const QUALITY_OPTIONS: DropdownOption<VideoQuality>[] = [
  {value: '1080p', label: '1080p'},
  {value: '720p', label: '720p'},
  {value: '480p', label: '480p'},
  {value: 'auto', label: 'auto'},
];

export function DetailsPage({
  animeId,
  onBack,
  onPlay,
  selectedEpisodeIdx,
  onEpisodeCountChange,
  onRegisterEnterAction,
}: DetailsPageProps) {
  const details = useAsyncData(() => getDetails(animeId), [animeId]);
  const episodesState = useAsyncData(() => getEpisodes(animeId), [animeId]);
  const settingsState = useAsyncData(() => getSettings(), []);

  const [mode, setMode] = useState<AudioMode>('sub');
  const [quality, setQuality] = useState<VideoQuality>('1080p');
  const [togglingEp, setTogglingEp] = useState<number | null>(null);

  useEffect(() => {
    if (settingsState.data) {
      setMode(settingsState.data.defaultMode);
      setQuality(settingsState.data.defaultQuality);
    }
  }, [settingsState.data]);

  useEffect(() => {
    if (details.data && !details.data.hasDub && mode === 'dub') {
      setMode('sub');
    }
  }, [details.data, mode]);

  useEffect(() => {
    onEpisodeCountChange(episodesState.data?.length ?? 0);
  }, [episodesState.data, onEpisodeCountChange]);

  useEffect(() => {
    onRegisterEnterAction(() => {
      const ep = episodesState.data?.[selectedEpisodeIdx];
      if (ep && details.data) {
        onPlay(details.data.id, ep.number, quality, mode);
      }
    });
  }, [episodesState.data, selectedEpisodeIdx, details.data, quality, mode, onPlay, onRegisterEnterAction]);

  const handleToggleWatched = async (ep: EpisodeItem) => {
    setTogglingEp(ep.number);
    try {
      const updated = await toggleEpisodeWatched(animeId, ep.number);
      episodesState.setData(updated);
    } finally {
      setTogglingEp(null);
    }
  };

  if (details.loading) {
    return (
      <div className="space-y-6 pb-10">
        <SkeletonHero />
        <div className="px-8 space-y-2">
          {Array.from({length: 6}, (_, i) => (
            <div key={i} className="h-10 bg-gb-bg1 border border-gb-bg2 rounded-[2px] skeleton-dim" />
          ))}
        </div>
      </div>
    );
  }

  if (details.error || !details.data) {
    return (
      <div className="p-8 space-y-4">
        <button
          type="button"
          onClick={onBack}
          className="group flex items-center gap-1.5 px-3 py-1.5 text-xs bg-gb-bg0 border border-gb-bg2 text-gb-fg2 hover:border-gb-orange hover:text-gb-orange rounded-[2px] cursor-pointer"
        >
          <Icon name="back" size="inline" />
          <span>Back</span>
        </button>
        <TerminalError
          message={details.error ?? 'Anime not found.'}
          onRetry={details.reload}
        />
      </div>
    );
  }

  const anime = details.data;
  const episodes = episodesState.data ?? [];
  const nextUnwatched = episodes.find((e) => !e.watched)?.number ?? 1;

  return (
    <div className="pb-12">
      {/* Banner Header (Orange details page accent rule) */}
      <div className="relative h-64 w-full border-b border-gb-orange/50 overflow-hidden bg-gb-bg0-h group">
        <img
          src={anime.bannerUrl}
          alt={anime.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover gruvbox-media"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 gruvbox-tint-overlay pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hero-scanlines pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(29,32,33,0.35) 0%, rgba(29,32,33,0.75) 65%, #1d2021 100%)',
          }}
        />
        <div className="absolute top-5 left-8 z-10">
          <button
            type="button"
            onClick={onBack}
            className="group flex items-center gap-1.5 px-3 py-1.5 text-xs bg-gb-bg0/95 border border-gb-bg3 text-gb-fg1 hover:border-gb-orange hover:text-gb-orange rounded-[2px] cursor-pointer"
          >
            <Icon name="back" size="inline" />
            <span>Back (Esc)</span>
          </button>
        </div>
      </div>

      {/* Main Content Split */}
      <div className="px-8 -mt-20 relative z-10 space-y-8">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          {/* Poster */}
          <div className="w-48 shrink-0 bg-gb-bg1 border border-gb-bg2 rounded-[3px] p-1.5 group">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2px] bg-gb-bg0">
              <img
                src={anime.coverUrl}
                alt={anime.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover gruvbox-media"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 gruvbox-tint-overlay pointer-events-none"
              />
            </div>
          </div>

          {/* Key-Value Info Pane */}
          <div className="flex-1 min-w-0 pt-2 md:pt-10 space-y-4">
            <div className="space-y-1">
              <h1 className="text-2xl lg:text-3xl font-bold text-gb-fg0 text-balance">
                {anime.title}
              </h1>
              <p className="text-xs text-gb-fg4">{anime.romajiTitle}</p>
            </div>

            {/* Metadata key: value terminal grid */}
            <div className="bg-gb-bg0 border border-gb-bg2 rounded-[3px] p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-gb-gray shrink-0">studio:</span>
                <span className="text-gb-fg1 truncate">{anime.studio}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gb-gray shrink-0">status:</span>
                <span
                  className={
                    anime.status === 'AIRING' ? 'text-gb-green font-semibold' : 'text-gb-aqua'
                  }
                >
                  {anime.status}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gb-gray shrink-0">score:</span>
                <span className="flex items-center gap-1 text-gb-orange font-bold">
                  <Icon name="star" size="inline" />
                  <span>{anime.score.toFixed(1)}</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gb-gray shrink-0">season:</span>
                <span className="text-gb-fg1">
                  {anime.season} {anime.year}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gb-gray shrink-0">format:</span>
                <span className="text-gb-fg1">
                  {anime.format} ({anime.episodesAired}/{anime.episodesTotal} ep ·{' '}
                  {anime.durationMinutes}m)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gb-gray shrink-0">source:</span>
                <span className="text-gb-fg1">{anime.source}</span>
              </div>
              <div className="sm:col-span-2 lg:col-span-3 flex flex-wrap items-center gap-2 pt-1 border-t border-dotted border-gb-bg2">
                <span className="text-gb-gray shrink-0">genres:</span>
                {anime.genres.map((g) => (
                  <span key={g} className={getGenreAccentClass(g)}>
                    [{g}]
                  </span>
                ))}
              </div>
            </div>

            {/* Synopsis */}
            <p className="font-serif text-[15px] leading-relaxed text-gb-fg2 max-w-3xl">
              {anime.synopsis}
            </p>

            {/* Playback Controls */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onPlay(anime.id, nextUnwatched, quality, mode)}
                className="group flex items-center gap-2 px-5 py-2 text-xs font-bold bg-gb-yellow text-gb-bg0 hover:bg-gb-fg0 rounded-[2px] cursor-pointer whitespace-nowrap"
              >
                <Icon name="play" size="nav" inverted />
                <span>Play Ep {padEpisode(nextUnwatched)}</span>
              </button>

              {/* Sub / Dub segmented toggle (Blue / Purple) */}
              <div className="flex items-center bg-gb-bg1 border border-gb-bg2 rounded-[2px] p-0.5">
                <button
                  type="button"
                  onClick={() => setMode('sub')}
                  className={`group flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-[2px] cursor-pointer ${
                    mode === 'sub'
                      ? 'bg-gb-blue text-gb-bg0 font-bold'
                      : 'text-gb-fg3 hover:text-gb-fg0'
                  }`}
                >
                  <Icon name="sub" size="inline" inverted={mode === 'sub'} />
                  <span>Sub</span>
                </button>
                <button
                  type="button"
                  disabled={!anime.hasDub}
                  title={anime.hasDub ? 'English Dub available' : 'Dub not available'}
                  onClick={() => setMode('dub')}
                  className={`group flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-[2px] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                    mode === 'dub'
                      ? 'bg-gb-purple text-gb-bg0 font-bold'
                      : 'text-gb-fg3 hover:text-gb-fg0'
                  }`}
                >
                  <Icon name="dub" size="inline" inverted={mode === 'dub'} />
                  <span>Dub</span>
                </button>
              </div>

              {/* Custom Quality dropdown */}
              <Dropdown
                label="quality:"
                iconName="quality"
                value={quality}
                options={QUALITY_OPTIONS}
                onChange={(val) => setQuality(val)}
              />
            </div>
          </div>
        </div>

        {/* Episodes Panel */}
        <section className="space-y-3">
          <div className="flex items-center justify-between border-b border-gb-aqua/40 pb-1.5">
            <h2 className="text-sm font-semibold text-gb-aqua">
              ── Episodes ({episodes.length}) ──
            </h2>
            <span className="text-xs text-gb-fg4">
              j/k:select · Enter:play · click marker to toggle watched
            </span>
          </div>

          {episodesState.loading ? (
            <div className="space-y-2">
              <div className="text-xs text-gb-yellow cursor-blink">loading...</div>
              {Array.from({length: 6}, (_, i) => (
                <div
                  key={i}
                  className="h-10 bg-gb-bg1 border border-gb-bg2 rounded-[2px] skeleton-dim"
                />
              ))}
            </div>
          ) : episodesState.error ? (
            <TerminalError
              message={episodesState.error}
              onRetry={episodesState.reload}
            />
          ) : episodes.length === 0 ? (
            <TerminalEmpty label="-- no episodes available yet --" />
          ) : (
            <div className="bg-gb-bg0 border border-gb-bg2 rounded-[3px] divide-y divide-gb-bg2 max-h-[420px] overflow-y-auto">
              {episodes.map((ep, idx) => {
                const isSelected = idx === selectedEpisodeIdx;
                return (
                  <div
                    key={ep.number}
                    ref={(el) => {
                      if (el && isSelected) {
                        el.scrollIntoView({block: 'nearest'});
                      }
                    }}
                    className={`flex items-center justify-between px-4 py-2.5 text-xs transition-colors ${
                      isSelected
                        ? 'bg-gb-bg2 border-y border-gb-yellow'
                        : 'hover:bg-gb-bg1'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <button
                        type="button"
                        disabled={togglingEp === ep.number}
                        onClick={() => void handleToggleWatched(ep)}
                        aria-label={`Mark episode ${ep.number} ${
                          ep.watched ? 'unwatched' : 'watched'
                        }`}
                        className={`w-5 h-5 flex items-center justify-center border rounded-[2px] cursor-pointer shrink-0 ${
                          ep.watched
                            ? 'border-gb-green bg-gb-green/15 text-gb-green'
                            : 'border-gb-bg3 bg-gb-bg1 text-gb-gray hover:border-gb-fg4'
                        }`}
                      >
                        {ep.watched && <Icon name="check" size="inline" />}
                      </button>

                      <button
                        type="button"
                        onClick={() => onPlay(anime.id, ep.number, quality, mode)}
                        className="flex items-center gap-3 min-w-0 text-left cursor-pointer group/ep"
                      >
                        <span className="text-gb-yellow font-semibold shrink-0">
                          ep {padEpisode(ep.number)}
                        </span>
                        <span
                          className={`truncate ${
                            ep.watched
                              ? 'text-gb-fg3 group-hover/ep:text-gb-fg0'
                              : 'text-gb-fg0 group-hover/ep:text-gb-yellow'
                          }`}
                        >
                          {ep.title}
                        </span>
                      </button>
                    </div>

                    <div className="flex items-center gap-4 shrink-0 text-gb-fg4">
                      <span className="hidden sm:inline">{ep.airedDate}</span>
                      <span>{ep.durationMinutes}m</span>
                      <button
                        type="button"
                        aria-label={`Play episode ${ep.number}`}
                        onClick={() => onPlay(anime.id, ep.number, quality, mode)}
                        className="group px-2.5 py-1 bg-gb-bg1 border border-gb-bg3 hover:border-gb-yellow rounded-[2px] cursor-pointer flex items-center"
                      >
                        <Icon name="play" size="inline" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
