import {Icon} from './Icon';

interface SkeletonCardRowProps {
  count?: number;
}

export function SkeletonRow({count = 6}: SkeletonCardRowProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3 text-xs text-gb-fg4">
        <span className="cursor-blink text-gb-yellow font-bold">loading...</span>
      </div>
      <div className="flex items-start gap-4 overflow-hidden">
        {Array.from({length: count}, (_, i) => (
          <div
            key={i}
            className="w-[176px] shrink-0 bg-gb-bg1 border border-gb-bg2 rounded-[3px] overflow-hidden skeleton-dim"
          >
            <div className="w-[176px] h-[256px] bg-gb-bg2" />
            <div className="p-2.5 space-y-1.5">
              <div className="h-5 w-5/6 bg-gb-bg2 rounded-[2px]" />
              <div className="h-4 w-1/2 bg-gb-bg2 rounded-[2px]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkeletonGrid({count = 10}: {count?: number}) {
  return (
    <div className="space-y-3">
      <div className="text-xs text-gb-fg4">
        <span className="cursor-blink text-gb-yellow font-bold">loading...</span>
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,176px)] gap-4">
        {Array.from({length: count}, (_, i) => (
          <div
            key={i}
            className="w-[176px] shrink-0 bg-gb-bg1 border border-gb-bg2 rounded-[3px] overflow-hidden skeleton-dim"
          >
            <div className="w-[176px] h-[256px] bg-gb-bg2" />
            <div className="p-2.5 space-y-1.5">
              <div className="h-5 w-4/5 bg-gb-bg2 rounded-[2px]" />
              <div className="h-4 w-1/2 bg-gb-bg2 rounded-[2px]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkeletonHero() {
  return (
    <div className="w-full h-[380px] bg-gb-bg1 border-b border-gb-bg2 p-8 flex flex-col justify-end gap-4 skeleton-dim">
      <div className="text-xs text-gb-yellow font-bold cursor-blink">loading...</div>
      <div className="h-9 w-96 max-w-full bg-gb-bg2 rounded-[2px]" />
      <div className="h-4 w-2/3 max-w-xl bg-gb-bg2 rounded-[2px]" />
      <div className="h-4 w-1/2 max-w-lg bg-gb-bg2 rounded-[2px]" />
      <div className="flex gap-3 pt-2">
        <div className="h-9 w-28 bg-gb-bg2 rounded-[2px]" />
        <div className="h-9 w-28 bg-gb-bg2 rounded-[2px]" />
      </div>
    </div>
  );
}

export function TerminalError({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="bg-gb-bg0 border border-gb-red-faded rounded-[3px] p-5 flex items-center justify-between gap-4">
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs font-bold text-gb-red">
          <Icon name="error" size="inline" />
          <span>[ error ]</span>
        </div>
        <p className="text-xs text-gb-fg2">{message}</p>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="px-3 py-1.5 text-xs border border-gb-red text-gb-red hover:bg-gb-red hover:text-gb-bg0 rounded-[2px] cursor-pointer whitespace-nowrap shrink-0"
        >
          [ Retry ]
        </button>
      )}
    </div>
  );
}

export function TerminalEmpty({
  label = '-- no results --',
  hint,
  actionLabel,
  onAction,
}: {
  label?: string;
  hint?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="bg-gb-bg0 border border-gb-bg2 rounded-[3px] py-14 px-6 flex flex-col items-center justify-center text-center gap-3">
      <div className="text-sm text-gb-gray font-semibold">{label}</div>
      {hint && <p className="text-xs text-gb-fg4 max-w-md">{hint}</p>}
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-1 px-3 py-1.5 text-xs bg-gb-bg1 border border-gb-bg3 text-gb-fg1 hover:border-gb-yellow hover:text-gb-yellow rounded-[2px] cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
