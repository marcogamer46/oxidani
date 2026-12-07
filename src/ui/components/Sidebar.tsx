import {PageId} from '../types';
import {Icon, IconName} from './Icon';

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
  icon: IconName;
  markerColor: string;
  shortcut: string;
}

const NAV_ITEMS: NavEntry[] = [
  {id: 'home', label: 'Home', icon: 'home', markerColor: 'text-gb-yellow', shortcut: ':home'},
  {id: 'search', label: 'Search', icon: 'search', markerColor: 'text-gb-aqua', shortcut: '/'},
  {id: 'history', label: 'History', icon: 'history', markerColor: 'text-gb-blue', shortcut: ':history'},
  {id: 'settings', label: 'Settings', icon: 'settings', markerColor: 'text-gb-purple', shortcut: ':settings'},
];

function PixelLogoMark() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="inline-block align-middle shrink-0"
    >
      <rect x="2" y="2" width="4" height="4" fill="#fabd2f" />
      <rect x="10" y="2" width="4" height="4" fill="#fabd2f" />
      <rect x="2" y="6" width="4" height="4" fill="#fe8019" />
      <rect x="6" y="6" width="4" height="4" fill="#fabd2f" />
      <rect x="10" y="6" width="4" height="4" fill="#fe8019" />
      <rect x="2" y="10" width="4" height="4" fill="#fabd2f" />
      <rect x="10" y="10" width="4" height="4" fill="#fabd2f" />
    </svg>
  );
}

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
        {/* Wordmark Header (aligned with 36px TopBar height) */}
        <div className="h-9 px-3 border-b border-gb-bg2 flex items-center justify-between">
          {collapsed ? (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              title="Oxidani — Home"
              className="w-full flex items-center justify-center cursor-pointer"
            >
              <PixelLogoMark />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 text-left cursor-pointer group"
            >
              <PixelLogoMark />
              <span className="text-gb-fg0 font-bold text-sm tracking-wider whitespace-nowrap">
                OXIDANI
              </span>
            </button>
          )}
        </div>

        {/* Directory label */}
        {!collapsed && (
          <div className="px-3 pt-4 pb-1.5 text-xs text-gb-gray flex items-center justify-between">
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
                className={`group w-full flex items-center justify-between px-2.5 py-2 rounded-[3px] text-xs transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-gb-yellow text-gb-bg0 font-semibold'
                    : 'text-gb-fg2 hover:bg-gb-bg1 hover:text-gb-fg0'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  {!collapsed && (
                    <span
                      aria-hidden="true"
                      className={`font-bold leading-none ${
                        isActive ? 'text-gb-bg0' : item.markerColor
                      }`}
                    >
                      {isActive ? '▌' : '│'}
                    </span>
                  )}
                  <Icon
                    name={item.icon}
                    size="nav"
                    inverted={isActive}
                    className={collapsed ? 'mx-auto' : ''}
                  />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </span>

                {!collapsed && (
                  <span
                    className={`text-xs ${
                      isActive ? 'text-gb-bg0/80' : 'text-gb-gray'
                    }`}
                  >
                    {item.shortcut}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Quick Commands inside tmux pane */}
        {!collapsed && (
          <div className="mt-6 px-3">
            <div className="border-t border-dotted border-gb-bg2 pt-4 flex flex-col gap-1.5">
              <span className="text-xs text-gb-aqua">── commands ──</span>
              <button
                type="button"
                onClick={onOpenCommand}
                className="group flex items-center justify-between px-2 py-1.5 text-xs text-gb-fg3 hover:bg-gb-bg1 hover:text-gb-fg0 rounded-[3px] cursor-pointer whitespace-nowrap"
              >
                <span className="flex items-center gap-2">
                  <Icon name="command" size="nav" />
                  <span>Command</span>
                </span>
                <span className="text-xs text-gb-yellow">:</span>
              </button>
              <button
                type="button"
                onClick={onOpenHelp}
                className="group flex items-center justify-between px-2 py-1.5 text-xs text-gb-fg3 hover:bg-gb-bg1 hover:text-gb-fg0 rounded-[3px] cursor-pointer whitespace-nowrap"
              >
                <span className="flex items-center gap-2">
                  <Icon name="keybinds" size="nav" />
                  <span>Keybinds</span>
                </span>
                <span className="text-xs text-gb-aqua">?</span>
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
            className="group w-full py-2 flex items-center justify-center hover:bg-gb-bg1 rounded-[3px] cursor-pointer"
          >
            <Icon name="keybinds" size="nav" />
          </button>
        )}
        <button
          type="button"
          onClick={onToggleCollapse}
          title={collapsed ? 'Expand sidebar ([)' : 'Collapse sidebar ([)'}
          className="group w-full px-2.5 py-2 flex items-center justify-between text-xs text-gb-fg4 hover:bg-gb-bg1 hover:text-gb-fg0 rounded-[3px] cursor-pointer whitespace-nowrap"
        >
          {collapsed ? (
            <Icon name="expand" size="nav" className="mx-auto" />
          ) : (
            <>
              <span className="flex items-center gap-2">
                <Icon name="collapse" size="nav" />
                <span>Collapse</span>
              </span>
              <span className="text-xs text-gb-gray">[</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
