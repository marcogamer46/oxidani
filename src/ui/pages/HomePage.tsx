import {useCallback, useEffect, useMemo, useState} from 'react';
import {
  getAiring,
  getHistory,
  getNewThisSeason,
  getRandomNew,
  getTrending,
} from '../api';
import {Icon} from '../components/Icon';
import {MediaRow} from '../components/MediaRow';
import {SkeletonHero, TerminalError} from '../components/Skeletons';
import {useAsyncData} from '../hooks/useAsyncData';
import {AnimeDetails, AnimeSummary} from '../types';
import {getGenreAccentClass} from '../utils/terminal';

interface HomePageProps {
  onOpenDetails: (id: string) => void;
  onQuickPlay: (id: string, episode: number) => void;
  vimRow: number;
  vimCol: number;
  onRowCountsChange: (counts: number[]) => void;
  onRegisterEnterAction: (fn: () => void) => void;
  rerollSignal: number;
}

export function HomePage({
  onOpenDetails,
  onQuickPlay,
  vimRow,
  vimCol,
  onRowCountsChange,
  onRegisterEnterAction,
  rerollSignal,
}: HomePageProps) {
  const [heroData, setHeroData] = useState<AnimeDetails | null>(null);
  const [heroLoading, setHeroLoading] = useState(true);
  const [heroError, setHeroError] = useState<string | null>(null);
  const [rerolling, setRerolling] = useState(false);

  const loadHero = useCallback(async (excludeId?: string) => {
    if (!excludeId) {
      setHeroLoading(true);
    } else {
      setRerolling(true);
    }
    setHeroError(null);
    try {
      const next = await getRandomNew(excludeId);
      setHeroData(next);
    } catch (err: unknown) {
      setHeroError(err instanceof Error ? err.message : 'Failed to load featured title.');
    } finally {
      setHeroLoading(false);
      setRerolling(false);
    }
  }, []);

  useEffect(() => {
    void loadHero();
  }, [loadHero]);

  useEffect(() => {
    if (rerollSignal > 0) {
      void loadHero(heroData?.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rerollSignal]);

  const trending = useAsyncData(() => getTrending(), []);
  const airing = useAsyncData(() => getAiring(), []);
  const newSeason = useAsyncData(() => getNewThisSeason(), []);
  const history = useAsyncData(() => getHistory(), []);

  const continueWatchingItems: AnimeSummary[] | null = useMemo(() => {
    if (!history.data) return null;
    return history.data.map((h) => ({
      id: h.animeId,
      title: h.title,
      romajiTitle: h.romajiTitle,
      coverUrl: h.coverUrl,
      bannerUrl: h.coverUrl,
      genres: h.genres,
      score: h.score,
      year: 2026,
      season: 'Fall',
      status: 'AIRING',
      episodesTotal: h.episodesTotal,
      episodesAired: h.episodesTotal,
      studio: 'Continue Watching',
      synopsis: '',
      progressEpisode: h.episode,
      progressPercent: h.progressPercent,
    }));
  }, [history.data]);

  const rows = useMemo(
    () => [
      trending.data ?? [],
      airing.data ?? [],
      newSeason.data ?? [],
      continueWatchingItems ?? [],
    ],
    [trending.data, airing.data, newSeason.data, continueWatchingItems]
  );

  useEffect(() => {
    onRowCountsChange(rows.map((r) => r.length));
  }, [rows, onRowCountsChange]);

  useEffect(() => {
    onRegisterEnterAction(() => {
      const targetRow = rows[vimRow];
      const item = targetRow?.[vimCol];
      if (item) {
        onOpenDetails(item.id);
      } else if (heroData) {
        onOpenDetails(heroData.id);
      }
    });
  }, [rows, vimRow, vimCol, heroData, onOpenDetails, onRegisterEnterAction]);

  return (
    <div className="pb-10">
      {/* HERO SECTION (Yellow home page accent rule) */}
      {heroLoading ? (
        <SkeletonHero />
      ) : heroError ? (
        <div className="p-6">
          <TerminalError message={heroError} onRetry={() => void loadHero()} />
        </div>
      ) : heroData ? (
        <section className="relative w-full min-h-[380px] border-b border-gb-yellow/50 overflow-hidden bg-gb-bg0-h group">
          {/* Backdrop Image */}
          <img
            src={heroData.bannerUrl}
            alt={heroData.title}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center gruvbox-media"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 gruvbox-tint-overlay pointer-events-none"
          />
          {/* Subtle scanlines */}
          <div
            aria-hidden="true"
            className="absolute inset-0 hero-scanlines pointer-events-none"
          />
          {/* Scrim fading seamlessly into bg0_h */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, #1d2021 0%, rgba(29,32,33,0.92) 38%, rgba(29,32,33,0.58) 72%, rgba(29,32,33,0.35) 100%), linear-gradient(180deg, rgba(29,32,33,0.18) 0%, rgba(29,32,33,0.55) 60%, #1d2021 100%)',
            }}
          />

          {/* Hero Foreground Content */}
          <div className="relative z-10 max-w-4xl px-8 py-10 flex flex-col justify-end min-h-[380px] gap-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
              <span className="text-gb-yellow font-semibold">▌ featured</span>
              {heroData.status === 'AIRING' ? (
                <span className="px-1.5 py-0.5 bg-gb-bg0-h/90 border border-gb-green text-gb-green font-semibold rounded-[2px]">
                  AIRING
                </span>
              ) : (
                <span className="px-1.5 py-0.5 bg-gb-bg0-h/90 border border-gb-green text-gb-green font-semibold rounded-[2px]">
                  NEW
                </span>
              )}
              <span className="text-gb-bg4" aria-hidden="true">
                │
              </span>
              <span className="flex items-center gap-1 text-gb-orange font-bold">
                <Icon name="star" size="inline" />
                <span>{heroData.score.toFixed(1)}</span>
              </span>
              <span className="text-gb-bg4" aria-hidden="true">
                │
              </span>
              <span className="text-gb-fg3">{heroData.studio}</span>
              <span className="text-gb-bg4" aria-hidden="true">
                │
              </span>
              <span className="text-gb-fg3">
                {heroData.season} {heroData.year}
              </span>
              <span className="text-gb-bg4" aria-hidden="true">
                │
              </span>
              <span className="text-gb-aqua">
                {heroData.episodesAired}/{heroData.episodesTotal} ep
              </span>
            </div>

            <div className="space-y-1">
              <h1 className="text-3xl lg:text-4xl font-bold text-gb-fg0 tracking-tight text-balance">
                {heroData.title}
              </h1>
              <p className="text-xs text-gb-fg4">{heroData.romajiTitle}</p>
            </div>

            {/* Bracketed genre text */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {heroData.genres.map((genre) => (
                <span key={genre} className={getGenreAccentClass(genre)}>
                  [{genre}]
                </span>
              ))}
            </div>

            {/* Synopsis in readable serif */}
            <p className="font-serif text-[15px] leading-relaxed text-gb-fg2 max-w-2xl line-clamp-3">
              {heroData.synopsis}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onQuickPlay(heroData.id, 1)}
                className="group flex items-center gap-2 px-4 py-2 text-xs font-bold bg-gb-yellow text-gb-bg0 hover:bg-gb-fg0 rounded-[2px] cursor-pointer whitespace-nowrap"
              >
                <Icon name="play" size="nav" inverted />
                <span>[ Play ]</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenDetails(heroData.id)}
                className="px-4 py-2 text-xs font-medium bg-gb-bg0/90 border border-gb-aqua/60 text-gb-aqua hover:border-gb-aqua hover:bg-gb-bg1 rounded-[2px] cursor-pointer whitespace-nowrap"
              >
                [ Details ]
              </button>
              <button
                type="button"
                disabled={rerolling}
                onClick={() => void loadHero(heroData.id)}
                className="group flex items-center gap-2 px-4 py-2 text-xs font-medium bg-gb-bg0/90 border border-gb-bg2 text-gb-fg2 hover:border-gb-orange hover:text-gb-orange rounded-[2px] cursor-pointer whitespace-nowrap disabled:opacity-50"
              >
                <Icon name="reroll" size="nav" />
                <span>{rerolling ? '[ rolling... ]' : '[ Re-roll ]'}</span>
              </button>
            </div>
          </div>
        </section>
      ) : null}

      {/* HORIZONTAL ROWS */}
      <div className="px-8 pt-7 space-y-8">
        <MediaRow
          title="── Trending ──"
          items={trending.data}
          loading={trending.loading}
          error={trending.error}
          onRetry={trending.reload}
          onSelect={(anime) => onOpenDetails(anime.id)}
          isActiveRow={vimRow === 0}
          selectedColIndex={vimRow === 0 ? vimCol : -1}
        />

        <MediaRow
          title="[ Airing Now ]"
          items={airing.data}
          loading={airing.loading}
          error={airing.error}
          onRetry={airing.reload}
          onSelect={(anime) => onOpenDetails(anime.id)}
          isActiveRow={vimRow === 1}
          selectedColIndex={vimRow === 1 ? vimCol : -1}
        />

        <MediaRow
          title="── New This Season ──"
          items={newSeason.data}
          loading={newSeason.loading}
          error={newSeason.error}
          onRetry={newSeason.reload}
          onSelect={(anime) => onOpenDetails(anime.id)}
          isActiveRow={vimRow === 2}
          selectedColIndex={vimRow === 2 ? vimCol : -1}
        />

        <MediaRow
          title="[ Continue Watching ]"
          items={continueWatchingItems}
          loading={history.loading}
          error={history.error}
          onRetry={history.reload}
          onSelect={(anime) =>
            anime.progressEpisode
              ? onQuickPlay(anime.id, anime.progressEpisode)
              : onOpenDetails(anime.id)
          }
          showProgress
          isActiveRow={vimRow === 3}
          selectedColIndex={vimRow === 3 ? vimCol : -1}
          emptyLabel="-- nothing watched yet --"
        />
      </div>
    </div>
  );
}
