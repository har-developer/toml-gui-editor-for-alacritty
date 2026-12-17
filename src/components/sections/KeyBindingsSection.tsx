import React, { useState } from 'react';
import { getByPath, useConfigStore } from '../../store/useConfigStore';
import { useUiStore } from '../../store/useUiStore';
import { TRANSLATIONS } from '../../i18n/translations';
import { KeyBinding } from '../../types/alacritty';
import { ALACRITTY_ACTIONS, ALACRITTY_MODES, MODIFIER_KEYS } from '../../types/actions';
import { KeyRecorder } from '../common/KeyRecorder';

export const KeyBindingsSection: React.FC = () => {
  const config = useConfigStore((s) => s.config);
  const setValue = useConfigStore((s) => s.setValue);
  const deleteValue = useConfigStore((s) => s.deleteValue);
  const lang = useUiStore((s) => s.lang);
  const t = TRANSLATIONS[lang];

  const bindings = (getByPath(config, 'keyboard.bindings') as KeyBinding[]) ?? [];
  const [filter, setFilter] = useState('');

  const updateBindings = (next: KeyBinding[]) => {
    if (next.length === 0) {
      deleteValue('keyboard.bindings');
    } else {
      setValue('keyboard.bindings', next);
    }
  };

  const addBinding = (preset?: KeyBinding) => {
    const item: KeyBinding = preset ?? {
      key: 'Return',
      mods: 'Control|Shift',
      action: 'SpawnNewInstance',
    };
    updateBindings([...bindings, item]);
  };

  const updateAt = (index: number, patch: Partial<KeyBinding>) => {
    const next = bindings.map((b, i) => (i === index ? { ...b, ...patch } : b));
    updateBindings(next);
  };

  const removeAt = (index: number) => {
    updateBindings(bindings.filter((_, i) => i !== index));
  };

  const moveAt = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= bindings.length) return;
    const next = [...bindings];
    const tmp = next[index];
    next[index] = next[target];
    next[target] = tmp;
    updateBindings(next);
  };

  const toggleMod = (index: number, mod: string) => {
    const current = (bindings[index].mods ?? '')
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean);
    const exists = current.includes(mod);
    const nextMods = exists ? current.filter((m) => m !== mod) : [...current, mod];
    const nextItem = { ...bindings[index] };
    if (nextMods.length === 0) {
      delete nextItem.mods;
    } else {
      nextItem.mods = nextMods.join('|');
    }
    const next = bindings.map((b, i) => (i === index ? nextItem : b));
    updateBindings(next);
  };

  const cycleModeToken = (index: number, modeName: string) => {
    const current = (bindings[index].mode ?? '')
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean);
    const pos = modeName;
    const neg = `~${modeName}`;
    let nextModes: string[];
    if (current.includes(pos)) {
      nextModes = current.map((m) => (m === pos ? neg : m));
    } else if (current.includes(neg)) {
      nextModes = current.filter((m) => m !== neg);
    } else {
      nextModes = [...current, pos];
    }
    const nextItem = { ...bindings[index] };
    if (nextModes.length === 0) {
      delete nextItem.mode;
    } else {
      nextItem.mode = nextModes.join('|');
    }
    const next = bindings.map((b, i) => (i === index ? nextItem : b));
    updateBindings(next);
  };

  const filteredBindings = bindings
    .map((b, idx) => ({ b, idx }))
    .filter(({ b }) => {
      if (!filter.trim()) return true;
      const q = filter.toLowerCase();
      return (
        (b.key ?? '').toLowerCase().includes(q) ||
        (b.mods ?? '').toLowerCase().includes(q) ||
        (b.action ?? '').toLowerCase().includes(q) ||
        (b.chars ?? '').toLowerCase().includes(q)
      );
    });

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 bg-white p-3 dark:bg-zinc-900">
        <input
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder={t.search}
          className="h-6 flex-1 bg-slate-100 px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
        />
        <button
          type="button"
          onClick={() => addBinding()}
          className="h-6 bg-sky-400 px-3 text-[11px] text-white hover:bg-sky-500 dark:text-zinc-950"
        >
          {t.add}
        </button>
      </div>

      {filteredBindings.length === 0 ? (
        <div className="bg-white p-8 text-center text-xs text-slate-400 dark:bg-zinc-900 dark:text-zinc-500">
          {t.noItems}
        </div>
      ) : (
        <div className="divide-y divide-slate-100 bg-white dark:divide-zinc-800 dark:bg-zinc-900">
          {filteredBindings.map(({ b, idx }) => {
            const isCharsMode = b.chars !== undefined;
            const activeMods = (b.mods ?? '').split('|').filter(Boolean);
            const activeModes = (b.mode ?? '').split('|').filter(Boolean);

            return (
              <div key={idx} className="p-3.5">
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="bg-slate-100 px-1.5 py-0.5 text-[10px] tabular-nums text-slate-500 dark:bg-zinc-800 dark:text-zinc-400">
                      {idx + 1}
                    </span>
                    <KeyRecorder
                      onCapture={(key, mods) => {
                        const patch: Partial<KeyBinding> = { key };
                        if (mods) patch.mods = mods;
                        updateAt(idx, patch);
                      }}
                    />
                  </div>
                  <div className="flex items-center gap-1 text-[11px]">
                    <button
                      type="button"
                      onClick={() => moveAt(idx, -1)}
                      className="bg-slate-100 px-2 py-0.5 text-slate-500 hover:bg-slate-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
                    >
                      {t.up}
                    </button>
                    <button
                      type="button"
                      onClick={() => moveAt(idx, 1)}
                      className="bg-slate-100 px-2 py-0.5 text-slate-500 hover:bg-slate-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
                    >
                      {t.down}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeAt(idx)}
                      className="bg-slate-100 px-2 py-0.5 text-rose-500 hover:bg-rose-50 dark:bg-zinc-800 dark:text-rose-400 dark:hover:bg-rose-950/60"
                    >
                      {t.remove}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <span className="text-[11px] text-slate-400 dark:text-zinc-500">{t.keys.key}</span>
                    <input
                      type="text"
                      value={b.key ?? ''}
                      onChange={(e) => updateAt(idx, { key: e.target.value })}
                      className="mt-1 h-6 w-full bg-slate-100 px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-slate-400 dark:text-zinc-500">{t.keys.action}</span>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            const next = { ...b, action: b.action ?? 'Paste' };
                            delete next.chars;
                            updateBindings(bindings.map((item, i) => (i === idx ? next : item)));
                          }}
                          className={`px-2 py-0.5 text-[10px] ${
                            !isCharsMode
                              ? 'bg-sky-400 text-white dark:text-zinc-950'
                              : 'bg-slate-100 text-slate-500 dark:bg-zinc-800 dark:text-zinc-400'
                          }`}
                        >
                          {t.keys.modeAction}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const next = { ...b, chars: b.chars ?? '' };
                            delete next.action;
                            updateBindings(bindings.map((item, i) => (i === idx ? next : item)));
                          }}
                          className={`px-2 py-0.5 text-[10px] ${
                            isCharsMode
                              ? 'bg-sky-400 text-white dark:text-zinc-950'
                              : 'bg-slate-100 text-slate-500 dark:bg-zinc-800 dark:text-zinc-400'
                          }`}
                        >
                          {t.keys.modeChars}
                        </button>
                      </div>
                    </div>

                    {isCharsMode ? (
                      <input
                        type="text"
                        value={b.chars ?? ''}
                        onChange={(e) => updateAt(idx, { chars: e.target.value })}
                        className="mt-1 h-6 w-full bg-slate-100 px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
                      />
                    ) : (
                      <select
                        value={b.action ?? 'ReceiveChar'}
                        onChange={(e) => updateAt(idx, { action: e.target.value })}
                        className="mt-1 h-6 w-full bg-slate-100 px-2 text-[11px] text-slate-700 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200"
                      >
                        {ALACRITTY_ACTIONS.map((act) => (
                          <option key={act.name} value={act.name}>
                            {act.name}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <span className="mb-1 block text-[11px] text-slate-400 dark:text-zinc-500">{t.keys.mods}</span>
                    <div className="flex flex-wrap gap-1">
                      {MODIFIER_KEYS.map((mod) => {
                        const active = activeMods.includes(mod);
                        return (
                          <button
                            key={mod}
                            type="button"
                            onClick={() => toggleMod(idx, mod)}
                            className={`px-2 py-0.5 text-[10px] ${
                              active
                                ? 'bg-sky-400 text-white dark:text-zinc-950'
                                : 'bg-slate-100 text-slate-500 hover:bg-sky-50 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700'
                            }`}
                          >
                            {mod}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="mb-1 block text-[11px] text-slate-400 dark:text-zinc-500">{t.keys.cond}</span>
                    <div className="flex flex-wrap gap-1">
                      {ALACRITTY_MODES.map((m) => {
                        const isPos = activeModes.includes(m);
                        const isNeg = activeModes.includes(`~${m}`);
                        return (
                          <button
                            key={m}
                            type="button"
                            onClick={() => cycleModeToken(idx, m)}
                            className={`px-2 py-0.5 text-[10px] ${
                              isPos
                                ? 'bg-sky-400 text-white dark:text-zinc-950'
                                : isNeg
                                ? 'bg-amber-200 text-amber-900'
                                : 'bg-slate-100 text-slate-500 hover:bg-sky-50 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700'
                            }`}
                          >
                            {isNeg ? `~${m}` : m}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
