import {useEffect, useMemo, useRef, useState} from 'react';
import {AVAILABLE_GENRES, AVAILABLE_YEARS, searchAnime} from '../api';
import {AnimeCard} from '../components/AnimeCard';
import {Dropdown, DropdownOption} from '../components/Dropdown';
import {Icon} from '../components/Icon';
import {SkeletonGrid, TerminalEmpty, TerminalError} from '../components/Skeletons';
import {useAsyncData} from '../hooks/useAsyncData';
import {AnimeStatus, AnimeSummary} from '../types';

interface SearchPageProps {
  onOpenDetails: (id: string) => void;
  focusSearchTick: number;
  onSearchFocusChange: (focused: boolean) => void;
  selectedIndex: number;
  onItemCountChange: (count: number) => void;
  onRegisterEnterAction: (fn: () => void) => void;
}

export function SearchPage({
  onOpenDetails,
  focusSearchTick,
  onSearchFocusChange,
  selectedIndex,
  onItemCountChange,
  onRegisterEnterAction,
}: SearchPageProps) {
  const [rawQuery, setRawQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [genre, setGenre] = useState<string>('all');
  const [year, setYear] = useState<number | 'all'>('all');
  const [status, setStatus] = useState<AnimeStatus | 'all'>('all');
  const [inputFocused, setInputFocused] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const id = setTimeout(() => {
      setDebouncedQuery(rawQuery);
    }, 300);
    return () => clearTimeout(id);
  }, [rawQuery]);

  useEffect(() => {
    if (focusSearchTick > 0) {
      inputRef.current?.focus();
    }
  }, [focusSearchTick]);

  const results = useAsyncData<AnimeSummary[]>(
    () => searchAnime(debouncedQuery, {genre, year, status}),
    [debouncedQuery, genre, year, status]
  );

  useEffect(() => {
    onItemCountChange(results.data?.length ?? 0);
  }, [results.data, onItemCountChange]);

  useEffect(() => {
    onRegisterEnterAction(() => {
      const item = results.data?.[selectedIndex];
      if (item) {
        onOpenDetails(item.id);
      }
    });
  }, [results.data, selectedIndex, onOpenDetails, onRegisterEnterAction]);

  const yearOptions: DropdownOption<number | 'all'>[] = useMemo(
    () => [
      {value: 'all', label: 'All Years'},
      ...AVAILABLE_YEARS.map((y) => ({value: y, label: String(y)})),
    ],
    []
  );

  const statusOptions: DropdownOption<AnimeStatus | 'all'>[] = useMemo(
    () => [
      {value: 'all', label: 'All Status'},
      {value: 'AIRING', label: 'Airing'},
      {value: 'FINISHED', label: 'Finished'},
    ],
    []
  );

  const resetFilters = () => {
    setRawQuery('');
    setDebouncedQuery('');
    setGenre('all');
    setYear('all');
    setStatus('all');
  };

  return (
    <div className="min-h-full pb-10">
      {/* Sticky Command-Line Search Header (Aqua search page accent rule) */}
      <div className="sticky top-0 z-20 bg-gb-bg0-h border-b border-gb-aqua/50 px-8 pt-5 pb-4 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-sm font-semibold text-gb-aqua">── Search Catalog ──</h1>
          {results.data && !results.loading && (
            <span className="text-xs text-gb-fg4">
              {results.data.length} {results.data.length === 1 ? 'entry' : 'entries'}
            </span>
          )}
        </div>

        {/* Command line prompt input */}
        <div
          onClick={() => inputRef.current?.focus()}
          className={`flex items-center gap-2.5 bg-gb-bg0 px-3.5 py-2.5 rounded-[3px] cursor-text border ${
            inputFocused ? 'border-gb-yellow' : 'border-gb-bg2'
          }`}
        >
          <Icon name="search" size="nav" />
          <span className="text-gb-yellow font-bold text-sm select-none">/</span>
          <div className="relative flex-1 flex items-center min-w-0">
            <input
              ref={inputRef}
              type="text"
              value={rawQuery}
              onChange={(e) => setRawQuery(e.target.value)}
              onFocus={() => {
                setInputFocused(true);
                onSearchFocusChange(true);
              }}
              onBlur={() => {
                setInputFocused(false);
                onSearchFocusChange(false);
              }}
              placeholder="filter by title, studio, genre, or tag..."
              aria-label="Search anime"
              className="w-full bg-transparent text-sm text-gb-fg0 placeholder:text-gb-gray focus:outline-none"
            />
            {!rawQuery && (
              <span
                aria-hidden="true"
                className="w-2 h-4 bg-gb-yellow cursor-blink shrink-0 ml-1"
              />
            )}
          </div>
          {rawQuery && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setRawQuery('');
                inputRef.current?.focus();
              }}
              className="group flex items-center gap-1 text-xs text-gb-red hover:text-gb-fg0 cursor-pointer px-1"
            >
              <Icon name="close" size="inline" />
              <span>clear</span>
            </button>
          )}
        </div>

        {/* Interactive Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Genre buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-gb-fg4 mr-1">genre:</span>
            <button
              type="button"
              onClick={() => setGenre('all')}
              className={`px-2 py-1 text-xs rounded-[2px] cursor-pointer whitespace-nowrap ${
                genre === 'all'
                  ? 'bg-gb-yellow text-gb-bg0 font-semibold'
                  : 'bg-gb-bg1 text-gb-fg3 border border-gb-bg2 hover:text-gb-fg0'
              }`}
            >
              All
            </button>
            {AVAILABLE_GENRES.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGenre(genre === g ? 'all' : g)}
                className={`px-2 py-1 text-xs rounded-[2px] cursor-pointer whitespace-nowrap ${
                  genre === g
                    ? 'bg-gb-yellow text-gb-bg0 font-semibold'
                    : 'bg-gb-bg1 text-gb-fg3 border border-gb-bg2 hover:text-gb-fg0'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          {/* Custom Year & Status dropdowns */}
          <div className="flex items-center gap-3">
            <Dropdown
              label="year:"
              value={year}
              options={yearOptions}
              onChange={(val) => setYear(val)}
            />
            <Dropdown
              label="status:"
              value={status}
              options={statusOptions}
              onChange={(val) => setStatus(val)}
            />
          </div>
        </div>
      </div>

      {/* Results Grid */}
      <div className="px-8 pt-6">
        {results.loading ? (
          <SkeletonGrid count={10} />
        ) : results.error ? (
          <TerminalError message={results.error} onRetry={results.reload} />
        ) : !results.data || results.data.length === 0 ? (
          <TerminalEmpty
            label="-- no results --"
            hint={`No entries matched "${rawQuery || 'active filters'}".`}
            actionLabel="[ Reset Filters ]"
            onAction={resetFilters}
          />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {results.data.map((anime, idx) => (
              <AnimeCard
                key={anime.id}
                anime={anime}
                selected={idx === selectedIndex}
                onSelect={(item) => onOpenDetails(item.id)}
                cardRef={(el) => {
                  if (el && idx === selectedIndex) {
                    el.scrollIntoView({block: 'nearest', behavior: 'smooth'});
                  }
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
