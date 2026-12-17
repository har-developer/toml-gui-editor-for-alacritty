import React from 'react';
import { getByPath, useConfigStore } from '../../store/useConfigStore';
import { useUiStore } from '../../store/useUiStore';
import { TRANSLATIONS } from '../../i18n/translations';
import { ConfigFieldWrapper } from '../common/ConfigFieldWrapper';

export const CursorSection: React.FC = () => {
  const config = useConfigStore((s) => s.config);
  const setValue = useConfigStore((s) => s.setValue);
  const lang = useUiStore((s) => s.lang);
  const t = TRANSLATIONS[lang];

  const shape = (getByPath(config, 'cursor.style.shape') as string) ?? 'Block';
  const blinking = (getByPath(config, 'cursor.style.blinking') as string) ?? 'Off';
  const viShape = (getByPath(config, 'cursor.vi_mode_style.shape') as string) ?? 'Block';
  const viBlinking = (getByPath(config, 'cursor.vi_mode_style.blinking') as string) ?? 'Off';
  const blinkInterval = (getByPath(config, 'cursor.blink_interval') as number) ?? 750;
  const blinkTimeout = (getByPath(config, 'cursor.blink_timeout') as number) ?? 5;
  const unfocusedHollow = (getByPath(config, 'cursor.unfocused_hollow') as boolean) ?? true;
  const thickness = (getByPath(config, 'cursor.thickness') as number) ?? 0.15;

  return (
    <div className="divide-y divide-slate-100 bg-white dark:divide-zinc-800 dark:bg-zinc-900">
      <ConfigFieldWrapper path="cursor.style.shape" label={t.cursor.shape}>
        <select
          value={shape}
          onChange={(e) => setValue('cursor.style.shape', e.target.value)}
          className="h-6 w-auto min-w-[7.5rem] bg-slate-100 px-2 pr-6 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
        >
          <option value="Block">{t.cursor.block}</option>
          <option value="Underline">{t.cursor.underline}</option>
          <option value="Beam">{t.cursor.beam}</option>
        </select>
      </ConfigFieldWrapper>

      <ConfigFieldWrapper path="cursor.style.blinking" label={t.cursor.blinking}>
        <select
          value={blinking}
          onChange={(e) => setValue('cursor.style.blinking', e.target.value)}
          className="h-6 w-auto min-w-[7.5rem] bg-slate-100 px-2 pr-6 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
        >
          <option value="Never">{t.cursor.never}</option>
          <option value="Off">{t.cursor.off}</option>
          <option value="On">{t.cursor.on}</option>
          <option value="Always">{t.cursor.always}</option>
        </select>
      </ConfigFieldWrapper>

      <ConfigFieldWrapper path="cursor.vi_mode_style.shape" label={t.cursor.viShape}>
        <select
          value={viShape}
          onChange={(e) => setValue('cursor.vi_mode_style.shape', e.target.value)}
          className="h-6 w-auto min-w-[7.5rem] bg-slate-100 px-2 pr-6 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
        >
          <option value="Block">{t.cursor.block}</option>
          <option value="Underline">{t.cursor.underline}</option>
          <option value="Beam">{t.cursor.beam}</option>
        </select>
      </ConfigFieldWrapper>

      <ConfigFieldWrapper path="cursor.vi_mode_style.blinking" label={t.cursor.viBlinking}>
        <select
          value={viBlinking}
          onChange={(e) => setValue('cursor.vi_mode_style.blinking', e.target.value)}
          className="h-6 w-auto min-w-[7.5rem] bg-slate-100 px-2 pr-6 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
        >
          <option value="Never">{t.cursor.never}</option>
          <option value="Off">{t.cursor.off}</option>
          <option value="On">{t.cursor.on}</option>
          <option value="Always">{t.cursor.always}</option>
        </select>
      </ConfigFieldWrapper>

      <ConfigFieldWrapper path="cursor.thickness" label={t.cursor.thickness}>
        <div className="flex w-44 items-center gap-2">
          <input
            type="range"
            min={0.05}
            max={1}
            step={0.05}
            value={thickness}
            onChange={(e) => setValue('cursor.thickness', parseFloat(e.target.value))}
            className="flex-1"
          />
          <input
            type="number"
            min={0}
            max={1}
            step={0.05}
            value={thickness}
            onChange={(e) => setValue('cursor.thickness', parseFloat(e.target.value) || 0.15)}
            className="h-6 w-14 bg-slate-100 px-1.5 text-[11px] tabular-nums text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
          />
        </div>
      </ConfigFieldWrapper>

      <ConfigFieldWrapper path="cursor.blink_interval" label={t.cursor.interval}>
        <input
          type="number"
          min={50}
          step={50}
          value={blinkInterval}
          onChange={(e) =>
            setValue('cursor.blink_interval', parseInt(e.target.value, 10) || 750)
          }
          className="h-6 w-20 bg-slate-100 px-2 text-[11px] tabular-nums text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
        />
      </ConfigFieldWrapper>

      <ConfigFieldWrapper path="cursor.blink_timeout" label={t.cursor.timeout}>
        <input
          type="number"
          min={0}
          value={blinkTimeout}
          onChange={(e) =>
            setValue('cursor.blink_timeout', parseInt(e.target.value, 10) || 0)
          }
          className="h-6 w-20 bg-slate-100 px-2 text-[11px] tabular-nums text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
        />
      </ConfigFieldWrapper>

      <ConfigFieldWrapper path="cursor.unfocused_hollow" label={t.cursor.hollow}>
        <input
          type="checkbox"
          checked={unfocusedHollow}
          onChange={(e) => setValue('cursor.unfocused_hollow', e.target.checked)}
          className="h-3.5 w-3.5 accent-sky-400"
        />
      </ConfigFieldWrapper>
    </div>
  );
};
