import React, { useState } from 'react';
import { getByPath, useConfigStore } from '../../store/useConfigStore';
import { ThemeMode, useUiStore } from '../../store/useUiStore';
import { Lang, TRANSLATIONS } from '../../i18n/translations';
import { ConfigFieldWrapper } from '../common/ConfigFieldWrapper';

export const GeneralSection: React.FC = () => {
  const config = useConfigStore((s) => s.config);
  const importedFiles = useConfigStore((s) => s.importedFiles);
  const setValue = useConfigStore((s) => s.setValue);
  const deleteValue = useConfigStore((s) => s.deleteValue);
  const loadFile = useConfigStore((s) => s.loadFile);

  const lang = useUiStore((s) => s.lang);
  const setLang = useUiStore((s) => s.setLang);
  const theme = useUiStore((s) => s.theme);
  const setTheme = useUiStore((s) => s.setTheme);
  const autoApply = useUiStore((s) => s.autoApply);
  const setAutoApply = useUiStore((s) => s.setAutoApply);
  const t = TRANSLATIONS[lang];

  const imports = (getByPath(config, 'general.import') as string[]) ?? [];
  const workingDir = (getByPath(config, 'general.working_directory') as string) ?? 'None';
  const liveReload = (getByPath(config, 'general.live_config_reload') as boolean) ?? true;
  const ipcSocket = (getByPath(config, 'general.ipc_socket') as boolean) ?? true;

  const [newImportPath, setNewImportPath] = useState('');

  const addImport = () => {
    const trimmed = newImportPath.trim();
    if (!trimmed) return;
    setValue('general.import', [...imports, trimmed]);
    setNewImportPath('');
  };

  const removeImport = (idx: number) => {
    const next = imports.filter((_, i) => i !== idx);
    if (next.length === 0) deleteValue('general.import');
    else setValue('general.import', next);
  };

  return (
    <div className="space-y-4">
      <div className="divide-y divide-slate-100 bg-white dark:divide-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center justify-between px-4 py-3">
          <span className="text-xs text-slate-700 dark:text-zinc-200">{t.general.language}</span>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as Lang)}
            className="h-6 w-auto min-w-[7.5rem] bg-slate-100 px-2 pr-6 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
          >
            <option value="en">English</option>
            <option value="ja">日本語</option>
          </select>
        </div>

        <div className="flex items-center justify-between px-4 py-3">
          <span className="text-xs text-slate-700 dark:text-zinc-200">{t.general.theme}</span>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as ThemeMode)}
            className="h-6 w-auto min-w-[7.5rem] bg-slate-100 px-2 pr-6 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
          >
            <option value="light">{t.general.themeLight}</option>
            <option value="dark">{t.general.themeDark}</option>
          </select>
        </div>

        <div className="flex items-center justify-between px-4 py-3">
          <span className="text-xs text-slate-700 dark:text-zinc-200">{t.general.autoApply}</span>
          <input
            type="checkbox"
            checked={autoApply}
            onChange={(e) => setAutoApply(e.target.checked)}
            className="h-3.5 w-3.5 accent-sky-400"
          />
        </div>
      </div>

      <ConfigFieldWrapper fullWidth path="general.import" label={t.general.imports}>
        <div className="space-y-2">
          <div className="flex gap-2">
            <input
              type="text"
              value={newImportPath}
              onChange={(e) => setNewImportPath(e.target.value)}
              placeholder="~/.config/alacritty/theme.toml"
              className="h-6 flex-1 bg-slate-100 px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
            />
            <button
              type="button"
              onClick={addImport}
              className="h-6 bg-sky-400 px-3 text-[11px] text-white hover:bg-sky-500 dark:text-zinc-950"
            >
              {t.add}
            </button>
          </div>

          {imports.map((imp, idx) => {
            const matched = importedFiles.find((f) => f.original_spec === imp);
            return (
              <div
                key={idx}
                className="flex items-center justify-between bg-slate-50 px-3 py-1.5 text-[11px] dark:bg-zinc-800/50"
              >
                <div className="flex items-center gap-2 truncate">
                  <span className="truncate text-slate-700 dark:text-zinc-200">{imp}</span>
                  {matched && (
                    <span
                      className={`px-1.5 py-0.5 text-[10px] ${
                        matched.exists
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                      }`}
                    >
                      {matched.exists ? t.general.exists : t.general.missing}
                    </span>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-2.5">
                  {matched && matched.exists && (
                    <button
                      type="button"
                      onClick={() => loadFile(matched.resolved_path)}
                      className="text-[11px] text-sky-600 hover:underline dark:text-sky-400"
                    >
                      {t.open}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => removeImport(idx)}
                    className="text-[11px] text-slate-400 hover:text-rose-500 dark:text-zinc-500 dark:hover:text-rose-400"
                  >
                    {t.remove}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </ConfigFieldWrapper>

      <div className="divide-y divide-slate-100 bg-white dark:divide-zinc-800 dark:bg-zinc-900">
        <ConfigFieldWrapper path="general.working_directory" label={t.general.workDir}>
          <input
            type="text"
            value={workingDir}
            onChange={(e) => setValue('general.working_directory', e.target.value)}
            className="h-6 w-36 bg-slate-100 px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
          />
        </ConfigFieldWrapper>

        <ConfigFieldWrapper path="general.live_config_reload" label={t.general.liveReload}>
          <input
            type="checkbox"
            checked={liveReload}
            onChange={(e) => setValue('general.live_config_reload', e.target.checked)}
            className="h-3.5 w-3.5 accent-sky-400"
          />
        </ConfigFieldWrapper>

        <ConfigFieldWrapper path="general.ipc_socket" label={t.general.ipc}>
          <input
            type="checkbox"
            checked={ipcSocket}
            onChange={(e) => setValue('general.ipc_socket', e.target.checked)}
            className="h-3.5 w-3.5 accent-sky-400"
          />
        </ConfigFieldWrapper>
      </div>
    </div>
  );
};
