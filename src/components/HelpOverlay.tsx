interface HelpOverlayProps {
  open: boolean;
  onClose: () => void;
}

const KEY_GROUPS = [
  {
    section: '[ Navigation ]',
    keys: [
      {bind: 'j / k', desc: 'Move focus down / up (rows or episodes)'},
      {bind: 'h / l', desc: 'Move focus left / right across cards'},
      {bind: 'g g', desc: 'Jump to top of viewport'},
      {bind: 'G', desc: 'Jump to bottom of viewport'},
      {bind: 'Enter', desc: 'Open selected anime or play episode'},
      {bind: 'Esc', desc: 'Close overlay or navigate back'},
    ],
  },
  {
    section: '[ Modes & Panes ]',
    keys: [
      {bind: '/', desc: 'Jump to Search & focus prompt'},
      {bind: ':', desc: 'Open command palette (:home, :search, :history, :settings, :quit)'},
      {bind: '[', desc: 'Collapse / expand left sidebar'},
      {bind: '?', desc: 'Toggle this keybinding overlay'},
    ],
  },
];

export function HelpOverlay({open, onClose}: HelpOverlayProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-gb-bg0-h/80 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Keybindings help"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-gb-bg0 border border-gb-bg3 rounded-[3px] overflow-hidden"
      >
        <div className="px-4 py-3 border-b border-gb-bg2 bg-gb-bg1 flex items-center justify-between">
          <span className="text-xs font-bold text-gb-yellow">
            ── Oxidani Keybindings ──
          </span>
          <button
            type="button"
            onClick={onClose}
            className="text-xs text-gb-fg3 hover:text-gb-fg0 cursor-pointer"
          >
            [ Esc ]
          </button>
        </div>

        <div className="p-5 space-y-5">
          {KEY_GROUPS.map((group) => (
            <div key={group.section} className="space-y-2.5">
              <div className="text-xs font-semibold text-gb-aqua">{group.section}</div>
              <div className="border border-gb-bg2 rounded-[2px] divide-y divide-gb-bg2">
                {group.keys.map((k) => (
                  <div
                    key={k.bind}
                    className="px-3 py-2 flex items-center justify-between gap-4 text-xs"
                  >
                    <span className="px-2 py-0.5 bg-gb-bg1 border border-gb-bg3 text-gb-yellow font-semibold rounded-[2px] shrink-0">
                      {k.bind}
                    </span>
                    <span className="text-gb-fg2 text-right">{k.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="px-4 py-2.5 border-t border-gb-bg2 bg-gb-bg0-h flex items-center justify-between text-[11px] text-gb-gray">
          <span>vim-nav enabled across Home, Search, Details, History</span>
          <span>press ? or Esc to close</span>
        </div>
      </div>
    </div>
  );
}
