import {useEffect, useState} from 'react';
import {clearCache, getSettings, saveSettings} from '../api';
import {Dropdown, DropdownOption} from '../components/Dropdown';
import {Icon} from '../components/Icon';
import {TerminalError} from '../components/Skeletons';
import {useAsyncData} from '../hooks/useAsyncData';
import {AudioMode, UserSettings, VideoQuality} from '../types';

interface SettingsPageProps {
  onNotify: (text: string, kind?: 'info' | 'success' | 'error') => void;
}

const QUALITY_OPTIONS: DropdownOption<VideoQuality>[] = [
  {value: '1080p', label: '1080p (Full HD)'},
  {value: '720p', label: '720p (HD)'},
  {value: '480p', label: '480p (SD)'},
  {value: 'auto', label: 'auto (Adaptive)'},
];

export function SettingsPage({onNotify}: SettingsPageProps) {
  const settingsState = useAsyncData<UserSettings>(() => getSettings(), []);
  const [form, setForm] = useState<UserSettings>({
    defaultQuality: '1080p',
    defaultMode: 'sub',
    mpvPath: '/usr/bin/mpv',
    extraMpvFlags: '--hwdec=auto',
    autoMarkWatched: true,
  });
  const [saving, setSaving] = useState(false);
  const [clearing, setClearing] = useState(false);

  useEffect(() => {
    if (settingsState.data) {
      setForm(settingsState.data);
    }
  }, [settingsState.data]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const saved = await saveSettings(form);
      settingsState.setData(saved);
      onNotify('Settings written to ~/.config/oxidani/config.toml', 'success');
    } catch (err: unknown) {
      onNotify(err instanceof Error ? err.message : 'Failed to save settings.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleClearCache = async () => {
    setClearing(true);
    try {
      await clearCache();
      settingsState.reload();
      onNotify('Local cache and watch history reset.', 'info');
    } catch (err: unknown) {
      onNotify(err instanceof Error ? err.message : 'Failed to clear cache.', 'error');
    } finally {
      setClearing(false);
    }
  };

  return (
    <div className="px-8 py-6 max-w-3xl space-y-6 pb-12">
      {/* Purple settings page accent rule */}
      <div className="border-b border-gb-purple/60 pb-3 flex items-center justify-between">
        <h1 className="text-sm font-semibold text-gb-purple">── Configuration ──</h1>
        <span className="text-xs text-gb-fg4">~/.config/oxidani/config.toml</span>
      </div>

      {settingsState.loading ? (
        <div className="space-y-3">
          <div className="text-xs text-gb-yellow cursor-blink">loading...</div>
          {Array.from({length: 4}, (_, i) => (
            <div
              key={i}
              className="h-14 bg-gb-bg1 border border-gb-bg2 rounded-[3px] skeleton-dim"
            />
          ))}
        </div>
      ) : settingsState.error ? (
        <TerminalError message={settingsState.error} onRetry={settingsState.reload} />
      ) : (
        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-5">
          {/* Playback Defaults Pane */}
          <div className="bg-gb-bg0 border border-gb-bg2 rounded-[3px] p-5 space-y-4">
            <h2 className="text-xs font-semibold text-gb-aqua border-b border-gb-aqua/30 pb-2">
              [ playback_defaults ]
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <span className="block text-xs text-gb-fg3">default_quality</span>
                <Dropdown
                  iconName="quality"
                  value={form.defaultQuality}
                  options={QUALITY_OPTIONS}
                  fullWidth
                  onChange={(val) => setForm({...form, defaultQuality: val})}
                />
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs text-gb-fg3">default_audio</span>
                <div className="flex bg-gb-bg1 border border-gb-bg2 rounded-[2px] p-0.5">
                  {(['sub', 'dub'] as AudioMode[]).map((opt) => {
                    const active = form.defaultMode === opt;
                    const activeBg =
                      opt === 'sub' ? 'bg-gb-blue text-gb-bg0' : 'bg-gb-purple text-gb-bg0';
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setForm({...form, defaultMode: opt})}
                        className={`group flex-1 py-1.5 text-xs rounded-[2px] cursor-pointer flex items-center justify-center gap-1.5 ${
                          active ? `${activeBg} font-bold` : 'text-gb-fg3 hover:text-gb-fg0'
                        }`}
                      >
                        <Icon name={opt} size="inline" inverted={active} />
                        <span>{opt.toUpperCase()}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <label className="flex items-center justify-between pt-2 border-t border-dotted border-gb-bg2 cursor-pointer">
              <span className="text-xs text-gb-fg2">
                auto_mark_watched (mark watched on playback launch)
              </span>
              <input
                type="checkbox"
                checked={form.autoMarkWatched}
                onChange={(e) => setForm({...form, autoMarkWatched: e.target.checked})}
                className="accent-[#b8bb26] w-4 h-4 cursor-pointer"
              />
            </label>
          </div>

          {/* MPV Integration Pane */}
          <div className="bg-gb-bg0 border border-gb-bg2 rounded-[3px] p-5 space-y-4">
            <h2 className="text-xs font-semibold text-gb-aqua border-b border-gb-aqua/30 pb-2">
              [ external_player: mpv ]
            </h2>

            <label className="space-y-1.5 block">
              <span className="block text-xs text-gb-fg3">mpv_path</span>
              <input
                type="text"
                value={form.mpvPath}
                onChange={(e) => setForm({...form, mpvPath: e.target.value})}
                placeholder="/usr/bin/mpv"
                className="w-full bg-gb-bg1 border border-gb-bg2 text-gb-fg0 text-xs px-3 py-2 rounded-[2px] focus:border-gb-yellow focus:outline-none"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="block text-xs text-gb-fg3">extra_mpv_flags</span>
              <input
                type="text"
                value={form.extraMpvFlags}
                onChange={(e) => setForm({...form, extraMpvFlags: e.target.value})}
                placeholder="--hwdec=auto --osd-bar=no"
                className="w-full bg-gb-bg1 border border-gb-bg2 text-gb-fg0 text-xs px-3 py-2 rounded-[2px] focus:border-gb-yellow focus:outline-none"
              />
            </label>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              disabled={clearing}
              onClick={() => void handleClearCache()}
              className="group flex items-center gap-2 px-4 py-2 text-xs border border-gb-red-faded text-gb-red hover:bg-gb-red hover:text-gb-bg0 rounded-[2px] cursor-pointer disabled:opacity-50"
            >
              <Icon name="trash" size="nav" />
              <span>{clearing ? 'Clearing...' : '[ Clear Cache ]'}</span>
            </button>

            <button
              type="submit"
              disabled={saving}
              className="group flex items-center gap-2 px-5 py-2 text-xs font-bold bg-gb-yellow text-gb-bg0 hover:bg-gb-fg0 rounded-[2px] cursor-pointer disabled:opacity-50"
            >
              <Icon name="save" size="nav" inverted />
              <span>{saving ? 'Saving...' : '[ Save Settings ]'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
