export const PORTAL_THEMES = [
  {
    id: 'dark',
    name: 'Graphite + Neon',
    mode: 'Dark',
    bg: '#171717',
    card: '#262626',
    accent: '#D9FF43',
  },
  {
    id: 'light',
    name: 'Beige + Gold',
    mode: 'Light',
    bg: '#F3EBDD',
    card: '#FFFDF8',
    accent: '#C6A15B',
  },
  {
    id: 'forest',
    name: 'Deep Forest',
    mode: 'Dark',
    bg: '#102820',
    card: '#244C3D',
    accent: '#D6B879',
  },
  {
    id: 'navy',
    name: 'Navy + Burnt Orange',
    mode: 'Dark',
    bg: '#101827',
    card: '#1E293B',
    accent: '#C96A35',
  },
  {
    id: 'teal',
    name: 'Midnight Teal',
    mode: 'Dark',
    bg: '#0B2024',
    card: '#16383C',
    accent: '#C47A50',
  },
  {
    id: 'burgundy',
    name: 'Burgundy + Rose',
    mode: 'Dark',
    bg: '#240D19',
    card: '#45172D',
    accent: '#F472A5',
  },
];

export const VALID_THEME_IDS = PORTAL_THEMES.map((t) => t.id);
