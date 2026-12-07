import {PageId} from '../types';

interface SidebarProps {
  activePage: PageId;
  collapsed: boolean;
  onNavigate: (page: PageId) => void;
  onToggleCollapse: () => void;
  onOpenHelp: () => void;
  onOpenCommand: () => void;
}

interface NavEntry {
  id: PageId;
  label: string;
  glyph: string;
  treePrefix: string;
  shortcut: string;
}

const NAV_ITEMS: NavEntry[] = [
  {id: 'home', label: 'Home', glyph: '~', treePrefix: '├─', shortcut: ':home'},
  {id: 'search', label: 'Search', glyph: '/', treePrefix: '├─', shortcut: '/'},
  {id: 'history', label: 'History', glyph: '@', treePrefix: '├─', shortcut: ':history'},
  {id: 'settings', label: 'Settings', glyph: '*', treePrefix: '└─', shortcut: ':settings'},
];

export function Sidebar({
  activePage,
  collapsed,
  onNavigate,
  onToggleCollapse,
  onOpenHelp,
  onOpenCommand,
}: SidebarProps) {
  const effectivePage = activePage === 'details' ? 'home' : activePage;

  return (
    <aside
      aria-label="Primary navigation"
      className={`shrink-0 bg-gb-bg0 border-r border-gb-bg2 flex flex-col justify-between select-none transition-[width] duration-150 ${
        collapsed ? 'w-14' : 'w-56'
      }`}
    >
      <div>
        {/* Wordmark Header */}
        <div className="h-14 px-3 border-b border-gb-bg2 flex items-center justify-between">
          {collapsed ? (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              title="Oxidani — Home"
              className="w-full flex items-center justify-center text-sm font-bold tracking-tight text-gb-yellow hover:text-gb-fg0 cursor-pointer"
            >
              OX
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 text-left cursor-pointer group"
            >
              <span className="text-gb-yellow font-bold text-sm leading-none">▌</span>
              <span className="text-gb-fg0 font-bold text-sm tracking-wider whitespace-nowrap">
                OXIDANI
              </span>
              <span className="text-gb-gray text-[11px] font-normal whitespace-nowrap">
                [tty0]
              </span>
            </button>
          )}
        </div>

        {/* File-tree / tmux pane directory header */}
        {!collapsed && (
          <div className="px-3 pt-4 pb-1.5 text-[11px] text-gb-gray flex items-center justify-between">
            <span>~/library</span>
            <span>[rw]</span>
          </div>
        )}

        {/* Navigation Links */}
        <nav className={`flex flex-col gap-1 ${collapsed ? 'px-1.5 pt-3' : 'px-2 pt-1'}`}>
          {NAV_ITEMS.map((item) => {
            const isActive = effectivePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                title={collapsed ? `${item.label} (${item.shortcut})` : undefined}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center justify-between px-2.5 py-2 rounded-[3px] text-xs transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-gb-yellow text-gb-bg0 font-semibold'
                    : 'text-gb-fg2 hover:bg-gb-bg1 hover:text-gb-fg0'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  {!collapsed && (
                    <span
                      aria-hidden="true"
                      className={isActive ? 'text-gb-bg0/80' : 'text-gb-bg4'}
                    >
                      {item.treePrefix}
                    </span>
                  )}
                  <span
                    aria-hidden="true"
                    className={`font-bold ${
                      isActive ? 'text-gb-bg0' : 'text-gb-aqua'
                    } ${collapsed ? 'mx-auto' : ''}`}
                  >
                    {item.glyph}
                  </span>
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </span>

                {!collapsed && (
                  <span
                    className={`text-[10px] ${
                      isActive ? 'text-gb-bg0/75' : 'text-gb-gray'
                    }`}
                  >
                    {item.shortcut}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Quick Actions inside tmux pane */}
        {!collapsed && (
          <div className="mt-6 px-3">
            <div className="border-t border-dotted border-gb-bg2 pt-4 flex flex-col gap-1.5">
              <span className="text-[11px] text-gb-gray">── commands ──</span>
              <button
                type="button"
                onClick={onOpenCommand}
                className="flex items-center justify-between px-2 py-1.5 text-xs text-gb-fg3 hover:bg-gb-bg1 hover:text-gb-fg0 rounded-[3px] cursor-pointer whitespace-nowrap"
              >
                <span>: Command</span>
                <span className="text-[10px] text-gb-yellow">:</span>
              </button>
              <button
                type="button"
                onClick={onOpenHelp}
                className="flex items-center justify-between px-2 py-1.5 text-xs text-gb-fg3 hover:bg-gb-bg1 hover:text-gb-fg0 rounded-[3px] cursor-pointer whitespace-nowrap"
              >
                <span>? Keybinds</span>
                <span className="text-[10px] text-gb-aqua">?</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer Collapse Control */}
      <div className="p-2 border-t border-gb-bg2 flex flex-col gap-1">
        {collapsed && (
          <button
            type="button"
            onClick={onOpenHelp}
            title="Keybinds (?)"
            className="w-full py-2 flex items-center justify-center text-xs text-gb-fg3 hover:bg-gb-bg1 hover:text-gb-yellow rounded-[3px] cursor-pointer"
          >
            ?
          </button>
        )}
        <button
          type="button"
          onClick={onToggleCollapse}
          title={collapsed ? 'Expand sidebar ([)' : 'Collapse sidebar ([)'}
          className="w-full px-2.5 py-2 flex items-center justify-between text-xs text-gb-fg4 hover:bg-gb-bg1 hover:text-gb-fg0 rounded-[3px] cursor-pointer whitespace-nowrap"
        >
          {collapsed ? (
            <span className="mx-auto">»</span>
          ) : (
            <>
              <span>« collapse</span>
              <span className="text-[10px] text-gb-gray">[</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
