import React from 'react';
import { getByPath, useConfigStore } from '../../store/useConfigStore';
import { useUiStore } from '../../store/useUiStore';
import { TRANSLATIONS } from '../../i18n/translations';
import { ConfigFieldWrapper } from '../common/ConfigFieldWrapper';

export const DebugSection: React.FC = () => {
  const config = useConfigStore((s) => s.config);
  const setValue = useConfigStore((s) => s.setValue);
  const lang = useUiStore((s) => s.lang);
  const t = TRANSLATIONS[lang];

  const renderTimer = (getByPath(config, 'debug.render_timer') as boolean) ?? false;
  const persistentLogging =
    (getByPath(config, 'debug.persistent_logging') as boolean) ?? false;
  const logLevel = (getByPath(config, 'debug.log_level') as string) ?? 'Warn';
  const printEvents = (getByPath(config, 'debug.print_events') as boolean) ?? false;
  const highlightDamage =
    (getByPath(config, 'debug.highlight_damage') as boolean) ?? false;
  const preferEgl = (getByPath(config, 'debug.prefer_egl') as boolean) ?? false;

  return (
    <div className="divide-y divide-slate-100 bg-white dark:divide-zinc-800 dark:bg-zinc-900">
      <ConfigFieldWrapper path="debug.log_level" label={t.debug.logLevel}>
        <select
          value={logLevel}
          onChange={(e) => setValue('debug.log_level', e.target.value)}
          className="h-6 w-auto min-w-[7.5rem] bg-slate-100 px-2 pr-6 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
        >
          <option value="Off">Off</option>
          <option value="Error">Error</option>
          <option value="Warn">Warn</option>
          <option value="Info">Info</option>
          <option value="Debug">Debug</option>
          <option value="Trace">Trace</option>
        </select>
      </ConfigFieldWrapper>

      <ConfigFieldWrapper path="debug.render_timer" label={t.debug.renderTimer}>
        <input
          type="checkbox"
          checked={renderTimer}
          onChange={(e) => setValue('debug.render_timer', e.target.checked)}
          className="h-3.5 w-3.5 accent-sky-400"
        />
      </ConfigFieldWrapper>

      <ConfigFieldWrapper path="debug.persistent_logging" label={t.debug.saveLog}>
        <input
          type="checkbox"
          checked={persistentLogging}
          onChange={(e) => setValue('debug.persistent_logging', e.target.checked)}
          className="h-3.5 w-3.5 accent-sky-400"
        />
      </ConfigFieldWrapper>

      <ConfigFieldWrapper path="debug.print_events" label={t.debug.printEvents}>
        <input
          type="checkbox"
          checked={printEvents}
          onChange={(e) => setValue('debug.print_events', e.target.checked)}
          className="h-3.5 w-3.5 accent-sky-400"
        />
      </ConfigFieldWrapper>

      <ConfigFieldWrapper path="debug.highlight_damage" label={t.debug.damage}>
        <input
          type="checkbox"
          checked={highlightDamage}
          onChange={(e) => setValue('debug.highlight_damage', e.target.checked)}
          className="h-3.5 w-3.5 accent-sky-400"
        />
      </ConfigFieldWrapper>

      <ConfigFieldWrapper path="debug.prefer_egl" label={t.debug.egl}>
        <input
          type="checkbox"
          checked={preferEgl}
          onChange={(e) => setValue('debug.prefer_egl', e.target.checked)}
          className="h-3.5 w-3.5 accent-sky-400"
        />
      </ConfigFieldWrapper>
    </div>
  );
};
