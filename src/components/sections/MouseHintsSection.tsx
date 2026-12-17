import React from 'react';
import { getByPath, useConfigStore } from '../../store/useConfigStore';
import { useUiStore } from '../../store/useUiStore';
import { TRANSLATIONS } from '../../i18n/translations';
import { HintRule, MouseBinding } from '../../types/alacritty';
import { ALACRITTY_ACTIONS, MOUSE_BUTTONS } from '../../types/actions';
import { ConfigFieldWrapper } from '../common/ConfigFieldWrapper';

export const MouseHintsSection: React.FC = () => {
  const config = useConfigStore((s) => s.config);
  const setValue = useConfigStore((s) => s.setValue);
  const deleteValue = useConfigStore((s) => s.deleteValue);
  const lang = useUiStore((s) => s.lang);
  const t = TRANSLATIONS[lang];

  const hideTyping = (getByPath(config, 'mouse.hide_when_typing') as boolean) ?? false;
  const mouseBindings = (getByPath(config, 'mouse.bindings') as MouseBinding[]) ?? [];
  const alphabet = (getByPath(config, 'hints.alphabet') as string) ?? 'jfkdls;ahgurieowpq';
  const hintsEnabled = (getByPath(config, 'hints.enabled') as HintRule[]) ?? [];

  const updateMouseBindings = (next: MouseBinding[]) => {
    if (next.length === 0) deleteValue('mouse.bindings');
    else setValue('mouse.bindings', next);
  };

  const updateHints = (next: HintRule[]) => {
    if (next.length === 0) deleteValue('hints.enabled');
    else setValue('hints.enabled', next);
  };

  const addUrlHintPreset = () => {
    updateHints([
      ...hintsEnabled,
      {
        regex: '(ipfs:|ipns:|magnet:|mailto:|gemini://|gopher://|https://|http://|news:|file:|git://|ssh:|ftp://)[^\u0000-\u001F\u007F-\u009F<>\"\\s{-}\\^⟨⟩`]+',
        hyperlinks: true,
        command: 'xdg-open',
        post_processing: true,
        persist: false,
        mouse: { enabled: true, mods: 'None' },
        binding: { key: 'O', mods: 'Control|Shift' },
      },
    ]);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-zinc-900">
        <ConfigFieldWrapper path="mouse.hide_when_typing" label={t.mouse.hideTyping}>
          <input
            type="checkbox"
            checked={hideTyping}
            onChange={(e) => setValue('mouse.hide_when_typing', e.target.checked)}
            className="h-3.5 w-3.5 accent-sky-400"
          />
        </ConfigFieldWrapper>
      </div>

      <ConfigFieldWrapper fullWidth path="mouse.bindings" label={t.mouse.bindings}>
        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() =>
              updateMouseBindings([
                ...mouseBindings,
                { mouse: 'Right', mods: 'Control', action: 'Paste' },
              ])
            }
            className="h-6 bg-sky-400 px-3 text-[11px] text-white hover:bg-sky-500 dark:text-zinc-950"
          >
            {t.add}
          </button>

          {mouseBindings.map((mb, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 gap-2 bg-slate-50 p-2.5 dark:bg-zinc-800/50 sm:grid-cols-4"
            >
              <select
                value={mb.mouse}
                onChange={(e) =>
                  updateMouseBindings(
                    mouseBindings.map((x, i) =>
                      i === idx ? { ...x, mouse: e.target.value } : x
                    )
                  )
                }
                className="h-6 bg-white px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-900 dark:text-zinc-200"
              >
                {MOUSE_BUTTONS.map((btn) => (
                  <option key={btn} value={btn}>
                    {btn}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={mb.mods ?? ''}
                onChange={(e) =>
                  updateMouseBindings(
                    mouseBindings.map((x, i) =>
                      i === idx ? { ...x, mods: e.target.value } : x
                    )
                  )
                }
                placeholder={t.keys.mods}
                className="h-6 bg-white px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-900 dark:text-zinc-200"
              />
              <select
                value={mb.action ?? 'Paste'}
                onChange={(e) =>
                  updateMouseBindings(
                    mouseBindings.map((x, i) =>
                      i === idx ? { ...x, action: e.target.value } : x
                    )
                  )
                }
                className="h-6 bg-white px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-900 dark:text-zinc-200"
              >
                {ALACRITTY_ACTIONS.map((a) => (
                  <option key={a.name} value={a.name}>
                    {a.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() =>
                  updateMouseBindings(mouseBindings.filter((_, i) => i !== idx))
                }
                className="h-6 bg-white px-2 text-[11px] text-rose-500 hover:bg-rose-50 dark:bg-zinc-900 dark:text-rose-400 dark:hover:bg-rose-950/60"
              >
                {t.remove}
              </button>
            </div>
          ))}
        </div>
      </ConfigFieldWrapper>

      <div className="bg-white dark:bg-zinc-900">
        <ConfigFieldWrapper path="hints.alphabet" label={t.mouse.alphabet}>
          <input
            type="text"
            value={alphabet}
            onChange={(e) => setValue('hints.alphabet', e.target.value)}
            className="h-6 w-36 bg-slate-100 px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
          />
        </ConfigFieldWrapper>
      </div>

      <ConfigFieldWrapper fullWidth path="hints.enabled" label={t.mouse.hints}>
        <div className="space-y-2.5">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                updateHints([
                  ...hintsEnabled,
                  { regex: 'https?://[^\\s]+', command: 'xdg-open', hyperlinks: true },
                ])
              }
              className="h-6 bg-sky-400 px-3 text-[11px] text-white hover:bg-sky-500 dark:text-zinc-950"
            >
              {t.add}
            </button>
            <button
              type="button"
              onClick={addUrlHintPreset}
              className="h-6 bg-sky-100 px-3 text-[11px] text-sky-800 hover:bg-sky-200 dark:bg-sky-400/20 dark:text-sky-300 dark:hover:bg-sky-400/30"
            >
              {t.mouse.addStdUrl}
            </button>
          </div>

          {hintsEnabled.map((rule, idx) => (
            <div
              key={idx}
              className="space-y-2.5 bg-slate-50 p-3 dark:bg-zinc-800/50"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] tabular-nums text-sky-700 dark:text-sky-400">
                  {t.mouse.rule} {idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => updateHints(hintsEnabled.filter((_, i) => i !== idx))}
                  className="text-[11px] text-rose-500 hover:underline dark:text-rose-400"
                >
                  {t.remove}
                </button>
              </div>

              <div>
                <span className="text-[10px] text-slate-400 dark:text-zinc-500">{t.mouse.pattern}</span>
                <input
                  type="text"
                  value={rule.regex ?? ''}
                  onChange={(e) =>
                    updateHints(
                      hintsEnabled.map((r, i) =>
                        i === idx ? { ...r, regex: e.target.value } : r
                      )
                    )
                  }
                  className="mt-1 h-6 w-full bg-white px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-900 dark:text-zinc-200"
                />
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <div>
                  <span className="text-[10px] text-slate-400 dark:text-zinc-500">{t.mouse.command}</span>
                  <input
                    type="text"
                    value={
                      typeof rule.command === 'string'
                        ? rule.command
                        : rule.command?.program ?? ''
                    }
                    onChange={(e) =>
                      updateHints(
                        hintsEnabled.map((r, i) =>
                          i === idx ? { ...r, command: e.target.value } : r
                        )
                      )
                    }
                    placeholder="xdg-open"
                    className="mt-1 h-6 w-full bg-white px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-900 dark:text-zinc-200"
                  />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 dark:text-zinc-500">{t.keys.key}</span>
                  <input
                    type="text"
                    value={rule.binding?.key ?? ''}
                    onChange={(e) =>
                      updateHints(
                        hintsEnabled.map((r, i) =>
                          i === idx
                            ? {
                                ...r,
                                binding: { ...r.binding, key: e.target.value },
                              }
                            : r
                        )
                      )
                    }
                    placeholder="O"
                    className="mt-1 h-6 w-full bg-white px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-900 dark:text-zinc-200"
                  />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 dark:text-zinc-500">{t.keys.mods}</span>
                  <input
                    type="text"
                    value={rule.binding?.mods ?? ''}
                    onChange={(e) =>
                      updateHints(
                        hintsEnabled.map((r, i) =>
                          i === idx
                            ? {
                                ...r,
                                binding: { ...r.binding, mods: e.target.value },
                              }
                            : r
                        )
                      )
                    }
                    placeholder="Control|Shift"
                    className="mt-1 h-6 w-full bg-white px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-900 dark:text-zinc-200"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-1 text-[11px] text-slate-600 dark:text-zinc-300">
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={rule.hyperlinks ?? false}
                    onChange={(e) =>
                      updateHints(
                        hintsEnabled.map((r, i) =>
                          i === idx ? { ...r, hyperlinks: e.target.checked } : r
                        )
                      )
                    }
                    className="h-3.5 w-3.5 accent-sky-400"
                  />
                  {t.mouse.links}
                </label>
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={rule.post_processing ?? true}
                    onChange={(e) =>
                      updateHints(
                        hintsEnabled.map((r, i) =>
                          i === idx ? { ...r, post_processing: e.target.checked } : r
                        )
                      )
                    }
                    className="h-3.5 w-3.5 accent-sky-400"
                  />
                  {t.mouse.postProc}
                </label>
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={rule.persist ?? false}
                    onChange={(e) =>
                      updateHints(
                        hintsEnabled.map((r, i) =>
                          i === idx ? { ...r, persist: e.target.checked } : r
                        )
                      )
                    }
                    className="h-3.5 w-3.5 accent-sky-400"
                  />
                  {t.mouse.persist}
                </label>
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={rule.mouse?.enabled ?? false}
                    onChange={(e) =>
                      updateHints(
                        hintsEnabled.map((r, i) =>
                          i === idx
                            ? {
                                ...r,
                                mouse: { ...r.mouse, enabled: e.target.checked },
                              }
                            : r
                        )
                      )
                    }
                    className="h-3.5 w-3.5 accent-sky-400"
                  />
                  {t.mouse.clickable}
                </label>
              </div>
            </div>
          ))}
        </div>
      </ConfigFieldWrapper>
    </div>
  );
};
