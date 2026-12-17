import React, { useState } from 'react';
import { getByPath, useConfigStore } from '../../store/useConfigStore';
import { useUiStore } from '../../store/useUiStore';
import { TRANSLATIONS } from '../../i18n/translations';
import { ConfigFieldWrapper } from '../common/ConfigFieldWrapper';

export const EnvSection: React.FC = () => {
  const config = useConfigStore((s) => s.config);
  const setValue = useConfigStore((s) => s.setValue);
  const deleteValue = useConfigStore((s) => s.deleteValue);
  const lang = useUiStore((s) => s.lang);
  const t = TRANSLATIONS[lang];

  const envMap = (getByPath(config, 'env') as Record<string, string>) ?? {};
  const entries = Object.entries(envMap);

  const [newKey, setNewKey] = useState('');
  const [newVal, setNewVal] = useState('');

  const addEnv = (k = newKey, v = newVal) => {
    const key = k.trim();
    if (!key) return;
    setValue('env', { ...envMap, [key]: v });
    if (k === newKey) {
      setNewKey('');
      setNewVal('');
    }
  };

  const removeEnv = (key: string) => {
    const next = { ...envMap };
    delete next[key];
    if (Object.keys(next).length === 0) deleteValue('env');
    else setValue('env', next);
  };

  return (
    <ConfigFieldWrapper fullWidth path="env" label={t.env.vars}>
      <div className="space-y-2.5">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
          <input
            type="text"
            value={newKey}
            onChange={(e) => setNewKey(e.target.value)}
            placeholder={t.env.name}
            className="h-6 sm:col-span-2 bg-slate-100 px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
          />
          <input
            type="text"
            value={newVal}
            onChange={(e) => setNewVal(e.target.value)}
            placeholder={t.env.value}
            className="h-6 sm:col-span-2 bg-slate-100 px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
          />
          <button
            type="button"
            onClick={() => addEnv()}
            className="h-6 bg-sky-400 px-3 text-[11px] text-white hover:bg-sky-500 dark:text-zinc-950"
          >
            {t.add}
          </button>
        </div>

        <div className="space-y-1.5">
          {entries.map(([k, v]) => (
            <div
              key={k}
              className="grid grid-cols-1 gap-2 bg-slate-50 p-2 dark:bg-zinc-800/50 sm:grid-cols-5"
            >
              <div className="sm:col-span-2 flex items-center text-[11px] text-sky-700 dark:text-sky-400">
                {k}
              </div>
              <input
                type="text"
                value={v}
                onChange={(e) => setValue(`env.${k}`, e.target.value)}
                className="h-6 sm:col-span-2 bg-white px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-900 dark:text-zinc-200"
              />
              <button
                type="button"
                onClick={() => removeEnv(k)}
                className="h-6 bg-white px-2 text-[11px] text-rose-500 hover:bg-rose-50 dark:bg-zinc-900 dark:text-rose-400 dark:hover:bg-rose-950/60"
              >
                {t.remove}
              </button>
            </div>
          ))}
        </div>
      </div>
    </ConfigFieldWrapper>
  );
};
