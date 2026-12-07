import {useEffect, useState} from 'react';
import {PlayResult} from '../types';
import {padEpisode, renderBlockProgress} from '../utils/terminal';

interface PlaybackOverlayProps {
  session: PlayResult | null;
  onClose: () => void;
}

export function PlaybackOverlay({session, onClose}: PlaybackOverlayProps) {
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(14);

  useEffect(() => {
    setPaused(false);
    setProgress(14);
  }, [session]);

  useEffect(() => {
    if (!session || paused) return;
    const id = setInterval(() => {
      setProgress((p) => (p >= 100 ? 100 : p + 1));
    }, 1200);
    return () => clearInterval(id);
  }, [session, paused]);

  if (!session) return null;

  const totalSec = session.durationMinutes * 60;
  const elapsedSec = Math.round((progress / 100) * totalSec);
  const formatClock = (s: number) => {
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-gb-bg0-h/85 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="MPV playback session"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-gb-bg0 border border-gb-green rounded-[3px] overflow-hidden"
      >
        <div className="px-4 py-2.5 bg-gb-bg1 border-b border-gb-bg2 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 bg-gb-green text-gb-bg0 font-bold rounded-[2px]">
              MPV IPC
            </span>
            <span className="text-gb-fg0 font-semibold truncate">
              {session.animeTitle} — Ep {padEpisode(session.episode)}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-gb-fg3 hover:text-gb-red cursor-pointer"
          >
            [ Esc: Close ]
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Simulated Video Frame */}
          <div className="aspect-video w-full bg-gb-bg0-h border border-gb-bg2 rounded-[2px] relative flex flex-col justify-between p-4 overflow-hidden">
            <div aria-hidden="true" className="absolute inset-0 hero-scanlines pointer-events-none" />
            <div className="relative z-10 flex items-center justify-between text-xs text-gb-fg3">
              <span>
                ep {padEpisode(session.episode)}: {session.episodeTitle}
              </span>
              <span className="text-gb-aqua">
                [{session.mode.toUpperCase()} · {session.quality}]
              </span>
            </div>

            <div className="relative z-10 flex flex-col items-center justify-center gap-2 text-center">
              <div className="text-sm font-bold text-gb-yellow">
                {paused ? '▌▌ PAUSED' : '▶ STREAM ACTIVE'}
              </div>
              <p className="text-xs text-gb-fg4 max-w-md">
                Tauri backend will spawn external mpv process with this stream URL.
              </p>
            </div>

            {/* Scrubber */}
            <div className="relative z-10 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gb-yellow tracking-wider">
                  {renderBlockProgress(progress, 24)}
                </span>
                <span className="text-gb-fg2">
                  {formatClock(elapsedSec)} / {formatClock(totalSec)}
                </span>
              </div>
            </div>
          </div>

          {/* Spawned Command Line Preview */}
          <div className="bg-gb-bg0-h border border-gb-bg2 rounded-[2px] p-3 text-[11px] space-y-1">
            <div className="text-gb-gray">$ spawn_mpv</div>
            <div className="text-gb-aqua break-all">{session.mpvCommand}</div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="px-4 py-1.5 text-xs font-bold bg-gb-yellow text-gb-bg0 hover:bg-gb-fg0 rounded-[2px] cursor-pointer"
              >
                {paused ? '[ ▶ Resume ]' : '[ ▌▌ Pause ]'}
              </button>
              <button
                type="button"
                onClick={() => setProgress((p) => Math.max(0, p - 8))}
                className="px-3 py-1.5 text-xs bg-gb-bg1 border border-gb-bg2 text-gb-fg2 hover:border-gb-yellow rounded-[2px] cursor-pointer"
              >
                -10s
              </button>
              <button
                type="button"
                onClick={() => setProgress((p) => Math.min(100, p + 8))}
                className="px-3 py-1.5 text-xs bg-gb-bg1 border border-gb-bg2 text-gb-fg2 hover:border-gb-yellow rounded-[2px] cursor-pointer"
              >
                +10s
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 text-xs border border-gb-bg3 text-gb-fg2 hover:border-gb-red hover:text-gb-red rounded-[2px] cursor-pointer"
            >
              [ Stop Playback ]
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
