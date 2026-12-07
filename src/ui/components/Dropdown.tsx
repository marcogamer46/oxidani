import {useEffect, useRef, useState} from 'react';
import {Icon, IconName} from './Icon';

export interface DropdownOption<T extends string | number> {
  value: T;
  label: string;
}

interface DropdownProps<T extends string | number> {
  label?: string;
  iconName?: IconName;
  value: T;
  options: DropdownOption<T>[];
  onChange: (value: T) => void;
  className?: string;
  fullWidth?: boolean;
}

export function Dropdown<T extends string | number>({
  label,
  iconName,
  value,
  options,
  onChange,
  className = '',
  fullWidth = false,
}: DropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const selectedOption = options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className={`relative ${fullWidth ? 'w-full' : 'inline-block'} ${className}`}
    >
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`group flex items-center justify-between gap-2.5 bg-gb-bg1 border text-xs px-3 py-1.5 rounded-[2px] cursor-pointer focus:outline-none focus:border-gb-yellow transition-colors whitespace-nowrap ${
          open ? 'border-gb-yellow text-gb-fg0' : 'border-gb-bg2 text-gb-fg1 hover:border-gb-bg4'
        } ${fullWidth ? 'w-full py-2' : ''}`}
      >
        <span className="flex items-center gap-2 min-w-0">
          {iconName && <Icon name={iconName} size="inline" />}
          {label && <span className="text-gb-fg4 shrink-0">{label}</span>}
          <span className="text-gb-fg0 font-medium truncate">
            {selectedOption?.label ?? String(value)}
          </span>
        </span>
        <Icon
          name="down"
          size="inline"
          className={open ? 'text-gb-yellow rotate-180 transition-transform' : 'transition-transform'}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute z-40 mt-1 min-w-full w-max max-h-60 overflow-y-auto bg-gb-bg1 border border-gb-bg2 rounded-[2px] divide-y divide-gb-bg2"
        >
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <li key={String(opt.value)} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full px-3 py-2 text-left text-xs flex items-center justify-between gap-3 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-gb-yellow text-gb-bg0 font-bold'
                      : 'bg-gb-bg1 text-gb-fg1 hover:bg-gb-bg2 hover:text-gb-fg0'
                  }`}
                >
                  <span>{opt.label}</span>
                  {active && <Icon name="check" size="inline" inverted />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
