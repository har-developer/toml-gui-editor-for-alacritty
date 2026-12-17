import React from 'react';
import { getByPath, useConfigStore } from '../../store/useConfigStore';
import { useUiStore } from '../../store/useUiStore';
import { TRANSLATIONS } from '../../i18n/translations';
import { ConfigFieldWrapper } from '../common/ConfigFieldWrapper';

export const ScrollingSection: React.FC = () => {
  const config = useConfigStore((s) => s.config);
  const setValue = useConfigStore((s) => s.setValue);
  const lang = useUiStore((s) => s.lang);
  const t = TRANSLATIONS[lang];

  const history = (getByPath(config, 'scrolling.history') as number) ?? 10000;
  const multiplier = (getByPath(config, 'scrolling.multiplier') as number) ?? 3;

  return (
    <div className="divide-y divide-slate-100 bg-white dark:divide-zinc-800 dark:bg-zinc-900">
      <ConfigFieldWrapper path="scrolling.history" label={t.scroll.history}>
        <input
          type="number"
          min={0}
          max={100000}
          step={500}
          value={history}
          onChange={(e) => setValue('scrolling.history', parseInt(e.target.value, 10) || 0)}
          className="h-6 w-24 bg-slate-100 px-2 text-[11px] tabular-nums text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
        />
      </ConfigFieldWrapper>

      <ConfigFieldWrapper path="scrolling.multiplier" label={t.scroll.multiplier}>
        <input
          type="number"
          min={1}
          max={50}
          value={multiplier}
          onChange={(e) => setValue('scrolling.multiplier', parseInt(e.target.value, 10) || 1)}
          className="h-6 w-24 bg-slate-100 px-2 text-[11px] tabular-nums text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
        />
      </ConfigFieldWrapper>
    </div>
  );
};
