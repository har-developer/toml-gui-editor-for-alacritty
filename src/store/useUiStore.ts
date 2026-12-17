import { create } from 'zustand';
import { Lang } from '../i18n/translations';

export type ThemeMode = 'light' | 'dark';

export type SectionId =
  | 'colors'
  | 'window'
  | 'font'
  | 'cursor'
  | 'scrolling'
  | 'terminal'
  | 'bell_selection'
  | 'keyboard'
  | 'mouse_hints'
  | 'general'
  | 'env'
  | 'debug';

function getInitialLang(): Lang {
  try {
    const saved = localStorage.getItem('alacritty_gui_lang');
    if (saved === 'ja' || saved === 'en') return saved;
  } catch {
  }
  return 'en';
}

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem('alacritty_gui_theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
  }
  return 'light';
}

function getInitialAutoApply(): boolean {
  try {
    const saved = localStorage.getItem('alacritty_gui_auto_apply');
    if (saved === 'false') return false;
  } catch {
  }
  return true;
}

interface UiState {
  activeSection: SectionId;
  searchQuery: string;
  showTomlModal: boolean;
  lang: Lang;
  theme: ThemeMode;
  autoApply: boolean;
  setActiveSection: (id: SectionId) => void;
  setSearchQuery: (q: string) => void;
  setShowTomlModal: (open: boolean) => void;
  setLang: (lang: Lang) => void;
  setTheme: (theme: ThemeMode) => void;
  setAutoApply: (v: boolean) => void;
}

export const useUiStore = create<UiState>((set) => ({
  activeSection: 'colors',
  searchQuery: '',
  showTomlModal: false,
  lang: getInitialLang(),
  theme: getInitialTheme(),
  autoApply: getInitialAutoApply(),
  setActiveSection: (id) => set({ activeSection: id }),
  setSearchQuery: (q) => set({ searchQuery: q }),
  setShowTomlModal: (open) => set({ showTomlModal: open }),
  setLang: (lang) => {
    try {
      localStorage.setItem('alacritty_gui_lang', lang);
    } catch {
    }
    set({ lang });
  },
  setTheme: (theme) => {
    try {
      localStorage.setItem('alacritty_gui_theme', theme);
    } catch {
    }
    set({ theme });
  },
  setAutoApply: (v) => {
    try {
      localStorage.setItem('alacritty_gui_auto_apply', String(v));
    } catch {
    }
    set({ autoApply: v });
  },
}));
