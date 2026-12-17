import React from 'react';
import { getByPath, useConfigStore } from '../../store/useConfigStore';
import { useUiStore } from '../../store/useUiStore';
import { TRANSLATIONS } from '../../i18n/translations';
import { ProgramArgs } from '../../types/alacritty';
import { ConfigFieldWrapper } from '../common/ConfigFieldWrapper';

export const TerminalSection: React.FC = () => {
  const config = useConfigStore((s) => s.config);
  const availableShells = useConfigStore((s) => s.availableShells);
  const setValue = useConfigStore((s) => s.setValue);
  const lang = useUiStore((s) => s.lang);
  const t = TRANSLATIONS[lang];

  const rawShell = getByPath(config, 'terminal.shell');
  const osc52 = (getByPath(config, 'terminal.osc52') as string) ?? 'OnlyCopy';

  const isObj = typeof rawShell === 'object' && rawShell !== null;
  const program = isObj
    ? (rawShell as ProgramArgs).program ?? ''
    : typeof rawShell === 'string'
    ? rawShell
    : '';
  const argsStr = isObj ? ((rawShell as ProgramArgs).args ?? []).join(' ') : '';

  const updateShell = (nextProg: string, nextArgsStr: string) => {
    const trimmedArgs = nextArgsStr
      .split(/\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (trimmedArgs.length > 0) {
      setValue('terminal.shell', { program: nextProg, args: trimmedArgs });
    } else {
      setValue('terminal.shell', nextProg);
    }
  };

  return (
    <div className="space-y-4">
      <ConfigFieldWrapper fullWidth path="terminal.shell" label={t.shell.program}>
        <div className="space-y-2.5">
          <div className="flex flex-wrap gap-1.5">
            {availableShells.map((sh) => (
              <button
                key={sh}
                type="button"
                onClick={() => updateShell(sh, argsStr)}
                className={`px-2.5 py-1 text-[11px] transition ${
                  program === sh
                    ? 'bg-sky-400 text-white dark:text-zinc-950'
                    : 'bg-slate-100 text-slate-600 hover:bg-sky-100 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'
                }`}
              >
                {sh}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <input
              type="text"
              value={program}
              onChange={(e) => updateShell(e.target.value, argsStr)}
              placeholder="/bin/zsh"
              className="h-6 bg-slate-100 px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
            />
            <input
              type="text"
              value={argsStr}
              onChange={(e) => updateShell(program || '/bin/zsh', e.target.value)}
              placeholder={t.shell.args}
              className="h-6 bg-slate-100 px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
            />
          </div>
        </div>
      </ConfigFieldWrapper>

      <div className="bg-white dark:bg-zinc-900">
        <ConfigFieldWrapper path="terminal.osc52" label={t.shell.osc52}>
          <select
            value={osc52}
            onChange={(e) => setValue('terminal.osc52', e.target.value)}
            className="h-6 w-auto min-w-[7.5rem] bg-slate-100 px-2 pr-6 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
          >
            <option value="Disabled">{t.shell.disabled}</option>
            <option value="OnlyCopy">{t.shell.onlyCopy}</option>
            <option value="OnlyPaste">{t.shell.onlyPaste}</option>
            <option value="CopyPaste">{t.shell.copyPaste}</option>
          </select>
        </ConfigFieldWrapper>
      </div>
    </div>
  );
};
