export type AnimeStatus = 'AIRING' | 'FINISHED' | 'UPCOMING';

export type AudioMode = 'sub' | 'dub';

export type VideoQuality = '1080p' | '720p' | '480p' | 'auto';

export type PageId = 'home' | 'search' | 'details' | 'history' | 'settings';

export type VimMode = 'NORMAL' | 'SEARCH' | 'COMMAND' | 'PLAYING';

export interface AnimeSummary {
  id: string;
  title: string;
  romajiTitle: string;
  coverUrl: string;
  bannerUrl: string;
  genres: string[];
  score: number;
  year: number;
  season: 'Winter' | 'Spring' | 'Summer' | 'Fall';
  status: AnimeStatus;
  episodesTotal: number;
  episodesAired: number;
  studio: string;
  synopsis: string;
  progressEpisode?: number;
  progressPercent?: number;
}

export interface EpisodeItem {
  number: number;
  title: string;
  durationMinutes: number;
  airedDate: string;
  watched: boolean;
  filler?: boolean;
}

export interface AnimeDetails extends AnimeSummary {
  durationMinutes: number;
  format: 'TV' | 'MOVIE' | 'OVA' | 'ONA';
  source: 'Original' | 'Manga' | 'Light Novel';
  hasDub: boolean;
  tags: string[];
}

export interface SearchFilters {
  genre?: string;
  year?: number | 'all';
  status?: AnimeStatus | 'all';
}

export interface HistoryEntry {
  animeId: string;
  title: string;
  romajiTitle: string;
  coverUrl: string;
  genres: string[];
  score: number;
  episode: number;
  episodesTotal: number;
  progressPercent: number;
  watchedAt: string;
  mode: AudioMode;
  quality: VideoQuality;
}

export interface UserSettings {
  defaultQuality: VideoQuality;
  defaultMode: AudioMode;
  mpvPath: string;
  extraMpvFlags: string;
  autoMarkWatched: boolean;
}

export interface PlayResult {
  animeId: string;
  animeTitle: string;
  episode: number;
  episodeTitle: string;
  quality: VideoQuality;
  mode: AudioMode;
  mpvCommand: string;
  streamUrl: string;
  durationMinutes: number;
  startedAt: string;
}

export interface ToastMessage {
  id: string;
  text: string;
  kind: 'info' | 'success' | 'error';
}
