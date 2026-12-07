import {useEffect, useRef} from 'react';

interface VimNavOptions {
  disabled: boolean;
  onMove: (dir: 'up' | 'down' | 'left' | 'right') => void;
  onEnter: () => void;
  onEscape: () => void;
  onJumpTop: () => void;
  onJumpBottom: () => void;
  onOpenSearch: () => void;
  onOpenCommandPalette: () => void;
  onToggleHelp: () => void;
  onToggleSidebar: () => void;
}

export function useVimNavigation({
  disabled,
  onMove,
  onEnter,
  onEscape,
  onJumpTop,
  onJumpBottom,
  onOpenSearch,
  onOpenCommandPalette,
  onToggleHelp,
  onToggleSidebar,
}: VimNavOptions): void {
  const lastGTime = useRef<number>(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;

      if (e.key === 'Escape') {
        e.preventDefault();
        if (isInput && target instanceof HTMLElement) {
          target.blur();
        }
        onEscape();
        return;
      }

      if (disabled || isInput) {
        return;
      }

      if (e.metaKey || e.ctrlKey || e.altKey) {
        return;
      }

      switch (e.key) {
        case 'j':
        case 'ArrowDown':
          e.preventDefault();
          onMove('down');
          break;
        case 'k':
        case 'ArrowUp':
          e.preventDefault();
          onMove('up');
          break;
        case 'h':
        case 'ArrowLeft':
          e.preventDefault();
          onMove('left');
          break;
        case 'l':
        case 'ArrowRight':
          e.preventDefault();
          onMove('right');
          break;
        case 'g': {
          const now = Date.now();
          if (now - lastGTime.current < 450) {
            e.preventDefault();
            lastGTime.current = 0;
            onJumpTop();
          } else {
            lastGTime.current = now;
          }
          break;
        }
        case 'G':
          e.preventDefault();
          onJumpBottom();
          break;
        case '/':
          e.preventDefault();
          onOpenSearch();
          break;
        case ':':
          e.preventDefault();
          onOpenCommandPalette();
          break;
        case '?':
          e.preventDefault();
          onToggleHelp();
          break;
        case '[':
          e.preventDefault();
          onToggleSidebar();
          break;
        case 'Enter':
          if (
            document.activeElement?.tagName !== 'BUTTON' &&
            document.activeElement?.tagName !== 'A'
          ) {
            e.preventDefault();
            onEnter();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    disabled,
    onMove,
    onEnter,
    onEscape,
    onJumpTop,
    onJumpBottom,
    onOpenSearch,
    onOpenCommandPalette,
    onToggleHelp,
    onToggleSidebar,
  ]);
}
