import {useEffect, useState} from 'react';
import {PlayResult} from '../types';
import {padEpisode, renderBlockProgress} from '../utils/terminal';
import {Icon} from './Icon';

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
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-2 py-0.5 bg-gb-green text-gb-bg0 font-bold rounded-[2px] shrink-0">
              MPV IPC
            </span>
            <span className="text-gb-fg0 font-semibold truncate">
              {session.animeTitle} — Ep {padEpisode(session.episode)}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="group flex items-center gap-1.5 text-gb-red hover:text-gb-fg0 cursor-pointer shrink-0"
          >
            <Icon name="close" size="inline" />
            <span>Esc</span>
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
              <span className="flex items-center gap-1.5 text-gb-aqua">
                <Icon name={session.mode === 'dub' ? 'dub' : 'sub'} size="inline" />
                <span>
                  [{session.mode.toUpperCase()} · {session.quality}]
                </span>
              </span>
            </div>

            <div className="relative z-10 flex flex-col items-center justify-center gap-2 text-center">
              <div className="flex items-center gap-2 text-sm font-bold text-gb-yellow">
                <Icon name={paused ? 'pause' : 'play'} size="nav" />
                <span>{paused ? 'PAUSED' : 'STREAM ACTIVE'}</span>
              </div>
              <p className="text-xs text-gb-fg4 max-w-md">
                Tauri backend will spawn external mpv process with this stream URL.
              </p>
            </div>

            {/* Scrubber */}
            <div className="relative z-10 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gb-green tracking-wider">
                  {renderBlockProgress(progress, 24)}
                </span>
                <span className="text-gb-fg2">
                  {formatClock(elapsedSec)} / {formatClock(totalSec)}
                </span>
              </div>
            </div>
          </div>

          {/* Spawned Command Line Preview */}
          <div className="bg-gb-bg0-h border border-gb-bg2 rounded-[2px] p-3 text-xs space-y-1">
            <div className="text-gb-gray">$ spawn_mpv</div>
            <div className="text-gb-aqua break-all">{session.mpvCommand}</div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="group flex items-center gap-2 px-4 py-1.5 text-xs font-bold bg-gb-yellow text-gb-bg0 hover:bg-gb-fg0 rounded-[2px] cursor-pointer"
              >
                <Icon name={paused ? 'play' : 'pause'} size="nav" inverted />
                <span>{paused ? 'Resume' : 'Pause'}</span>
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
              className="group flex items-center gap-1.5 px-3 py-1.5 text-xs border border-gb-red-faded text-gb-red hover:bg-gb-red hover:text-gb-bg0 rounded-[2px] cursor-pointer"
            >
              <Icon name="stop" size="nav" />
              <span>Stop Playback</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
