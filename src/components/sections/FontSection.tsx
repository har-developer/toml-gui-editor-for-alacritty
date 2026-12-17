import React, { useState } from 'react';
import { getByPath, useConfigStore } from '../../store/useConfigStore';
import { useUiStore } from '../../store/useUiStore';
import { TRANSLATIONS } from '../../i18n/translations';
import { ConfigFieldWrapper } from '../common/ConfigFieldWrapper';
import { FontSelector } from '../common/FontSelector';

type FontWeightTab = 'normal' | 'bold' | 'italic' | 'bold_italic';

export const FontSection: React.FC = () => {
  const config = useConfigStore((s) => s.config);
  const setValue = useConfigStore((s) => s.setValue);
  const lang = useUiStore((s) => s.lang);
  const t = TRANSLATIONS[lang];

  const [weightTab, setWeightTab] = useState<FontWeightTab>('normal');

  const size = (getByPath(config, 'font.size') as number) ?? 11.25;
  const builtinBox = (getByPath(config, 'font.builtin_box_drawing') as boolean) ?? true;
  const offsetX = (getByPath(config, 'font.offset.x') as number) ?? 0;
  const offsetY = (getByPath(config, 'font.offset.y') as number) ?? 0;
  const glyphX = (getByPath(config, 'font.glyph_offset.x') as number) ?? 0;
  const glyphY = (getByPath(config, 'font.glyph_offset.y') as number) ?? 0;

  const weightMeta: Record<FontWeightTab, { label: string; defStyle: string }> = {
    normal: { label: t.font.normal, defStyle: 'Regular' },
    bold: { label: t.font.bold, defStyle: 'Bold' },
    italic: { label: t.font.italic, defStyle: 'Italic' },
    bold_italic: { label: t.font.boldItalic, defStyle: 'Bold Italic' },
  };

  return (
    <div className="space-y-4">
      <div className="divide-y divide-slate-100 bg-white dark:divide-zinc-800 dark:bg-zinc-900">
        <ConfigFieldWrapper path="font.size" label={t.font.size}>
          <div className="flex w-44 items-center gap-2">
            <input
              type="range"
              min={6}
              max={32}
              step={0.25}
              value={size}
              onChange={(e) => setValue('font.size', parseFloat(e.target.value))}
              className="flex-1"
            />
            <input
              type="number"
              min={1}
              step={0.25}
              value={size}
              onChange={(e) => setValue('font.size', parseFloat(e.target.value) || 11.25)}
              className="h-6 w-14 bg-slate-100 px-1.5 text-[11px] tabular-nums text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
            />
          </div>
        </ConfigFieldWrapper>

        <ConfigFieldWrapper path="font.builtin_box_drawing" label={t.font.boxDrawing}>
          <input
            type="checkbox"
            checked={builtinBox}
            onChange={(e) => setValue('font.builtin_box_drawing', e.target.checked)}
            className="h-3.5 w-3.5 accent-sky-400"
          />
        </ConfigFieldWrapper>

        <ConfigFieldWrapper path="font.offset" label={t.font.offset}>
          <div className="flex items-center gap-1.5">
            <input
              type="number"
              value={offsetX}
              onChange={(e) => setValue('font.offset.x', parseInt(e.target.value, 10) || 0)}
              className="h-6 w-14 bg-slate-100 px-1.5 text-[11px] tabular-nums text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
            />
            <span className="text-[11px] text-slate-400 dark:text-zinc-500">/</span>
            <input
              type="number"
              value={offsetY}
              onChange={(e) => setValue('font.offset.y', parseInt(e.target.value, 10) || 0)}
              className="h-6 w-14 bg-slate-100 px-1.5 text-[11px] tabular-nums text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
            />
          </div>
        </ConfigFieldWrapper>

        <ConfigFieldWrapper path="font.glyph_offset" label={t.font.glyphOffset}>
          <div className="flex items-center gap-1.5">
            <input
              type="number"
              value={glyphX}
              onChange={(e) => setValue('font.glyph_offset.x', parseInt(e.target.value, 10) || 0)}
              className="h-6 w-14 bg-slate-100 px-1.5 text-[11px] tabular-nums text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
            />
            <span className="text-[11px] text-slate-400 dark:text-zinc-500">/</span>
            <input
              type="number"
              value={glyphY}
              onChange={(e) => setValue('font.glyph_offset.y', parseInt(e.target.value, 10) || 0)}
              className="h-6 w-14 bg-slate-100 px-1.5 text-[11px] tabular-nums text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
            />
          </div>
        </ConfigFieldWrapper>
      </div>

      <div className="space-y-2.5">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(weightMeta) as FontWeightTab[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setWeightTab(key)}
              className={`px-3 py-1.5 text-xs transition ${
                weightTab === key
                  ? 'bg-sky-400 text-white dark:text-zinc-950'
                  : 'bg-white text-slate-600 hover:bg-sky-50 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
              }`}
            >
              {weightMeta[key].label}
            </button>
          ))}
        </div>

        <ConfigFieldWrapper
          fullWidth
          path={`font.${weightTab}`}
          label={weightMeta[weightTab].label}
        >
          <FontSelector
            basePath={`font.${weightTab}`}
            defaultStyle={weightMeta[weightTab].defStyle}
          />
        </ConfigFieldWrapper>
      </div>
    </div>
  );
};
