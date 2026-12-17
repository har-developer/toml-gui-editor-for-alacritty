import React from 'react';
import { SectionId, useUiStore } from '../../store/useUiStore';
import { useConfigStore } from '../../store/useConfigStore';
import { TRANSLATIONS } from '../../i18n/translations';

const SECTION_IDS: SectionId[] = [
  'colors',
  'window',
  'font',
  'cursor',
  'scrolling',
  'terminal',
  'bell_selection',
  'keyboard',
  'mouse_hints',
  'general',
  'env',
  'debug',
];

const KEYWORDS: Record<SectionId, string> = {
  colors: 'color theme background foreground palette cursor ansi 背景 文字 パレット',
  window: 'window opacity blur padding size position title frame 透明度 ぼかし 余白 枠',
  font: 'font family size bold italic offset glyph 文字 サイズ 太字 斜体',
  cursor: 'cursor shape blink thickness hollow 形 点滅 太さ',
  scrolling: 'scroll history speed multiplier 履歴 スクロール',
  terminal: 'shell zsh bash fish osc52 clipboard シェル',
  bell_selection: 'bell flash sound selection copy 音 フラッシュ 選択',
  keyboard: 'keyboard keys shortcut binding mods action キー',
  mouse_hints: 'mouse hints url link regex マウス リンク',
  general: 'general language theme dark light import folder reload ipc 一般 言語 テーマ',
  env: 'env variable term 環境変数',
  debug: 'debug log timer egl 詳細 ログ',
};

export const Sidebar: React.FC = () => {
  const activeSection = useUiStore((s) => s.activeSection);
  const searchQuery = useUiStore((s) => s.searchQuery);
  const lang = useUiStore((s) => s.lang);
  const setActiveSection = useUiStore((s) => s.setActiveSection);
  const setSearchQuery = useUiStore((s) => s.setSearchQuery);

  const mainConfigPath = useConfigStore((s) => s.mainConfigPath);
  const activeFilePath = useConfigStore((s) => s.activeFilePath);
  const importedFiles = useConfigStore((s) => s.importedFiles);
  const loadFile = useConfigStore((s) => s.loadFile);

  const t = TRANSLATIONS[lang];
  const q = searchQuery.trim().toLowerCase();

  const filteredIds = SECTION_IDS.filter((id) => {
    if (!q) return true;
    return (
      t.sections[id].toLowerCase().includes(q) ||
      KEYWORDS[id].toLowerCase().includes(q)
    );
  });

  return (
    <aside className="flex w-36 shrink-0 flex-col border-r border-slate-100 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <div className="p-2">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t.search}
          className="h-6 w-full bg-slate-100 px-2 text-[11px] text-slate-700 placeholder:text-slate-400 focus:bg-slate-200/70 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200 dark:placeholder:text-zinc-500 dark:focus:bg-zinc-700"
        />
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-2 pb-2">
        {filteredIds.map((id) => {
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveSection(id)}
              className={`block w-full px-2.5 py-2 text-left text-xs transition ${
                isActive
                  ? 'bg-sky-100 text-sky-900 dark:bg-sky-400/15 dark:text-sky-300'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100'
              }`}
            >
              {t.sections[id]}
            </button>
          );
        })}
      </nav>

      {importedFiles.length > 0 && (
        <div className="border-t border-slate-100 p-2 dark:border-zinc-800">
          <div className="mb-1 px-1 text-[10px] text-slate-400 dark:text-zinc-500">{t.files}</div>
          <div className="space-y-0.5">
            <button
              type="button"
              onClick={() => loadFile()}
              className={`w-full truncate px-2 py-1 text-left text-[10px] ${
                activeFilePath === mainConfigPath
                  ? 'bg-sky-100 text-sky-900 dark:bg-sky-400/15 dark:text-sky-300'
                  : 'text-slate-500 hover:bg-slate-100 dark:text-zinc-400 dark:hover:bg-zinc-800'
              }`}
            >
              alacritty.toml
            </button>
            {importedFiles.map((imp) => (
              <button
                key={imp.resolved_path}
                type="button"
                disabled={!imp.exists}
                onClick={() => loadFile(imp.resolved_path)}
                className={`w-full truncate px-2 py-1 text-left text-[10px] ${
                  activeFilePath === imp.resolved_path
                    ? 'bg-sky-100 text-sky-900 dark:bg-sky-400/15 dark:text-sky-300'
                    : imp.exists
                    ? 'text-slate-500 hover:bg-slate-100 dark:text-zinc-400 dark:hover:bg-zinc-800'
                    : 'cursor-not-allowed text-slate-300 dark:text-zinc-700'
                }`}
              >
                {imp.original_spec}
              </button>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
};
