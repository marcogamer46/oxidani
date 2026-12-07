import {PageId} from '../types';
import {Icon, IconName} from './Icon';

interface TopBarProps {
  page: PageId;
  animeId?: string;
  onBack?: () => void;
  onOpenSearch: () => void;
  onOpenCommand: () => void;
  onOpenHelp: () => void;
}

const PAGE_META: Record<
  PageId,
  {title: string; icon: IconName; ruleClass: string; textClass: string}
> = {
  home: {
    title: 'Home',
    icon: 'home',
    ruleClass: 'border-gb-yellow',
    textClass: 'text-gb-yellow',
  },
  search: {
    title: 'Search Catalog',
    icon: 'search',
    ruleClass: 'border-gb-aqua',
    textClass: 'text-gb-aqua',
  },
  history: {
    title: 'Watch History',
    icon: 'history',
    ruleClass: 'border-gb-blue',
    textClass: 'text-gb-blue',
  },
  settings: {
    title: 'Settings',
    icon: 'settings',
    ruleClass: 'border-gb-purple',
    textClass: 'text-gb-purple',
  },
  details: {
    title: 'Details',
    icon: 'quality',
    ruleClass: 'border-gb-orange',
    textClass: 'text-gb-orange',
  },
};

export function TopBar({
  page,
  animeId,
  onBack,
  onOpenSearch,
  onOpenCommand,
  onOpenHelp,
}: TopBarProps) {
  const meta = PAGE_META[page];

  return (
    <header className="h-9 shrink-0 bg-gb-bg0-h border-b border-gb-bg2 px-6 flex items-center justify-between gap-4 select-none">
      {/* Left: Page title with per-page accent rule */}
      <div className="flex items-center gap-2.5 min-w-0">
        {page === 'details' && onBack && (
          <button
            type="button"
            onClick={onBack}
            className="group flex items-center gap-1.5 text-xs text-gb-fg2 hover:text-gb-yellow cursor-pointer whitespace-nowrap shrink-0"
          >
            <Icon name="back" size="inline" />
            <span>Back</span>
          </button>
        )}
        <span
          className={`flex items-center gap-2 text-xs font-semibold border-b-2 py-1 whitespace-nowrap truncate ${meta.ruleClass} ${meta.textClass}`}
        >
          <Icon name={meta.icon} size="inline" />
          <span className="text-gb-fg0">
            {page === 'details' && animeId ? `Details / ${animeId}` : meta.title}
          </span>
        </span>
      </div>

      {/* Right: Fully visible quick controls */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={onOpenSearch}
          className="group flex items-center gap-1.5 text-xs text-gb-fg2 hover:text-gb-yellow cursor-pointer whitespace-nowrap"
        >
          <Icon name="search" size="inline" />
          <span>Search</span>
        </button>

        <span className="text-gb-bg3 text-xs" aria-hidden="true">
          │
        </span>

        <button
          type="button"
          onClick={onOpenCommand}
          className="group flex items-center gap-1.5 text-xs text-gb-fg2 hover:text-gb-aqua cursor-pointer whitespace-nowrap"
        >
          <Icon name="command" size="inline" />
          <span>Command</span>
        </button>

        <span className="text-gb-bg3 text-xs" aria-hidden="true">
          │
        </span>

        <button
          type="button"
          onClick={onOpenHelp}
          className="group flex items-center gap-1.5 text-xs text-gb-fg2 hover:text-gb-fg0 cursor-pointer whitespace-nowrap"
        >
          <Icon name="keybinds" size="inline" />
          <span>Keybinds</span>
        </button>
      </div>
    </header>
  );
}
