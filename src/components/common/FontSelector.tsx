import React, { useEffect, useMemo, useState } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { useConfigStore, getByPath } from '../../store/useConfigStore';
import { useUiStore } from '../../store/useUiStore';
import { TRANSLATIONS } from '../../i18n/translations';

interface FontSelectorProps {
  basePath: string;
  defaultStyle: string;
}

export const FontSelector: React.FC<FontSelectorProps> = ({
  basePath,
  defaultStyle,
}) => {
  const config = useConfigStore((s) => s.config);
  const systemFonts = useConfigStore((s) => s.systemFonts);
  const setValue = useConfigStore((s) => s.setValue);
  const lang = useUiStore((s) => s.lang);
  const t = TRANSLATIONS[lang];

  const family = (getByPath(config, `${basePath}.family`) as string) ?? '';
  const style = (getByPath(config, `${basePath}.style`) as string) ?? '';

  const [filterText, setFilterText] = useState('');
  const [availableStyles, setAvailableStyles] = useState<string[]>([
    'Regular',
    'Bold',
    'Italic',
    'Bold Italic',
  ]);

  useEffect(() => {
    if (!family) return;
    invoke<string[]>('get_font_styles', { family })
      .then((styles) => {
        if (styles.length > 0) setAvailableStyles(styles);
      })
      .catch(() => {});
  }, [family]);

  const filteredFonts = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return systemFonts.slice(0, 150);
    return systemFonts.filter((f) => f.toLowerCase().includes(q)).slice(0, 150);
  }, [systemFonts, filterText]);

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div className="space-y-1.5">
        <span className="block text-[11px] text-slate-500 dark:text-zinc-400">{t.font.family}</span>
        <input
          type="text"
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          placeholder={t.search}
          className="h-6 w-full bg-slate-100 px-2 text-[11px] text-slate-700 focus:bg-slate-200/70 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200 dark:focus:bg-zinc-700"
        />
        <select
          value={family}
          onChange={(e) => setValue(`${basePath}.family`, e.target.value)}
          className="h-6 w-full bg-slate-100 px-1.5 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
        >
          <option value="">{t.auto}</option>
          {family && !systemFonts.includes(family) && (
            <option value={family}>{family}</option>
          )}
          {filteredFonts.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
        <input
          type="text"
          value={family}
          onChange={(e) => setValue(`${basePath}.family`, e.target.value)}
          placeholder={t.manual}
          className="h-6 w-full bg-slate-100 px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
        />
      </div>

      <div className="space-y-1.5">
        <span className="block text-[11px] text-slate-500 dark:text-zinc-400">{t.font.style}</span>
        <select
          value={style}
          onChange={(e) => setValue(`${basePath}.style`, e.target.value)}
          className="h-6 w-full bg-slate-100 px-1.5 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
        >
          <option value="">{t.auto} ({defaultStyle})</option>
          {availableStyles.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
        <input
          type="text"
          value={style}
          onChange={(e) => setValue(`${basePath}.style`, e.target.value)}
          placeholder={defaultStyle}
          className="h-6 w-full bg-slate-100 px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
        />
      </div>
    </div>
  );
};
