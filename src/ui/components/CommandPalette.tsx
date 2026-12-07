import {useEffect, useMemo, useRef, useState} from 'react';
import {Icon} from './Icon';

export interface PaletteCommand {
  cmd: string;
  description: string;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  commands: PaletteCommand[];
  onClose: () => void;
  onUnknownCommand: (raw: string) => void;
}

export function CommandPalette({
  open,
  commands,
  onClose,
  onUnknownCommand,
}: CommandPaletteProps) {
  const [input, setInput] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setInput('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  const filtered = useMemo(() => {
    const clean = input.trim().toLowerCase().replace(/^:/, '');
    if (!clean) return commands;
    return commands.filter(
      (c) =>
        c.cmd.toLowerCase().includes(clean) ||
        c.description.toLowerCase().includes(clean)
    );
  }, [input, commands]);

  useEffect(() => {
    setActiveIndex(0);
  }, [filtered.length]);

  if (!open) return null;

  const execute = (cmd?: PaletteCommand) => {
    if (cmd) {
      onClose();
      cmd.action();
      return;
    }
    const raw = input.trim().replace(/^:/, '');
    const exact = commands.find((c) => c.cmd.slice(1) === raw);
    onClose();
    if (exact) {
      exact.action();
    } else if (raw) {
      onUnknownCommand(raw);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === 'ArrowDown' || (e.ctrlKey && e.key === 'n')) {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((i) => (i + 1) % filtered.length);
      }
      return;
    }
    if (e.key === 'ArrowUp' || (e.ctrlKey && e.key === 'p')) {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);
      }
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      if (filtered[activeIndex]) {
        setInput(filtered[activeIndex].cmd.slice(1));
      }
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      execute(filtered[activeIndex]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-gb-bg0-h/75 flex items-start justify-center pt-24 px-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-gb-bg0 border border-gb-yellow rounded-[3px] overflow-hidden"
      >
        <div className="px-3.5 py-2 border-b border-gb-bg2 flex items-center justify-between text-xs text-gb-aqua">
          <span className="flex items-center gap-1.5">
            <Icon name="command" size="inline" />
            <span>── command palette ──</span>
          </span>
          <span className="text-gb-fg4">Tab:complete · Enter:run · Esc:close</span>
        </div>

        <div className="flex items-center gap-2 px-3.5 py-3 border-b border-gb-bg2 bg-gb-bg0-h">
          <span className="text-gb-orange font-bold text-sm">:</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="home | search | history | settings | reroll | quit"
            className="w-full bg-transparent text-sm text-gb-fg0 placeholder:text-gb-gray focus:outline-none"
          />
        </div>

        <div className="max-h-64 overflow-y-auto divide-y divide-gb-bg2">
          {filtered.length === 0 ? (
            <div className="px-4 py-6 text-xs text-gb-red text-center">
              E492: Not an editor command: :{input}
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.cmd}
                  type="button"
                  onClick={() => execute(item)}
                  className={`w-full px-4 py-2.5 flex items-center justify-between text-xs text-left cursor-pointer ${
                    isActive
                      ? 'bg-gb-yellow text-gb-bg0 font-semibold'
                      : 'text-gb-fg1 hover:bg-gb-bg1'
                  }`}
                >
                  <span>{item.cmd}</span>
                  <span className={isActive ? 'text-gb-bg0/80' : 'text-gb-fg4'}>
                    {item.description}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
