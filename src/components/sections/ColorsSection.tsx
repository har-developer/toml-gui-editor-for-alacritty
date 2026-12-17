import React, { useState } from 'react';
import { getByPath, useConfigStore } from '../../store/useConfigStore';
import { useUiStore } from '../../store/useUiStore';
import { TRANSLATIONS } from '../../i18n/translations';
import { ALACRITTY_DEFAULTS } from '../../types/defaults';
import { dimHexColor } from '../../utils/colorUtils';
import { ColorPickerField } from '../common/ColorPickerField';
import { ConfigFieldWrapper } from '../common/ConfigFieldWrapper';
import { AnsiColors, IndexedColor } from '../../types/alacritty';

const ANSI_KEYS: (keyof AnsiColors)[] = [
  'black',
  'red',
  'green',
  'yellow',
  'blue',
  'magenta',
  'cyan',
  'white',
];

type ColorTab = 'primary' | 'ansi' | 'extra';

export const ColorsSection: React.FC = () => {
  const config = useConfigStore((s) => s.config);
  const setValue = useConfigStore((s) => s.setValue);
  const lang = useUiStore((s) => s.lang);
  const t = TRANSLATIONS[lang];

  const [tab, setTab] = useState<ColorTab>('primary');
  const [newIndex, setNewIndex] = useState(16);
  const [newIndexColor, setNewIndexColor] = useState('#38bdf8');

  const transparentBgColors =
    (getByPath(config, 'colors.transparent_background_colors') as boolean) ??
    false;
  const drawBoldBright =
    (getByPath(config, 'colors.draw_bold_text_with_bright_colors') as boolean) ??
    false;
  const indexedColors =
    (getByPath(config, 'colors.indexed_colors') as IndexedColor[]) ?? [];

  const generateDimFromNormal = () => {
    const normal = (getByPath(config, 'colors.normal') as AnsiColors) ?? {};
    const defaults = ALACRITTY_DEFAULTS.colors.normal!;
    const dimObj: AnsiColors = {};
    for (const key of ANSI_KEYS) {
      const base = normal[key] ?? defaults[key]!;
      dimObj[key] = dimHexColor(base, 0.65);
    }
    setValue('colors.dim', dimObj);
  };

  const addIndexedColor = () => {
    const clamped = Math.max(16, Math.min(255, Number(newIndex) || 16));
    const filtered = indexedColors.filter((c) => c.index !== clamped);
    setValue(
      'colors.indexed_colors',
      [...filtered, { index: clamped, color: newIndexColor }].sort(
        (a, b) => a.index - b.index
      )
    );
  };

  const removeIndexedColor = (idx: number) => {
    setValue(
      'colors.indexed_colors',
      indexedColors.filter((c) => c.index !== idx)
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            ['primary', t.colors.base],
            ['ansi', t.colors.palette],
            ['extra', t.colors.other],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`px-3 py-1.5 text-xs transition ${
              tab === id
                ? 'bg-sky-400 text-white dark:text-zinc-950'
                : 'bg-white text-slate-600 hover:bg-sky-50 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'primary' && (
        <div className="space-y-4">
          <div>
            <div className="mb-1.5 text-[11px] text-slate-400 dark:text-zinc-500">{t.colors.screen}</div>
            <div className="grid grid-cols-1 gap-px bg-slate-100 dark:bg-zinc-800 lg:grid-cols-2">
              <ColorPickerField
                path="colors.primary.background"
                label={t.colors.bg}
                defaultColor={ALACRITTY_DEFAULTS.colors.primary!.background!}
              />
              <ColorPickerField
                path="colors.primary.foreground"
                label={t.colors.fg}
                defaultColor={ALACRITTY_DEFAULTS.colors.primary!.foreground!}
              />
              <ColorPickerField
                path="colors.primary.dim_foreground"
                label={t.colors.dimFg}
                defaultColor={ALACRITTY_DEFAULTS.colors.primary!.dim_foreground!}
              />
              <ColorPickerField
                path="colors.primary.bright_foreground"
                label={t.colors.brightFg}
                defaultColor={ALACRITTY_DEFAULTS.colors.primary!.bright_foreground!}
              />
            </div>
          </div>

          <div>
            <div className="mb-1.5 text-[11px] text-slate-400 dark:text-zinc-500">{t.colors.cursorSel}</div>
            <div className="grid grid-cols-1 gap-px bg-slate-100 dark:bg-zinc-800 lg:grid-cols-2">
              <ColorPickerField
                path="colors.cursor.text"
                label={t.colors.cursorText}
                defaultColor="CellBackground"
                allowSpecialValues={['CellBackground', 'CellForeground']}
              />
              <ColorPickerField
                path="colors.cursor.cursor"
                label={t.colors.cursorColor}
                defaultColor="CellForeground"
                allowSpecialValues={['CellBackground', 'CellForeground']}
              />
              <ColorPickerField
                path="colors.vi_mode_cursor.text"
                label={t.colors.viText}
                defaultColor="CellBackground"
                allowSpecialValues={['CellBackground', 'CellForeground']}
              />
              <ColorPickerField
                path="colors.vi_mode_cursor.cursor"
                label={t.colors.viColor}
                defaultColor="CellForeground"
                allowSpecialValues={['CellBackground', 'CellForeground']}
              />
              <ColorPickerField
                path="colors.selection.text"
                label={t.colors.selText}
                defaultColor="CellBackground"
                allowSpecialValues={['CellBackground', 'CellForeground']}
              />
              <ColorPickerField
                path="colors.selection.background"
                label={t.colors.selBg}
                defaultColor="CellForeground"
                allowSpecialValues={['CellBackground', 'CellForeground']}
              />
            </div>
          </div>
        </div>
      )}

      {tab === 'ansi' && (
        <div className="space-y-4">
          <div>
            <div className="mb-1.5 text-[11px] text-slate-400 dark:text-zinc-500">{t.colors.normal}</div>
            <div className="grid grid-cols-1 gap-px bg-slate-100 dark:bg-zinc-800 lg:grid-cols-2">
              {ANSI_KEYS.map((key) => (
                <ColorPickerField
                  key={`normal-${key}`}
                  path={`colors.normal.${key}`}
                  label={t.colors[key]}
                  defaultColor={ALACRITTY_DEFAULTS.colors.normal![key]!}
                />
              ))}
            </div>
          </div>

          <div>
            <div className="mb-1.5 text-[11px] text-slate-400 dark:text-zinc-500">{t.colors.bright}</div>
            <div className="grid grid-cols-1 gap-px bg-slate-100 dark:bg-zinc-800 lg:grid-cols-2">
              {ANSI_KEYS.map((key) => (
                <ColorPickerField
                  key={`bright-${key}`}
                  path={`colors.bright.${key}`}
                  label={t.colors[key]}
                  defaultColor={ALACRITTY_DEFAULTS.colors.bright![key]!}
                />
              ))}
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-[11px] text-slate-400 dark:text-zinc-500">{t.colors.dim}</span>
              <button
                type="button"
                onClick={generateDimFromNormal}
                className="bg-sky-100 px-2.5 py-1 text-[11px] text-sky-800 hover:bg-sky-200 dark:bg-sky-400/20 dark:text-sky-300 dark:hover:bg-sky-400/30"
              >
                {t.colors.genDim}
              </button>
            </div>
            <div className="grid grid-cols-1 gap-px bg-slate-100 dark:bg-zinc-800 lg:grid-cols-2">
              {ANSI_KEYS.map((key) => (
                <ColorPickerField
                  key={`dim-${key}`}
                  path={`colors.dim.${key}`}
                  label={t.colors[key]}
                  defaultColor={ALACRITTY_DEFAULTS.colors.dim![key]!}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'extra' && (
        <div className="space-y-4">
          <div>
            <div className="mb-1.5 text-[11px] text-slate-400 dark:text-zinc-500">{t.colors.extraColors}</div>
            <div className="grid grid-cols-1 gap-px bg-slate-100 dark:bg-zinc-800 lg:grid-cols-2">
              <ColorPickerField
                path="colors.search.matches.foreground"
                label={t.colors.searchText}
                defaultColor="#181818"
                allowSpecialValues={['None']}
              />
              <ColorPickerField
                path="colors.search.matches.background"
                label={t.colors.searchBg}
                defaultColor="#ac4242"
                allowSpecialValues={['None']}
              />
              <ColorPickerField
                path="colors.search.focused_match.foreground"
                label={t.colors.focusText}
                defaultColor="#181818"
                allowSpecialValues={['None']}
              />
              <ColorPickerField
                path="colors.search.focused_match.background"
                label={t.colors.focusBg}
                defaultColor="#f4bf75"
                allowSpecialValues={['None']}
              />
              <ColorPickerField
                path="colors.hints.start.foreground"
                label={t.colors.hintStartText}
                defaultColor="#181818"
              />
              <ColorPickerField
                path="colors.hints.start.background"
                label={t.colors.hintStartBg}
                defaultColor="#f4bf75"
              />
              <ColorPickerField
                path="colors.hints.end.foreground"
                label={t.colors.hintEndText}
                defaultColor="#181818"
              />
              <ColorPickerField
                path="colors.hints.end.background"
                label={t.colors.hintEndBg}
                defaultColor="#ac4242"
              />
              <ColorPickerField
                path="colors.line_indicator.foreground"
                label={t.colors.lineText}
                defaultColor="None"
                allowSpecialValues={['None']}
              />
              <ColorPickerField
                path="colors.line_indicator.background"
                label={t.colors.lineBg}
                defaultColor="None"
                allowSpecialValues={['None']}
              />
              <ColorPickerField
                path="colors.footer_bar.foreground"
                label={t.colors.footerText}
                defaultColor="#181818"
              />
              <ColorPickerField
                path="colors.footer_bar.background"
                label={t.colors.footerBg}
                defaultColor="#d8d8d8"
              />
            </div>
          </div>

          <div className="divide-y divide-slate-100 bg-white dark:divide-zinc-800 dark:bg-zinc-900">
            <ConfigFieldWrapper
              path="colors.transparent_background_colors"
              label={t.colors.transBg}
            >
              <input
                type="checkbox"
                checked={transparentBgColors}
                onChange={(e) =>
                  setValue('colors.transparent_background_colors', e.target.checked)
                }
                className="h-3.5 w-3.5 accent-sky-400"
              />
            </ConfigFieldWrapper>

            <ConfigFieldWrapper
              path="colors.draw_bold_text_with_bright_colors"
              label={t.colors.boldBright}
            >
              <input
                type="checkbox"
                checked={drawBoldBright}
                onChange={(e) =>
                  setValue('colors.draw_bold_text_with_bright_colors', e.target.checked)
                }
                className="h-3.5 w-3.5 accent-sky-400"
              />
            </ConfigFieldWrapper>
          </div>

          <ConfigFieldWrapper
            fullWidth
            path="colors.indexed_colors"
            label={t.colors.indexed}
          >
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="number"
                  min={16}
                  max={255}
                  value={newIndex}
                  onChange={(e) => setNewIndex(Number(e.target.value))}
                  className="h-6 w-16 bg-slate-100 px-2 text-[11px] tabular-nums text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
                />
                <input
                  type="color"
                  value={newIndexColor}
                  onChange={(e) => setNewIndexColor(e.target.value)}
                  className="h-6 w-8 cursor-pointer bg-slate-100 dark:bg-zinc-800"
                />
                <input
                  type="text"
                  value={newIndexColor}
                  onChange={(e) => setNewIndexColor(e.target.value)}
                  className="h-6 w-20 bg-slate-100 px-2 text-[11px] tabular-nums text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
                />
                <button
                  type="button"
                  onClick={addIndexedColor}
                  className="h-6 bg-sky-400 px-3 text-[11px] text-white hover:bg-sky-500 dark:text-zinc-950"
                >
                  {t.add}
                </button>
              </div>
              {indexedColors.length > 0 && (
                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                  {indexedColors.map((item) => (
                    <div
                      key={item.index}
                      className="flex items-center justify-between bg-slate-50 px-2.5 py-1.5 text-[11px] dark:bg-zinc-800/60"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="h-3.5 w-3.5 ring-1 ring-black/10 dark:ring-white/15"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="tabular-nums text-slate-700 dark:text-zinc-200">
                          {item.index}: {item.color}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeIndexedColor(item.index)}
                        className="text-[10px] text-slate-400 hover:text-rose-500 dark:text-zinc-500 dark:hover:text-rose-400"
                      >
                        {t.remove}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </ConfigFieldWrapper>
        </div>
      )}
    </div>
  );
};
