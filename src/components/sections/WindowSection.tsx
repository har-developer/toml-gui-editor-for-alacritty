import React from 'react';
import { getByPath, useConfigStore } from '../../store/useConfigStore';
import { useUiStore } from '../../store/useUiStore';
import { TRANSLATIONS } from '../../i18n/translations';
import { ConfigFieldWrapper } from '../common/ConfigFieldWrapper';

export const WindowSection: React.FC = () => {
  const config = useConfigStore((s) => s.config);
  const setValue = useConfigStore((s) => s.setValue);
  const lang = useUiStore((s) => s.lang);
  const t = TRANSLATIONS[lang];

  const opacity = (getByPath(config, 'window.opacity') as number) ?? 1.0;
  const blur = (getByPath(config, 'window.blur') as boolean) ?? false;
  const paddingX = (getByPath(config, 'window.padding.x') as number) ?? 0;
  const paddingY = (getByPath(config, 'window.padding.y') as number) ?? 0;
  const dynamicPadding = (getByPath(config, 'window.dynamic_padding') as boolean) ?? false;
  const cols = (getByPath(config, 'window.dimensions.columns') as number) ?? 0;
  const lines = (getByPath(config, 'window.dimensions.lines') as number) ?? 0;
  const posX = (getByPath(config, 'window.position.x') as number) ?? 0;
  const posY = (getByPath(config, 'window.position.y') as number) ?? 0;
  const decorations = (getByPath(config, 'window.decorations') as string) ?? 'Full';
  const startupMode = (getByPath(config, 'window.startup_mode') as string) ?? 'Windowed';
  const title = (getByPath(config, 'window.title') as string) ?? 'Alacritty';
  const dynamicTitle = (getByPath(config, 'window.dynamic_title') as boolean) ?? true;
  const classInstance = (getByPath(config, 'window.class.instance') as string) ?? 'Alacritty';
  const classGeneral = (getByPath(config, 'window.class.general') as string) ?? 'Alacritty';
  const themeVariant = (getByPath(config, 'window.decorations_theme_variant') as string) ?? 'None';
  const resizeIncrements = (getByPath(config, 'window.resize_increments') as boolean) ?? false;
  const optionAsAlt = (getByPath(config, 'window.option_as_alt') as string) ?? 'None';

  return (
    <div className="space-y-4">
      <div className="divide-y divide-slate-100 bg-white dark:divide-zinc-800 dark:bg-zinc-900">
        <ConfigFieldWrapper path="window.opacity" label={t.window.opacity}>
          <div className="flex w-44 items-center gap-2">
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={opacity}
              onChange={(e) => setValue('window.opacity', parseFloat(e.target.value))}
              className="flex-1"
            />
            <input
              type="number"
              min={0}
              max={1}
              step={0.05}
              value={opacity}
              onChange={(e) => setValue('window.opacity', parseFloat(e.target.value) || 0)}
              className="h-6 w-14 bg-slate-100 px-1.5 text-[11px] tabular-nums text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
            />
          </div>
        </ConfigFieldWrapper>

        <ConfigFieldWrapper path="window.blur" label={t.window.blur}>
          <input
            type="checkbox"
            checked={blur}
            onChange={(e) => setValue('window.blur', e.target.checked)}
            className="h-3.5 w-3.5 accent-sky-400"
          />
        </ConfigFieldWrapper>

        <ConfigFieldWrapper path="window.padding" label={t.window.padding}>
          <div className="flex items-center gap-1.5">
            <input
              type="number"
              min={0}
              value={paddingX}
              onChange={(e) => setValue('window.padding.x', parseInt(e.target.value, 10) || 0)}
              className="h-6 w-14 bg-slate-100 px-1.5 text-[11px] tabular-nums text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
            />
            <span className="text-[11px] text-slate-400 dark:text-zinc-500">/</span>
            <input
              type="number"
              min={0}
              value={paddingY}
              onChange={(e) => setValue('window.padding.y', parseInt(e.target.value, 10) || 0)}
              className="h-6 w-14 bg-slate-100 px-1.5 text-[11px] tabular-nums text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
            />
          </div>
        </ConfigFieldWrapper>

        <ConfigFieldWrapper path="window.dynamic_padding" label={t.window.dynPadding}>
          <input
            type="checkbox"
            checked={dynamicPadding}
            onChange={(e) => setValue('window.dynamic_padding', e.target.checked)}
            className="h-3.5 w-3.5 accent-sky-400"
          />
        </ConfigFieldWrapper>
      </div>

      <div className="divide-y divide-slate-100 bg-white dark:divide-zinc-800 dark:bg-zinc-900">
        <ConfigFieldWrapper path="window.dimensions" label={t.window.dimensions}>
          <div className="flex items-center gap-1.5">
            <input
              type="number"
              min={0}
              value={cols}
              onChange={(e) =>
                setValue('window.dimensions.columns', parseInt(e.target.value, 10) || 0)
              }
              className="h-6 w-14 bg-slate-100 px-1.5 text-[11px] tabular-nums text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
            />
            <span className="text-[11px] text-slate-400 dark:text-zinc-500">/</span>
            <input
              type="number"
              min={0}
              value={lines}
              onChange={(e) =>
                setValue('window.dimensions.lines', parseInt(e.target.value, 10) || 0)
              }
              className="h-6 w-14 bg-slate-100 px-1.5 text-[11px] tabular-nums text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
            />
          </div>
        </ConfigFieldWrapper>

        <ConfigFieldWrapper path="window.position" label={t.window.position}>
          <div className="flex items-center gap-1.5">
            <input
              type="number"
              value={posX}
              onChange={(e) =>
                setValue('window.position.x', parseInt(e.target.value, 10) || 0)
              }
              className="h-6 w-14 bg-slate-100 px-1.5 text-[11px] tabular-nums text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
            />
            <span className="text-[11px] text-slate-400 dark:text-zinc-500">/</span>
            <input
              type="number"
              value={posY}
              onChange={(e) =>
                setValue('window.position.y', parseInt(e.target.value, 10) || 0)
              }
              className="h-6 w-14 bg-slate-100 px-1.5 text-[11px] tabular-nums text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
            />
          </div>
        </ConfigFieldWrapper>

        <ConfigFieldWrapper path="window.startup_mode" label={t.window.startup}>
          <select
            value={startupMode}
            onChange={(e) => setValue('window.startup_mode', e.target.value)}
            className="h-6 w-auto min-w-[7.5rem] bg-slate-100 px-2 pr-6 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
          >
            <option value="Windowed">{t.window.windowed}</option>
            <option value="Maximized">{t.window.maximized}</option>
            <option value="Fullscreen">{t.window.fullscreen}</option>
            <option value="SimpleFullscreen">{t.window.simpleFullscreen}</option>
          </select>
        </ConfigFieldWrapper>

        <ConfigFieldWrapper path="window.resize_increments" label={t.window.resizeInc}>
          <input
            type="checkbox"
            checked={resizeIncrements}
            onChange={(e) => setValue('window.resize_increments', e.target.checked)}
            className="h-3.5 w-3.5 accent-sky-400"
          />
        </ConfigFieldWrapper>
      </div>

      <div className="divide-y divide-slate-100 bg-white dark:divide-zinc-800 dark:bg-zinc-900">
        <ConfigFieldWrapper path="window.decorations" label={t.window.decorations}>
          <select
            value={decorations}
            onChange={(e) => setValue('window.decorations', e.target.value)}
            className="h-6 w-auto min-w-[7.5rem] bg-slate-100 px-2 pr-6 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
          >
            <option value="Full">{t.window.full}</option>
            <option value="None">{t.none}</option>
            <option value="Transparent">{t.window.transparent}</option>
            <option value="Buttonless">{t.window.buttonless}</option>
          </select>
        </ConfigFieldWrapper>

        <ConfigFieldWrapper path="window.decorations_theme_variant" label={t.window.theme}>
          <select
            value={themeVariant}
            onChange={(e) => setValue('window.decorations_theme_variant', e.target.value)}
            className="h-6 w-auto min-w-[7.5rem] bg-slate-100 px-2 pr-6 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
          >
            <option value="None">{t.auto}</option>
            <option value="Dark">{t.window.dark}</option>
            <option value="Light">{t.window.light}</option>
          </select>
        </ConfigFieldWrapper>

        <ConfigFieldWrapper path="window.title" label={t.window.title}>
          <input
            type="text"
            value={title}
            onChange={(e) => setValue('window.title', e.target.value)}
            className="h-6 w-32 bg-slate-100 px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
          />
        </ConfigFieldWrapper>

        <ConfigFieldWrapper path="window.dynamic_title" label={t.window.dynTitle}>
          <input
            type="checkbox"
            checked={dynamicTitle}
            onChange={(e) => setValue('window.dynamic_title', e.target.checked)}
            className="h-3.5 w-3.5 accent-sky-400"
          />
        </ConfigFieldWrapper>

        <ConfigFieldWrapper path="window.class" label={t.window.appClass}>
          <div className="flex items-center gap-1.5">
            <input
              type="text"
              value={classInstance}
              onChange={(e) => setValue('window.class.instance', e.target.value)}
              className="h-6 w-20 bg-slate-100 px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
            />
            <input
              type="text"
              value={classGeneral}
              onChange={(e) => setValue('window.class.general', e.target.value)}
              className="h-6 w-20 bg-slate-100 px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
            />
          </div>
        </ConfigFieldWrapper>

        <ConfigFieldWrapper path="window.option_as_alt" label={t.window.optAlt}>
          <select
            value={optionAsAlt}
            onChange={(e) => setValue('window.option_as_alt', e.target.value)}
            className="h-6 w-auto min-w-[7.5rem] bg-slate-100 px-2 pr-6 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
          >
            <option value="None">{t.none}</option>
            <option value="OnlyLeft">{t.window.leftOnly}</option>
            <option value="OnlyRight">{t.window.rightOnly}</option>
            <option value="Both">{t.window.both}</option>
          </select>
        </ConfigFieldWrapper>
      </div>
    </div>
  );
};
