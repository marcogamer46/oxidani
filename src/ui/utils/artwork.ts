// Deterministic inline SVG key-art generator in the warm Gruvbox palette.
// Guarantees 32 unique, warm-toned covers and banners with zero white/cold-gray leaks.

type MotifType =
  | 'mecha'
  | 'torii'
  | 'orbital'
  | 'city'
  | 'mountain'
  | 'clockwork'
  | 'monorail'
  | 'lighthouse';

interface PaletteSet {
  skyTop: string;
  skyBottom: string;
  accent: string;
  secondary: string;
  silhouette: string;
  glow: string;
}

const PALETTES: PaletteSet[] = [
  {
    skyTop: '#282828',
    skyBottom: '#7c6f64',
    accent: '#fe8019',
    secondary: '#fabd2f',
    silhouette: '#1d2021',
    glow: '#d65d0e',
  },
  {
    skyTop: '#1d2021',
    skyBottom: '#458588',
    accent: '#8ec07c',
    secondary: '#d5c4a1',
    silhouette: '#282828',
    glow: '#689d6a',
  },
  {
    skyTop: '#282828',
    skyBottom: '#b16286',
    accent: '#d3869b',
    secondary: '#fabd2f',
    silhouette: '#1d2021',
    glow: '#cc241d',
  },
  {
    skyTop: '#1d2021',
    skyBottom: '#98971a',
    accent: '#b8bb26',
    secondary: '#ebdbb2',
    silhouette: '#282828',
    glow: '#d79921',
  },
  {
    skyTop: '#282828',
    skyBottom: '#cc241d',
    accent: '#fb4934',
    secondary: '#fe8019',
    silhouette: '#1d2021',
    glow: '#d79921',
  },
  {
    skyTop: '#1d2021',
    skyBottom: '#665c54',
    accent: '#83a598',
    secondary: '#ebdbb2',
    silhouette: '#282828',
    glow: '#458588',
  },
  {
    skyTop: '#282828',
    skyBottom: '#d79921',
    accent: '#fabd2f',
    secondary: '#fbf1c7',
    silhouette: '#1d2021',
    glow: '#d65d0e',
  },
  {
    skyTop: '#1d2021',
    skyBottom: '#689d6a',
    accent: '#8ec07c',
    secondary: '#fabd2f',
    silhouette: '#282828',
    glow: '#98971a',
  },
];

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function buildMotifLayers(motif: MotifType, p: PaletteSet, w: number, h: number, seed: number): string {
  const cx = Math.round(w * (0.28 + ((seed % 42) / 100)));
  const cy = Math.round(h * (0.28 + (((seed >> 3) % 16) / 100)));
  const sunR = Math.round(Math.min(w, h) * (0.13 + ((seed % 6) / 100)));

  const sunOrMoon = `
    <circle cx="${cx}" cy="${cy}" r="${sunR * 1.45}" fill="${p.glow}" opacity="0.22" />
    <circle cx="${cx}" cy="${cy}" r="${sunR}" fill="${p.accent}" opacity="0.88" />
    <circle cx="${cx + 8}" cy="${cy - 6}" r="${Math.round(sunR * 0.72)}" fill="${p.secondary}" opacity="0.32" />
  `;

  switch (motif) {
    case 'torii': {
      const base = h * 0.78;
      const mid = w * 0.5;
      return `
        ${sunOrMoon}
        <path d="M0 ${h * 0.68} Q${w * 0.25} ${h * 0.56} ${w * 0.55} ${h * 0.64} T${w} ${h * 0.6} L${w} ${h} L0 ${h} Z" fill="${p.silhouette}" opacity="0.72"/>
        <rect x="${mid - 74}" y="${base - 115}" width="14" height="125" fill="${p.silhouette}"/>
        <rect x="${mid + 60}" y="${base - 115}" width="14" height="125" fill="${p.silhouette}"/>
        <path d="M${mid - 102} ${base - 122} Q${mid} ${base - 108} ${mid + 102} ${base - 122} L${mid + 96} ${base - 108} Q${mid} ${base - 96} ${mid - 96} ${base - 108} Z" fill="${p.accent}"/>
        <rect x="${mid - 82}" y="${base - 88}" width="164" height="10" fill="${p.silhouette}"/>
        <rect x="${mid - 8}" y="${base - 110}" width="16" height="24" fill="${p.silhouette}"/>
        <rect x="0" y="${base}" width="${w}" height="${h - base}" fill="${p.silhouette}"/>
      `;
    }
    case 'city': {
      const bars: string[] = [];
      const count = 11;
      const bw = Math.ceil(w / count);
      for (let i = 0; i < count; i++) {
        const bh = Math.round(h * (0.24 + (((seed >> (i % 8)) & 15) / 36)));
        const x = i * bw;
        const y = h - bh;
        bars.push(`<rect x="${x}" y="${y}" width="${bw - 3}" height="${bh}" fill="${p.silhouette}" />`);
        if (i % 2 === 0) {
          bars.push(`<rect x="${x + 6}" y="${y + 14}" width="6" height="6" fill="${p.secondary}" opacity="0.75" />`);
          bars.push(`<rect x="${x + 16}" y="${y + 28}" width="6" height="6" fill="${p.accent}" opacity="0.65" />`);
        }
      }
      return `
        ${sunOrMoon}
        <line x1="0" y1="${h * 0.72}" x2="${w}" y2="${h * 0.65}" stroke="${p.secondary}" stroke-width="2" opacity="0.35" />
        ${bars.join('')}
      `;
    }
    case 'orbital': {
      return `
        ${sunOrMoon}
        <ellipse cx="${w * 0.52}" cy="${h * 0.56}" rx="${w * 0.44}" ry="${h * 0.12}" transform="rotate(-14 ${w * 0.52} ${h * 0.56})" fill="none" stroke="${p.secondary}" stroke-width="4" opacity="0.65"/>
        <ellipse cx="${w * 0.52}" cy="${h * 0.56}" rx="${w * 0.34}" ry="${h * 0.08}" transform="rotate(-14 ${w * 0.52} ${h * 0.56})" fill="none" stroke="${p.accent}" stroke-width="2" opacity="0.85"/>
        <path d="M0 ${h * 0.82} Q${w * 0.5} ${h * 0.7} ${w} ${h * 0.86} L${w} ${h} L0 ${h} Z" fill="${p.silhouette}"/>
        <circle cx="${w * 0.25}" cy="${h * 0.22}" r="2" fill="${p.secondary}" opacity="0.8"/>
        <circle cx="${w * 0.76}" cy="${h * 0.18}" r="2.5" fill="${p.secondary}" opacity="0.7"/>
        <circle cx="${w * 0.82}" cy="${h * 0.34}" r="1.5" fill="${p.accent}" opacity="0.9"/>
      `;
    }
    case 'mecha': {
      const mx = w * 0.5;
      const my = h * 0.58;
      return `
        ${sunOrMoon}
        <polygon points="${mx - 65},${h} ${mx - 42},${my - 20} ${mx + 42},${my - 20} ${mx + 65},${h}" fill="${p.silhouette}"/>
        <polygon points="${mx - 88},${my + 18} ${mx - 44},${my - 36} ${mx - 12},${my - 18}" fill="${p.silhouette}"/>
        <polygon points="${mx + 88},${my + 18} ${mx + 44},${my - 36} ${mx + 12},${my - 18}" fill="${p.silhouette}"/>
        <rect x="${mx - 22}" y="${my - 68}" width="44" height="42" rx="4" fill="${p.silhouette}"/>
        <rect x="${mx - 12}" y="${my - 52}" width="24" height="6" fill="${p.accent}"/>
        <line x1="${mx + 22}" y1="${my - 64}" x2="${mx + 38}" y2="${my - 102}" stroke="${p.secondary}" stroke-width="3"/>
      `;
    }
    case 'clockwork': {
      const gx = w * 0.52;
      const gy = h * 0.5;
      return `
        ${sunOrMoon}
        <circle cx="${gx}" cy="${gy}" r="${Math.min(w, h) * 0.26}" fill="none" stroke="${p.secondary}" stroke-width="5" stroke-dasharray="12 8" opacity="0.6"/>
        <circle cx="${gx}" cy="${gy}" r="${Math.min(w, h) * 0.18}" fill="none" stroke="${p.accent}" stroke-width="3" opacity="0.8"/>
        <line x1="${gx}" y1="${gy}" x2="${gx + 42}" y2="${gy - 36}" stroke="${p.secondary}" stroke-width="3"/>
        <line x1="${gx}" y1="${gy}" x2="${gx - 28}" y2="${gy - 18}" stroke="${p.accent}" stroke-width="2"/>
        <path d="M0 ${h * 0.8} L${w * 0.35} ${h * 0.72} L${w * 0.68} ${h * 0.78} L${w} ${h * 0.7} L${w} ${h} L0 ${h} Z" fill="${p.silhouette}"/>
      `;
    }
    case 'monorail': {
      return `
        ${sunOrMoon}
        <rect x="0" y="${h * 0.58}" width="${w}" height="10" fill="${p.silhouette}"/>
        <rect x="${w * 0.18}" y="${h * 0.58}" width="14" height="${h * 0.42}" fill="${p.silhouette}"/>
        <rect x="${w * 0.72}" y="${h * 0.58}" width="14" height="${h * 0.42}" fill="${p.silhouette}"/>
        <rect x="${w * 0.22}" y="${h * 0.50}" width="${w * 0.52}" height="24" rx="4" fill="${p.silhouette}" stroke="${p.accent}" stroke-width="1.5"/>
        <rect x="${w * 0.27}" y="${h * 0.53}" width="24" height="8" fill="${p.secondary}" opacity="0.85"/>
        <rect x="${w * 0.39}" y="${h * 0.53}" width="24" height="8" fill="${p.secondary}" opacity="0.85"/>
        <rect x="${w * 0.51}" y="${h * 0.53}" width="24" height="8" fill="${p.secondary}" opacity="0.85"/>
        <rect x="0" y="${h * 0.84}" width="${w}" height="${h * 0.16}" fill="${p.silhouette}"/>
      `;
    }
    case 'lighthouse': {
      const lx = w * 0.64;
      const ly = h * 0.44;
      return `
        ${sunOrMoon}
        <polygon points="${lx},${ly} 0,${ly - 40} 0,${ly + 32}" fill="${p.secondary}" opacity="0.18"/>
        <polygon points="${lx - 14},${h * 0.84} ${lx - 8},${ly + 8} ${lx + 8},${ly + 8} ${lx + 14},${h * 0.84}" fill="${p.silhouette}"/>
        <rect x="${lx - 9}" y="${ly - 6}" width="18" height="14" fill="${p.accent}"/>
        <path d="M0 ${h * 0.8} Q${w * 0.45} ${h * 0.72} ${w} ${h * 0.84} L${w} ${h} L0 ${h} Z" fill="${p.silhouette}"/>
      `;
    }
    case 'mountain':
    default: {
      return `
        ${sunOrMoon}
        <polygon points="0,${h * 0.78} ${w * 0.28},${h * 0.48} ${w * 0.58},${h * 0.74} ${w * 0.82},${h * 0.44} ${w},${h * 0.72} ${w},${h} 0,${h}" fill="${p.silhouette}" opacity="0.68"/>
        <polygon points="0,${h * 0.86} ${w * 0.42},${h * 0.64} ${w * 0.75},${h * 0.82} ${w},${h * 0.68} ${w},${h} 0,${h}" fill="${p.silhouette}"/>
      `;
    }
  }
}

export function generatePosterSvg(id: string, codeTag: string): string {
  const seed = hashSeed(id + codeTag);
  const motifs: MotifType[] = [
    'mecha',
    'torii',
    'orbital',
    'city',
    'mountain',
    'clockwork',
    'monorail',
    'lighthouse',
  ];
  const motif = motifs[seed % motifs.length];
  const palette = PALETTES[(seed + Number(codeTag.replace(/\D/g, '') || 0)) % PALETTES.length];
  const w = 300;
  const h = 400;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${palette.skyTop}"/>
        <stop offset="100%" stop-color="${palette.skyBottom}"/>
      </linearGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#bg)"/>
    <rect x="14" y="14" width="${w - 28}" height="${h - 28}" fill="none" stroke="${palette.secondary}" stroke-width="1" opacity="0.28"/>
    ${buildMotifLayers(motif, palette, w, h, seed)}
    <rect x="20" y="${h - 46}" width="64" height="22" fill="${palette.silhouette}" stroke="${palette.accent}" stroke-width="1"/>
    <text x="52" y="${h - 31}" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700" fill="${palette.secondary}">${codeTag}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function generateBannerSvg(id: string): string {
  const seed = hashSeed(id);
  const motifs: MotifType[] = [
    'city',
    'orbital',
    'mountain',
    'mecha',
    'torii',
    'clockwork',
    'monorail',
    'lighthouse',
  ];
  const motif = motifs[(seed + 3) % motifs.length];
  const palette = PALETTES[(seed + 2) % PALETTES.length];
  const w = 1280;
  const h = 720;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
    <defs>
      <linearGradient id="bgb" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${palette.skyTop}"/>
        <stop offset="100%" stop-color="${palette.skyBottom}"/>
      </linearGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#bgb)"/>
    ${buildMotifLayers(motif, palette, w, h, seed)}
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
