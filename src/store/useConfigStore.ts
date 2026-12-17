import { create } from 'zustand';
import { invoke } from '@tauri-apps/api/core';
import { AlacrittyConfig } from '../types/alacritty';
import { useUiStore } from './useUiStore';
import { TRANSLATIONS } from '../i18n/translations';

export interface ImportedFileInfo {
  original_spec: string;
  resolved_path: string;
  exists: boolean;
  data: AlacrittyConfig;
  raw_toml: string;
}

export interface LoadedTomlResponse {
  path: string;
  exists: boolean;
  raw_toml: string;
  data: AlacrittyConfig;
  imported_files: ImportedFileInfo[];
}

function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

export function getByPath(obj: unknown, path: string): unknown {
  const keys = path.split('.');
  let current: unknown = obj;
  for (const key of keys) {
    if (current === null || typeof current !== 'object') return undefined;
    current = (current as Record<string, unknown>)[key];
  }
  return current;
}

function setByPathImmutable(obj: Record<string, unknown>, path: string, value: unknown): Record<string, unknown> {
  const clone = deepClone(obj);
  const keys = path.split('.');
  let current: Record<string, unknown> = clone;

  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    if (current[key] === null || typeof current[key] !== 'object' || Array.isArray(current[key])) {
      current[key] = {};
    }
    current = current[key] as Record<string, unknown>;
  }

  current[keys[keys.length - 1]] = value;
  return clone;
}

function deleteByPathImmutable(obj: Record<string, unknown>, path: string): Record<string, unknown> {
  const clone = deepClone(obj);
  const keys = path.split('.');

  function removeRec(curr: Record<string, unknown>, idx: number): boolean {
    const key = keys[idx];
    if (!(key in curr)) return false;

    if (idx === keys.length - 1) {
      delete curr[key];
      return true;
    }

    const child = curr[key];
    if (child !== null && typeof child === 'object' && !Array.isArray(child)) {
      removeRec(child as Record<string, unknown>, idx + 1);
      if (Object.keys(child as Record<string, unknown>).length === 0) {
        delete curr[key];
      }
    }
    return true;
  }

  removeRec(clone, 0);
  return clone;
}

let autoSaveTimer: ReturnType<typeof setTimeout> | null = null;

function scheduleAutoApply(saveFn: (silent: boolean) => Promise<void>) {
  if (!useUiStore.getState().autoApply) return;
  if (autoSaveTimer) clearTimeout(autoSaveTimer);
  autoSaveTimer = setTimeout(() => {
    saveFn(true);
  }, 250);
}

interface ConfigState {
  activeFilePath: string;
  mainConfigPath: string;
  fileExists: boolean;
  config: AlacrittyConfig;
  importedFiles: ImportedFileInfo[];
  rawToml: string;
  isDirty: boolean;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  statusMessage: string | null;
  history: AlacrittyConfig[];
  future: AlacrittyConfig[];
  systemFonts: string[];
  availableShells: string[];
  alacrittyVersion: string;
  createBackup: boolean;
  backedUpPaths: string[];

  initApp: () => Promise<void>;
  loadFile: (path?: string) => Promise<void>;
  saveConfig: (silent?: boolean) => Promise<void>;
  saveRawTomlText: (raw: string) => Promise<void>;
  generateTomlPreview: () => Promise<string>;
  spawnTestWindow: () => Promise<void>;
  setValue: (path: string, value: unknown) => void;
  deleteValue: (path: string) => void;
  replaceConfig: (next: AlacrittyConfig) => void;
  undo: () => void;
  redo: () => void;
  setCreateBackup: (v: boolean) => void;
  clearMessages: () => void;
}

export const useConfigStore = create<ConfigState>((set, get) => ({
  activeFilePath: '',
  mainConfigPath: '',
  fileExists: false,
  config: {},
  importedFiles: [],
  rawToml: '',
  isDirty: false,
  isLoading: false,
  isSaving: false,
  error: null,
  statusMessage: null,
  history: [],
  future: [],
  systemFonts: [],
  availableShells: [],
  alacrittyVersion: '',
  createBackup: true,
  backedUpPaths: [],

  initApp: async () => {
    set({ isLoading: true, error: null });
    try {
      const [loaded, fonts, shells, version] = await Promise.all([
        invoke<LoadedTomlResponse>('load_alacritty_config', { path: null }),
        invoke<string[]>('get_system_fonts').catch(() => ['monospace']),
        invoke<string[]>('get_available_shells').catch(() => ['/bin/bash', '/bin/zsh']),
        invoke<string>('get_alacritty_version').catch(() => 'Alacritty not found'),
      ]);

      set({
        activeFilePath: loaded.path,
        mainConfigPath: loaded.path,
        fileExists: loaded.exists,
        config: loaded.data || {},
        importedFiles: loaded.imported_files || [],
        rawToml: loaded.raw_toml || '',
        isDirty: false,
        isLoading: false,
        history: [],
        future: [],
        systemFonts: fonts,
        availableShells: shells,
        alacrittyVersion: version,
      });
    } catch (err) {
      set({ error: String(err), isLoading: false });
    }
  },

  loadFile: async (path?: string) => {
    if (autoSaveTimer) {
      clearTimeout(autoSaveTimer);
      autoSaveTimer = null;
    }
    set({ isLoading: true, error: null, statusMessage: null });
    try {
      const loaded = await invoke<LoadedTomlResponse>('load_alacritty_config', {
        path: path || null,
      });
      set((state) => ({
        activeFilePath: loaded.path,
        mainConfigPath: path ? state.mainConfigPath : loaded.path,
        fileExists: loaded.exists,
        config: loaded.data || {},
        importedFiles: path ? state.importedFiles : loaded.imported_files || [],
        rawToml: loaded.raw_toml || '',
        isDirty: false,
        isLoading: false,
        history: [],
        future: [],
      }));
    } catch (err) {
      set({ error: String(err), isLoading: false });
    }
  },

  saveConfig: async (silent = false) => {
    const { activeFilePath, config, createBackup, backedUpPaths } = get();
    const shouldBackup =
      createBackup && (!silent || !backedUpPaths.includes(activeFilePath));

    if (!silent) {
      set({ isSaving: true, error: null, statusMessage: null });
    }
    try {
      const saved = await invoke<LoadedTomlResponse>('save_alacritty_config', {
        path: activeFilePath || null,
        data: config,
        createBackup: shouldBackup,
      });
      set((state) => ({
        activeFilePath: saved.path,
        fileExists: saved.exists,
        rawToml: saved.raw_toml || '',
        importedFiles:
          saved.path === state.mainConfigPath
            ? saved.imported_files || []
            : state.importedFiles,
        isDirty: false,
        isSaving: false,
        backedUpPaths: shouldBackup && !state.backedUpPaths.includes(saved.path)
          ? [...state.backedUpPaths, saved.path]
          : state.backedUpPaths,
        statusMessage: silent
          ? state.statusMessage
          : `${TRANSLATIONS[useUiStore.getState().lang].savedMsg}: ${saved.path}`,
      }));
    } catch (err) {
      set({ error: String(err), isSaving: false });
    }
  },

  saveRawTomlText: async (raw: string) => {
    const { activeFilePath } = get();
    set({ isSaving: true, error: null, statusMessage: null });
    try {
      const saved = await invoke<LoadedTomlResponse>('save_raw_toml', {
        path: activeFilePath,
        rawToml: raw,
      });
      set({
        fileExists: saved.exists,
        config: saved.data || {},
        rawToml: saved.raw_toml || '',
        isDirty: false,
        isSaving: false,
        statusMessage: TRANSLATIONS[useUiStore.getState().lang].savedRawMsg,
      });
    } catch (err) {
      set({ error: String(err), isSaving: false });
    }
  },

  generateTomlPreview: async () => {
    const { activeFilePath, config } = get();
    return invoke<string>('preview_generated_toml', {
      path: activeFilePath || null,
      data: config,
    });
  },

  spawnTestWindow: async () => {
    const { mainConfigPath, fileExists, isDirty, saveConfig } = get();
    try {
      if (!fileExists || isDirty) {
        await saveConfig(true);
      }
      await invoke('spawn_alacritty_test', { configPath: mainConfigPath || null });
    } catch (err) {
      set({ error: String(err) });
    }
  },

  setValue: (path: string, value: unknown) => {
    const { config, history, saveConfig } = get();
    const nextConfig = setByPathImmutable(
      config as Record<string, unknown>,
      path,
      value
    ) as AlacrittyConfig;
    set({
      config: nextConfig,
      isDirty: true,
      history: [...history.slice(-49), config],
      future: [],
      statusMessage: null,
    });
    scheduleAutoApply(saveConfig);
  },

  deleteValue: (path: string) => {
    const { config, history, saveConfig } = get();
    const nextConfig = deleteByPathImmutable(
      config as Record<string, unknown>,
      path
    ) as AlacrittyConfig;
    set({
      config: nextConfig,
      isDirty: true,
      history: [...history.slice(-49), config],
      future: [],
      statusMessage: null,
    });
    scheduleAutoApply(saveConfig);
  },

  replaceConfig: (next: AlacrittyConfig) => {
    const { config, history, saveConfig } = get();
    set({
      config: next,
      isDirty: true,
      history: [...history.slice(-49), config],
      future: [],
      statusMessage: null,
    });
    scheduleAutoApply(saveConfig);
  },

  undo: () => {
    const { history, future, config, saveConfig } = get();
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    set({
      config: prev,
      history: history.slice(0, -1),
      future: [config, ...future],
      isDirty: true,
    });
    scheduleAutoApply(saveConfig);
  },

  redo: () => {
    const { history, future, config, saveConfig } = get();
    if (future.length === 0) return;
    const next = future[0];
    set({
      config: next,
      history: [...history, config],
      future: future.slice(1),
      isDirty: true,
    });
    scheduleAutoApply(saveConfig);
  },

  setCreateBackup: (v: boolean) => set({ createBackup: v }),
  clearMessages: () => set({ error: null, statusMessage: null }),
}));
