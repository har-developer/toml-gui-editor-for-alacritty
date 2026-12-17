import { AlacrittyConfig } from '../types/alacritty';

export function normalizeHex(color: string | undefined, fallback = '#000000'): string {
  if (!color) return fallback;
  const trimmed = color.trim();
  if (trimmed.startsWith('0x') || trimmed.startsWith('0X')) {
    return '#' + trimmed.slice(2);
  }
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) {
    return trimmed;
  }
  if (/^[0-9a-fA-F]{6}$/.test(trimmed)) {
    return '#' + trimmed;
  }
  return fallback;
}

export function isValidHexColor(color: string): boolean {
  return /^(#|0x|0X)?[0-9a-fA-F]{6}$/.test(color.trim());
}

export function hexToRgb(hex: string): [number, number, number] | null {
  const norm = normalizeHex(hex, '');
  if (!norm || norm.length !== 7) return null;
  const r = parseInt(norm.slice(1, 3), 16);
  const g = parseInt(norm.slice(3, 5), 16);
  const b = parseInt(norm.slice(5, 7), 16);
  return [r, g, b];
}

export function dimHexColor(hex: string, factor = 0.65): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  const toHex = (v: number) =>
    Math.max(0, Math.min(255, Math.round(v * factor)))
      .toString(16)
      .padStart(2, '0');
  return `#${toHex(rgb[0])}${toHex(rgb[1])}${toHex(rgb[2])}`;
}

export function getContrastRatio(hex1: string, hex2: string): number | null {
  const rgb1 = hexToRgb(hex1);
  const rgb2 = hexToRgb(hex2);
  if (!rgb1 || !rgb2) return null;

  const luminance = ([r, g, b]: [number, number, number]) => {
    const a = [r, g, b].map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
  };

  const l1 = luminance(rgb1);
  const l2 = luminance(rgb2);
  const brightest = Math.max(l1, l2);
  const darkest = Math.min(l1, l2);
  return (brightest + 0.05) / (darkest + 0.05);
}

export interface ColorPreset {
  name: string;
  colors: NonNullable<AlacrittyConfig['colors']>;
}

export const COLOR_PRESETS: ColorPreset[] = [
  {
    name: 'Tokyo Night',
    colors: {
      primary: { background: '#1a1b26', foreground: '#c0caf5' },
      cursor: { text: '#1a1b26', cursor: '#c0caf5' },
      selection: { text: '#c0caf5', background: '#33467c' },
      normal: {
        black: '#15161e',
        red: '#f7768e',
        green: '#9ece6a',
        yellow: '#e0af68',
        blue: '#7aa2f7',
        magenta: '#bb9af7',
        cyan: '#7dcfff',
        white: '#a9b1d6',
      },
      bright: {
        black: '#414868',
        red: '#f7768e',
        green: '#9ece6a',
        yellow: '#e0af68',
        blue: '#7aa2f7',
        magenta: '#bb9af7',
        cyan: '#7dcfff',
        white: '#c0caf5',
      },
    },
  },
  {
    name: 'Catppuccin Mocha',
    colors: {
      primary: { background: '#1e1e2e', foreground: '#cdd6f4' },
      cursor: { text: '#1e1e2e', cursor: '#f5e0dc' },
      selection: { text: '#1e1e2e', background: '#f5e0dc' },
      normal: {
        black: '#45475a',
        red: '#f38ba8',
        green: '#a6e3a1',
        yellow: '#f9e2af',
        blue: '#89b4fa',
        magenta: '#f5c2e7',
        cyan: '#94e2d5',
        white: '#bac2de',
      },
      bright: {
        black: '#585b70',
        red: '#f38ba8',
        green: '#a6e3a1',
        yellow: '#f9e2af',
        blue: '#89b4fa',
        magenta: '#f5c2e7',
        cyan: '#94e2d5',
        white: '#a6adc8',
      },
    },
  },
  {
    name: 'Dracula',
    colors: {
      primary: { background: '#282a36', foreground: '#f8f8f2' },
      cursor: { text: '#282a36', cursor: '#f8f8f2' },
      selection: { text: '#f8f8f2', background: '#44475a' },
      normal: {
        black: '#21222c',
        red: '#ff5555',
        green: '#50fa7b',
        yellow: '#f1fa8c',
        blue: '#bd93f9',
        magenta: '#ff79c6',
        cyan: '#8be9fd',
        white: '#f8f8f2',
      },
      bright: {
        black: '#6272a4',
        red: '#ff6e6e',
        green: '#69ff94',
        yellow: '#ffffa5',
        blue: '#d6acff',
        magenta: '#ff92df',
        cyan: '#a4ffff',
        white: '#ffffff',
      },
    },
  },
  {
    name: 'Nord',
    colors: {
      primary: { background: '#2e3440', foreground: '#d8dee9' },
      cursor: { text: '#2e3440', cursor: '#d8dee9' },
      selection: { text: '#d8dee9', background: '#4c566a' },
      normal: {
        black: '#3b4252',
        red: '#bf616a',
        green: '#a3be8c',
        yellow: '#ebcb8b',
        blue: '#81a1c1',
        magenta: '#b48ead',
        cyan: '#88c0d0',
        white: '#e5e9f0',
      },
      bright: {
        black: '#4c566a',
        red: '#bf616a',
        green: '#a3be8c',
        yellow: '#ebcb8b',
        blue: '#81a1c1',
        magenta: '#b48ead',
        cyan: '#8fbcbb',
        white: '#eceff4',
      },
    },
  },
  {
    name: 'Gruvbox Dark',
    colors: {
      primary: { background: '#282828', foreground: '#ebdbb2' },
      cursor: { text: '#282828', cursor: '#ebdbb2' },
      selection: { text: '#ebdbb2', background: '#504945' },
      normal: {
        black: '#282828',
        red: '#cc241d',
        green: '#98971a',
        yellow: '#d79921',
        blue: '#458588',
        magenta: '#b16286',
        cyan: '#689d6a',
        white: '#a89984',
      },
      bright: {
        black: '#928374',
        red: '#fb4934',
        green: '#b8bb26',
        yellow: '#fabd2f',
        blue: '#83a598',
        magenta: '#d3869b',
        cyan: '#8ec07c',
        white: '#ebdbb2',
      },
    },
  },
];
