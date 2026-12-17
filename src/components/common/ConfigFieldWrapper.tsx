import React from 'react';
import { getByPath, useConfigStore } from '../../store/useConfigStore';
import { useUiStore } from '../../store/useUiStore';
import { TRANSLATIONS } from '../../i18n/translations';

interface ConfigFieldWrapperProps {
  path: string;
  label: string;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const ConfigFieldWrapper: React.FC<ConfigFieldWrapperProps> = ({
  path,
  label,
  fullWidth = false,
  children,
}) => {
  const config = useConfigStore((s) => s.config);
  const deleteValue = useConfigStore((s) => s.deleteValue);
  const lang = useUiStore((s) => s.lang);
  const t = TRANSLATIONS[lang];

  const currentValue = getByPath(config, path);
  const isSet = currentValue !== undefined && currentValue !== null;

  if (fullWidth) {
    return (
      <div className="bg-white p-4 dark:bg-zinc-900">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              className={`h-2 w-2 ${
                isSet ? 'bg-sky-400' : 'bg-slate-200 dark:bg-zinc-700'
              }`}
            />
            <span className="text-xs text-slate-800 dark:text-zinc-100">{label}</span>
          </div>
          {isSet && (
            <button
              type="button"
              onClick={() => deleteValue(path)}
              className="bg-slate-100 px-2 py-0.5 text-[11px] text-slate-500 hover:bg-sky-100 hover:text-sky-800 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-sky-400/20 dark:hover:text-sky-300"
            >
              {t.reset}
            </button>
          )}
        </div>
        <div>{children}</div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between gap-4 bg-white px-4 py-3 dark:bg-zinc-900">
      <div className="flex min-w-0 items-center gap-2.5">
        <span
          className={`h-2 w-2 shrink-0 ${
            isSet ? 'bg-sky-400' : 'bg-slate-200 dark:bg-zinc-700'
          }`}
        />
        <span className="truncate text-xs text-slate-700 dark:text-zinc-200">{label}</span>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <div className="flex items-center justify-end">{children}</div>
        <button
          type="button"
          onClick={() => deleteValue(path)}
          disabled={!isSet}
          className={`px-1.5 py-0.5 text-[11px] ${
            isSet
              ? 'text-slate-400 hover:bg-sky-50 hover:text-sky-700 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-sky-300'
              : 'pointer-events-none opacity-0'
          }`}
        >
          {t.reset}
        </button>
      </div>
    </div>
  );
};
