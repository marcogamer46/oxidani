import type {IconType} from 'react-icons';
import {
  TbAlertTriangle,
  TbArrowLeft,
  TbCheck,
  TbChevronDown,
  TbChevronLeft,
  TbChevronRight,
  TbDeviceFloppy,
  TbDeviceTv,
  TbDice3,
  TbHistory,
  TbHome2,
  TbKeyboard,
  TbLayoutSidebarLeftCollapse,
  TbLayoutSidebarLeftExpand,
  TbMicrophone,
  TbPlayerPause,
  TbPlayerPlay,
  TbPlayerStop,
  TbSearch,
  TbSettings,
  TbStar,
  TbSubtitles,
  TbTerminal2,
  TbTrash,
  TbX,
} from 'react-icons/tb';

export type IconName =
  | 'home'
  | 'search'
  | 'history'
  | 'settings'
  | 'play'
  | 'pause'
  | 'stop'
  | 'reroll'
  | 'star'
  | 'check'
  | 'close'
  | 'error'
  | 'sub'
  | 'dub'
  | 'quality'
  | 'collapse'
  | 'expand'
  | 'command'
  | 'keybinds'
  | 'prev'
  | 'next'
  | 'down'
  | 'back'
  | 'save'
  | 'trash';

const ICON_MAP: Record<IconName, IconType> = {
  home: TbHome2,
  search: TbSearch,
  history: TbHistory,
  settings: TbSettings,
  play: TbPlayerPlay,
  pause: TbPlayerPause,
  stop: TbPlayerStop,
  reroll: TbDice3,
  star: TbStar,
  check: TbCheck,
  close: TbX,
  error: TbAlertTriangle,
  sub: TbSubtitles,
  dub: TbMicrophone,
  quality: TbDeviceTv,
  collapse: TbLayoutSidebarLeftCollapse,
  expand: TbLayoutSidebarLeftExpand,
  command: TbTerminal2,
  keybinds: TbKeyboard,
  prev: TbChevronLeft,
  next: TbChevronRight,
  down: TbChevronDown,
  back: TbArrowLeft,
  save: TbDeviceFloppy,
  trash: TbTrash,
};

// Palette colors with hover brightening one step to bright/fg0
const COLOR_MAP: Record<IconName, string> = {
  home: 'text-gb-aqua group-hover:text-gb-fg0',
  search: 'text-gb-yellow group-hover:text-gb-fg0',
  history: 'text-gb-blue group-hover:text-gb-fg0',
  settings: 'text-gb-purple group-hover:text-gb-fg0',
  play: 'text-gb-yellow group-hover:text-gb-fg0',
  pause: 'text-gb-yellow group-hover:text-gb-fg0',
  stop: 'text-gb-red group-hover:text-gb-fg0',
  reroll: 'text-gb-orange group-hover:text-gb-yellow',
  star: 'text-gb-orange',
  check: 'text-gb-green group-hover:text-gb-fg0',
  close: 'text-gb-red group-hover:text-gb-fg0',
  error: 'text-gb-red',
  sub: 'text-gb-blue group-hover:text-gb-fg0',
  dub: 'text-gb-purple group-hover:text-gb-fg0',
  quality: 'text-gb-aqua group-hover:text-gb-fg0',
  collapse: 'text-gb-gray group-hover:text-gb-fg2',
  expand: 'text-gb-gray group-hover:text-gb-fg2',
  command: 'text-gb-aqua group-hover:text-gb-fg0',
  keybinds: 'text-gb-gray group-hover:text-gb-fg2',
  prev: 'text-gb-aqua group-hover:text-gb-fg0',
  next: 'text-gb-aqua group-hover:text-gb-fg0',
  down: 'text-gb-fg4 group-hover:text-gb-yellow',
  back: 'text-gb-orange group-hover:text-gb-yellow',
  save: 'text-gb-yellow group-hover:text-gb-fg0',
  trash: 'text-gb-red group-hover:text-gb-fg0',
};

interface IconProps {
  name: IconName;
  size?: 'nav' | 'inline';
  inverted?: boolean;
  className?: string;
}

export function Icon({
  name,
  size = 'nav',
  inverted = false,
  className = '',
}: IconProps) {
  const Component = ICON_MAP[name];
  const px = size === 'inline' ? 14 : 16;
  const colorClass = inverted ? 'text-gb-bg0' : COLOR_MAP[name];

  return (
    <Component
      size={px}
      strokeWidth={1.5}
      aria-hidden="true"
      className={`inline-block align-middle shrink-0 leading-none transition-colors ${colorClass} ${className}`}
    />
  );
}
