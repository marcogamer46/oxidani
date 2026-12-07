import {useClock} from '../hooks/useClock';
import {ToastMessage, VimMode} from '../types';
import {Icon} from './Icon';

interface StatuslineProps {
  mode: VimMode;
  path: string;
  toast: ToastMessage | null;
  onDismissToast: () => void;
  onOpenHelp: () => void;
  onOpenCommand: () => void;
}

const MODE_CLASSES: Record<VimMode, string> = {
  NORMAL: 'bg-gb-yellow text-gb-bg0',
  SEARCH: 'bg-gb-aqua text-gb-bg0',
  COMMAND: 'bg-gb-orange text-gb-bg0',
  PLAYING: 'bg-gb-green text-gb-bg0',
};

export function Statusline({
  mode,
  path,
  toast,
  onDismissToast,
  onOpenHelp,
  onOpenCommand,
}: StatuslineProps) {
  const clock = useClock();

  return (
    <footer
      aria-label="Vim statusline"
      className="h-8 shrink-0 bg-gb-bg0 border-t border-gb-bg2 flex items-center justify-between text-xs select-none overflow-hidden"
    >
      {/* Left: Mode Pill + Path */}
      <div className="flex items-center h-full min-w-0">
        <span
          className={`h-full px-3 flex items-center font-bold tracking-wider whitespace-nowrap shrink-0 ${MODE_CLASSES[mode]}`}
        >
          {mode}
        </span>
        <span className="px-2.5 text-gb-bg4 shrink-0" aria-hidden="true">
          ▌
        </span>
        <span className="text-gb-fg2 truncate pr-3">{path}</span>
      </div>

      {/* Center: Statusline Toast / Message */}
      {toast && (
        <button
          type="button"
          onClick={onDismissToast}
          title="Click to dismiss"
          className={`group px-3 h-full flex items-center gap-2 text-xs truncate max-w-md cursor-pointer border-x border-gb-bg2 ${
            toast.kind === 'error'
              ? 'bg-gb-red-faded/20 text-gb-red'
              : toast.kind === 'success'
                ? 'bg-gb-green-faded/20 text-gb-green'
                : 'bg-gb-bg1 text-gb-fg1'
          }`}
        >
          <Icon
            name={toast.kind === 'error' ? 'error' : toast.kind === 'success' ? 'check' : 'command'}
            size="inline"
          />
          <span className="truncate">{toast.text}</span>
        </button>
      )}

      {/* Right: Keybind hints, clock, version */}
      <div className="flex items-center h-full shrink-0">
        <div className="hidden lg:flex items-center gap-3 px-3 text-xs text-gb-fg4 border-r border-gb-bg2 h-full">
          <span>j/k/h/l:move</span>
          <button
            type="button"
            onClick={onOpenCommand}
            className="group flex items-center gap-1 hover:text-gb-aqua cursor-pointer"
          >
            <Icon name="command" size="inline" />
            <span>:cmd</span>
          </button>
          <button
            type="button"
            onClick={onOpenHelp}
            className="group flex items-center gap-1 hover:text-gb-fg0 cursor-pointer"
          >
            <Icon name="keybinds" size="inline" />
            <span>?:help</span>
          </button>
        </div>
        <span className="px-3 text-gb-fg3 border-r border-gb-bg2 h-full flex items-center">
          {clock}
        </span>
        <span className="px-3 bg-gb-bg1 text-gb-fg1 h-full flex items-center font-medium">
          oxidani v0.1
        </span>
      </div>
    </footer>
  );
}
