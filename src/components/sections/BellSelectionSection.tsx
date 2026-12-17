import React from 'react';
import { getByPath, useConfigStore } from '../../store/useConfigStore';
import { useUiStore } from '../../store/useUiStore';
import { TRANSLATIONS } from '../../i18n/translations';
import { ConfigFieldWrapper } from '../common/ConfigFieldWrapper';
import { ColorPickerField } from '../common/ColorPickerField';
import { ProgramArgs } from '../../types/alacritty';

const ANIMATIONS = [
  'Ease',
  'EaseOut',
  'EaseOutSine',
  'EaseOutQuad',
  'EaseOutCubic',
  'EaseOutQuart',
  'EaseOutQuint',
  'EaseOutExpo',
  'EaseOutCirc',
  'Linear',
];

export const BellSelectionSection: React.FC = () => {
  const config = useConfigStore((s) => s.config);
  const setValue = useConfigStore((s) => s.setValue);
  const lang = useUiStore((s) => s.lang);
  const t = TRANSLATIONS[lang];

  const animation = (getByPath(config, 'bell.animation') as string) ?? 'Linear';
  const duration = (getByPath(config, 'bell.duration') as number) ?? 0;
  const rawCmd = getByPath(config, 'bell.command');
  const cmdProg =
    typeof rawCmd === 'object' && rawCmd !== null
      ? (rawCmd as ProgramArgs).program ?? ''
      : typeof rawCmd === 'string'
      ? rawCmd
      : '';
  const cmdArgs =
    typeof rawCmd === 'object' && rawCmd !== null
      ? ((rawCmd as ProgramArgs).args ?? []).join(' ')
      : '';

  const semanticChars =
    (getByPath(config, 'selection.semantic_escape_chars') as string) ??
    ',│`|:"\' ()[]{}<>\t';
  const saveToClipboard =
    (getByPath(config, 'selection.save_to_clipboard') as boolean) ?? false;

  const updateBellCmd = (prog: string, args: string) => {
    const argList = args.split(/\s+/).filter(Boolean);
    if (argList.length > 0) {
      setValue('bell.command', { program: prog, args: argList });
    } else {
      setValue('bell.command', prog);
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-px bg-slate-100 dark:bg-zinc-800">
        <div className="divide-y divide-slate-100 bg-white dark:divide-zinc-800 dark:bg-zinc-900">
          <ConfigFieldWrapper path="bell.animation" label={t.bell.animation}>
            <select
              value={animation}
              onChange={(e) => setValue('bell.animation', e.target.value)}
              className="h-6 w-auto min-w-[7.5rem] bg-slate-100 px-2 pr-6 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
            >
              {ANIMATIONS.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </ConfigFieldWrapper>

          <ConfigFieldWrapper path="bell.duration" label={t.bell.duration}>
            <input
              type="number"
              min={0}
              step={25}
              value={duration}
              onChange={(e) => setValue('bell.duration', parseInt(e.target.value, 10) || 0)}
              className="h-6 w-20 bg-slate-100 px-2 text-[11px] tabular-nums text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
            />
          </ConfigFieldWrapper>

          <ConfigFieldWrapper path="bell.command" label={t.bell.command}>
            <div className="flex gap-1.5">
              <input
                type="text"
                value={cmdProg}
                onChange={(e) => updateBellCmd(e.target.value, cmdArgs)}
                placeholder="notify-send"
                className="h-6 w-24 bg-slate-100 px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
              />
              <input
                type="text"
                value={cmdArgs}
                onChange={(e) => updateBellCmd(cmdProg, e.target.value)}
                placeholder={t.shell.args}
                className="h-6 w-20 bg-slate-100 px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
              />
            </div>
          </ConfigFieldWrapper>
        </div>

        <ColorPickerField
          path="bell.color"
          label={t.bell.color}
          defaultColor="#ffffff"
        />
      </div>

      <div className="divide-y divide-slate-100 bg-white dark:divide-zinc-800 dark:bg-zinc-900">
        <ConfigFieldWrapper path="selection.semantic_escape_chars" label={t.bell.escapeChars}>
          <input
            type="text"
            value={semanticChars}
            onChange={(e) => setValue('selection.semantic_escape_chars', e.target.value)}
            className="h-6 w-36 bg-slate-100 px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
          />
        </ConfigFieldWrapper>

        <ConfigFieldWrapper path="selection.save_to_clipboard" label={t.bell.saveClip}>
          <input
            type="checkbox"
            checked={saveToClipboard}
            onChange={(e) => setValue('selection.save_to_clipboard', e.target.checked)}
            className="h-3.5 w-3.5 accent-sky-400"
          />
        </ConfigFieldWrapper>
      </div>
    </div>
  );
};
