import {useCallback, useMemo, useRef, useState} from 'react';
import {getSettings, play} from './api';
import {CommandPalette, PaletteCommand} from './components/CommandPalette';
import {HelpOverlay} from './components/HelpOverlay';
import {PlaybackOverlay} from './components/PlaybackOverlay';
import {Sidebar} from './components/Sidebar';
import {Statusline} from './components/Statusline';
import {TopBar} from './components/TopBar';
import {useVimNavigation} from './hooks/useVimNavigation';
import {DetailsPage} from './pages/DetailsPage';
import {HistoryPage} from './pages/HistoryPage';
import {HomePage} from './pages/HomePage';
import {SearchPage} from './pages/SearchPage';
import {SettingsPage} from './pages/SettingsPage';
import {
  AudioMode,
  PageId,
  PlayResult,
  ToastMessage,
  VideoQuality,
  VimMode,
} from './types';

export default function App() {
  const [page, setPage] = useState<PageId>('home');
  const [historyStack, setHistoryStack] = useState<PageId[]>([]);
  const [selectedAnimeId, setSelectedAnimeId] = useState<string>('iron-horizon');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);

  const [commandOpen, setCommandOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [focusSearchTick, setFocusSearchTick] = useState(0);
  const [rerollSignal, setRerollSignal] = useState(0);

  const [playSession, setPlaySession] = useState<PlayResult | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const [homeRow, setHomeRow] = useState(0);
  const [homeCol, setHomeCol] = useState(0);
  const [homeRowCounts, setHomeRowCounts] = useState<number[]>([10, 10, 10, 5]);

  const [searchIndex, setSearchIndex] = useState(0);
  const [searchCount, setSearchCount] = useState(0);

  const [historyIndex, setHistoryIndex] = useState(0);
  const [historyCount, setHistoryCount] = useState(0);

  const [detailsEpIdx, setDetailsEpIdx] = useState(0);
  const [detailsEpCount, setDetailsEpCount] = useState(0);

  const mainRef = useRef<HTMLDivElement | null>(null);
  const enterActionRef = useRef<() => void>(() => {});
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const notify = useCallback(
    (text: string, kind: 'info' | 'success' | 'error' = 'info') => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
      setToast({id: String(Date.now()), text, kind});
      toastTimerRef.current = setTimeout(() => {
        setToast(null);
      }, 4200);
    },
    []
  );

  const navigateTo = useCallback(
    (next: PageId) => {
      if (next !== page) {
        setHistoryStack((prev) => [...prev.slice(-12), page]);
        setPage(next);
        mainRef.current?.scrollTo({top: 0});
      }
    },
    [page]
  );

  const openDetails = useCallback(
    (id: string) => {
      setSelectedAnimeId(id);
      setDetailsEpIdx(0);
      setHistoryStack((prev) => [...prev.slice(-12), page]);
      setPage('details');
      mainRef.current?.scrollTo({top: 0});
    },
    [page]
  );

  const handlePlay = useCallback(
    async (
      id: string,
      episode: number,
      quality?: VideoQuality,
      mode?: AudioMode
    ) => {
      try {
        notify(`launching mpv for ep ${String(episode).padStart(2, '0')}...`, 'info');
        const settings = await getSettings();
        const res = await play(
          id,
          episode,
          quality ?? settings.defaultQuality,
          mode ?? settings.defaultMode
        );
        setPlaySession(res);
        notify(
          `playing ${res.animeTitle} ep ${String(res.episode).padStart(2, '0')} [${res.quality}/${res.mode}]`,
          'success'
        );
      } catch (err: unknown) {
        notify(
          err instanceof Error ? err.message : 'Playback initialization failed.',
          'error'
        );
      }
    },
    [notify]
  );

  const registerEnterAction = useCallback((fn: () => void) => {
    enterActionRef.current = fn;
  }, []);

  const handleMove = useCallback(
    (dir: 'up' | 'down' | 'left' | 'right') => {
      if (page === 'home') {
        if (dir === 'down') {
          setHomeRow((r) => {
            const next = Math.min(3, r + 1);
            const maxCol = Math.max(0, (homeRowCounts[next] ?? 1) - 1);
            setHomeCol((c) => Math.min(c, maxCol));
            return next;
          });
        } else if (dir === 'up') {
          setHomeRow((r) => {
            const next = Math.max(0, r - 1);
            const maxCol = Math.max(0, (homeRowCounts[next] ?? 1) - 1);
            setHomeCol((c) => Math.min(c, maxCol));
            return next;
          });
        } else if (dir === 'right') {
          const maxCol = Math.max(0, (homeRowCounts[homeRow] ?? 1) - 1);
          setHomeCol((c) => Math.min(maxCol, c + 1));
        } else if (dir === 'left') {
          setHomeCol((c) => Math.max(0, c - 1));
        }
        return;
      }

      if (page === 'search') {
        if (searchCount <= 0) return;
        const step = dir === 'down' ? 4 : dir === 'up' ? -4 : dir === 'right' ? 1 : -1;
        setSearchIndex((i) => Math.max(0, Math.min(searchCount - 1, i + step)));
        return;
      }

      if (page === 'history') {
        if (historyCount <= 0) return;
        const step = dir === 'down' ? 3 : dir === 'up' ? -3 : dir === 'right' ? 1 : -1;
        setHistoryIndex((i) => Math.max(0, Math.min(historyCount - 1, i + step)));
        return;
      }

      if (page === 'details') {
        if (detailsEpCount <= 0) return;
        if (dir === 'down') {
          setDetailsEpIdx((i) => Math.min(detailsEpCount - 1, i + 1));
        } else if (dir === 'up') {
          setDetailsEpIdx((i) => Math.max(0, i - 1));
        }
        return;
      }

      if (page === 'settings') {
        const el = mainRef.current;
        if (!el) return;
        if (dir === 'down') el.scrollBy({top: 120, behavior: 'smooth'});
        if (dir === 'up') el.scrollBy({top: -120, behavior: 'smooth'});
      }
    },
    [page, homeRow, homeRowCounts, searchCount, historyCount, detailsEpCount]
  );

  const handleEscape = useCallback(() => {
    if (playSession) {
      setPlaySession(null);
      return;
    }
    if (commandOpen) {
      setCommandOpen(false);
      return;
    }
    if (helpOpen) {
      setHelpOpen(false);
      return;
    }
    if (historyStack.length > 0) {
      const prev = historyStack[historyStack.length - 1];
      setHistoryStack((s) => s.slice(0, -1));
      setPage(prev);
    } else if (page !== 'home') {
      setPage('home');
    }
  }, [playSession, commandOpen, helpOpen, historyStack, page]);

  const handleOpenSearch = useCallback(() => {
    navigateTo('search');
    setFocusSearchTick((t) => t + 1);
  }, [navigateTo]);

  useVimNavigation({
    disabled: commandOpen || helpOpen || Boolean(playSession),
    onMove: handleMove,
    onEnter: () => enterActionRef.current(),
    onEscape: handleEscape,
    onJumpTop: () => {
      mainRef.current?.scrollTo({top: 0, behavior: 'smooth'});
      if (page === 'home') {
        setHomeRow(0);
        setHomeCol(0);
      } else if (page === 'search') {
        setSearchIndex(0);
      } else if (page === 'history') {
        setHistoryIndex(0);
      } else if (page === 'details') {
        setDetailsEpIdx(0);
      }
    },
    onJumpBottom: () => {
      const el = mainRef.current;
      if (el) {
        el.scrollTo({top: el.scrollHeight, behavior: 'smooth'});
      }
      if (page === 'home') {
        setHomeRow(3);
      } else if (page === 'search' && searchCount > 0) {
        setSearchIndex(searchCount - 1);
      } else if (page === 'history' && historyCount > 0) {
        setHistoryIndex(historyCount - 1);
      } else if (page === 'details' && detailsEpCount > 0) {
        setDetailsEpIdx(detailsEpCount - 1);
      }
    },
    onOpenSearch: handleOpenSearch,
    onOpenCommandPalette: () => setCommandOpen(true),
    onToggleHelp: () => setHelpOpen((o) => !o),
    onToggleSidebar: () => setSidebarCollapsed((c) => !c),
  });

  const paletteCommands: PaletteCommand[] = useMemo(
    () => [
      {cmd: ':home', description: 'Go to Home view', action: () => navigateTo('home')},
      {cmd: ':search', description: 'Open Search catalog', action: handleOpenSearch},
      {cmd: ':history', description: 'Open Watch History', action: () => navigateTo('history')},
      {cmd: ':settings', description: 'Open Configuration', action: () => navigateTo('settings')},
      {
        cmd: ':reroll',
        description: 'Re-roll featured hero anime',
        action: () => {
          navigateTo('home');
          setRerollSignal((s) => s + 1);
        },
      },
      {cmd: ':help', description: 'Show Vim keybindings', action: () => setHelpOpen(true)},
      {
        cmd: ':quit',
        description: 'Close active overlay / return home',
        action: () => {
          setPlaySession(null);
          setHelpOpen(false);
          setHistoryStack([]);
          setPage('home');
          notify('Returned to ~/oxidani/home.', 'info');
        },
      },
    ],
    [navigateTo, handleOpenSearch, notify]
  );

  const vimMode: VimMode = playSession
    ? 'PLAYING'
    : commandOpen
      ? 'COMMAND'
      : searchFocused
        ? 'SEARCH'
        : 'NORMAL';

  const statusPath =
    page === 'details'
      ? `~/oxidani/anime/${selectedAnimeId}`
      : `~/oxidani/${page}`;

  return (
    <div className="h-screen w-screen overflow-hidden bg-gb-bg0-h text-gb-fg1 flex flex-col">
      {/* Main Tmux Workspace: Sidebar + TopBar & Content Viewport */}
      <div className="flex-1 min-h-0 flex">
        <Sidebar
          activePage={page}
          collapsed={sidebarCollapsed}
          onNavigate={navigateTo}
          onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
          onOpenHelp={() => setHelpOpen(true)}
          onOpenCommand={() => setCommandOpen(true)}
        />

        <div className="flex-1 min-w-0 flex flex-col">
          <TopBar
            page={page}
            animeId={selectedAnimeId}
            onBack={handleEscape}
            onOpenSearch={handleOpenSearch}
            onOpenCommand={() => setCommandOpen(true)}
            onOpenHelp={() => setHelpOpen(true)}
          />

          <main ref={mainRef} className="flex-1 min-h-0 overflow-y-auto bg-gb-bg0-h">
            {page === 'home' && (
              <HomePage
                onOpenDetails={openDetails}
                onQuickPlay={(id, ep) => void handlePlay(id, ep)}
                vimRow={homeRow}
                vimCol={homeCol}
                onRowCountsChange={setHomeRowCounts}
                onRegisterEnterAction={registerEnterAction}
                rerollSignal={rerollSignal}
              />
            )}

            {page === 'search' && (
              <SearchPage
                onOpenDetails={openDetails}
                focusSearchTick={focusSearchTick}
                onSearchFocusChange={setSearchFocused}
                selectedIndex={searchIndex}
                onItemCountChange={setSearchCount}
                onRegisterEnterAction={registerEnterAction}
              />
            )}

            {page === 'details' && (
              <DetailsPage
                animeId={selectedAnimeId}
                onBack={handleEscape}
                onPlay={(id, ep, q, m) => void handlePlay(id, ep, q, m)}
                selectedEpisodeIdx={detailsEpIdx}
                onEpisodeCountChange={setDetailsEpCount}
                onRegisterEnterAction={registerEnterAction}
              />
            )}

            {page === 'history' && (
              <HistoryPage
                onOpenDetails={openDetails}
                onResume={(id, ep, q, m) => void handlePlay(id, ep, q, m)}
                onBrowseHome={() => navigateTo('home')}
                selectedIndex={historyIndex}
                onItemCountChange={setHistoryCount}
                onRegisterEnterAction={registerEnterAction}
              />
            )}

            {page === 'settings' && <SettingsPage onNotify={notify} />}
          </main>
        </div>
      </div>

      {/* Bottom Vim / Tmux Powerline Statusline */}
      <Statusline
        mode={vimMode}
        path={statusPath}
        toast={toast}
        onDismissToast={() => setToast(null)}
        onOpenHelp={() => setHelpOpen(true)}
        onOpenCommand={() => setCommandOpen(true)}
      />

      {/* Overlays */}
      <CommandPalette
        open={commandOpen}
        commands={paletteCommands}
        onClose={() => setCommandOpen(false)}
        onUnknownCommand={(raw) =>
          notify(`E492: Not an editor command: :${raw}`, 'error')
        }
      />

      <HelpOverlay open={helpOpen} onClose={() => setHelpOpen(false)} />

      <PlaybackOverlay
        session={playSession}
        onClose={() => setPlaySession(null)}
      />
    </div>
  );
}
