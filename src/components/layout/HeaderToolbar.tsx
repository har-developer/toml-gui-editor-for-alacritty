import React from 'react';
import { useConfigStore } from '../../store/useConfigStore';
import { useUiStore } from '../../store/useUiStore';
import { TRANSLATIONS } from '../../i18n/translations';

export const HeaderToolbar: React.FC = () => {
  const isDirty = useConfigStore((s) => s.isDirty);
  const isSaving = useConfigStore((s) => s.isSaving);
  const history = useConfigStore((s) => s.history);
  const future = useConfigStore((s) => s.future);
  const activeFilePath = useConfigStore((s) => s.activeFilePath);
  const createBackup = useConfigStore((s) => s.createBackup);

  const saveConfig = useConfigStore((s) => s.saveConfig);
  const loadFile = useConfigStore((s) => s.loadFile);
  const undo = useConfigStore((s) => s.undo);
  const redo = useConfigStore((s) => s.redo);
  const spawnTestWindow = useConfigStore((s) => s.spawnTestWindow);
  const setCreateBackup = useConfigStore((s) => s.setCreateBackup);

  const setShowTomlModal = useUiStore((s) => s.setShowTomlModal);
  const lang = useUiStore((s) => s.lang);
  const t = TRANSLATIONS[lang];

  return (
    <header className="flex h-10 shrink-0 items-center justify-between gap-2 border-b border-slate-100 bg-white px-4 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="text-xs text-slate-800 dark:text-zinc-100">{t.appTitle}</span>
        {isDirty && (
          <span className="shrink-0 bg-sky-100 px-1.5 py-0.5 text-[10px] text-sky-700 dark:bg-sky-400/20 dark:text-sky-300">
            {t.unsaved}
          </span>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={undo}
          disabled={history.length === 0}
          className="px-2 py-1 text-[11px] text-slate-600 hover:bg-slate-100 disabled:opacity-30 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {t.undo}
        </button>
        <button
          type="button"
          onClick={redo}
          disabled={future.length === 0}
          className="px-2 py-1 text-[11px] text-slate-600 hover:bg-slate-100 disabled:opacity-30 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {t.redo}
        </button>

        <label className="flex cursor-pointer items-center gap-1 px-2 py-1 text-[11px] text-slate-500 hover:bg-slate-100 dark:text-zinc-400 dark:hover:bg-zinc-800">
          <input
            type="checkbox"
            checked={createBackup}
            onChange={(e) => setCreateBackup(e.target.checked)}
            className="h-3 w-3 accent-sky-400"
          />
          <span>{t.backup}</span>
        </label>

        <button
          type="button"
          onClick={() => loadFile(activeFilePath)}
          className="px-2 py-1 text-[11px] text-slate-600 hover:bg-slate-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {t.reload}
        </button>

        <button
          type="button"
          onClick={() => setShowTomlModal(true)}
          className="px-2 py-1 text-[11px] text-slate-600 hover:bg-slate-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {t.toml}
        </button>

        <button
          type="button"
          onClick={spawnTestWindow}
          className="bg-sky-100 px-2.5 py-1 text-[11px] text-sky-800 hover:bg-sky-200 dark:bg-sky-400/20 dark:text-sky-300 dark:hover:bg-sky-400/30"
        >
          {t.launch}
        </button>

        <button
          type="button"
          onClick={() => saveConfig(false)}
          disabled={isSaving}
          className={`px-3 py-1 text-[11px] transition ${
            isDirty
              ? 'bg-sky-400 text-white hover:bg-sky-500 dark:text-zinc-950'
              : 'bg-sky-300 text-white hover:bg-sky-400 dark:bg-sky-400/80 dark:text-zinc-950'
          }`}
        >
          {isSaving ? t.saving : t.save}
        </button>
      </div>
    </header>
  );
};
