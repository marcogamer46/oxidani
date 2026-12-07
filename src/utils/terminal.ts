export function renderBlockProgress(percent: number, slots = 5): string {
  const clamped = Math.max(0, Math.min(100, percent));
  const filled = Math.round((clamped / 100) * slots);
  return '▰'.repeat(filled) + '▱'.repeat(Math.max(0, slots - filled));
}

export function padEpisode(num: number): string {
  return String(num).padStart(2, '0');
}

const GENRE_COLORS: Record<string, string> = {
  Action: 'text-gb-red-faded',
  Mecha: 'text-gb-orange-faded',
  'Sci-Fi': 'text-gb-aqua-faded',
  Drama: 'text-gb-purple-faded',
  Fantasy: 'text-gb-yellow-faded',
  Mystery: 'text-gb-blue-faded',
  'Slice of Life': 'text-gb-green-faded',
  Adventure: 'text-gb-yellow-faded',
  Psychological: 'text-gb-purple-faded',
  Supernatural: 'text-gb-aqua-faded',
};

export function getGenreAccentClass(genre: string): string {
  return GENRE_COLORS[genre] ?? 'text-gb-fg4';
}

export function formatRelativeTime(iso: string): string {
  const then = new Date(iso).getTime();
  const now = Date.now();
  const diffMin = Math.max(1, Math.floor((now - then) / 60000));
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  return `${diffDay}d ago`;
}
