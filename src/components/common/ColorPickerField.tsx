import React, { useState, useRef, useEffect } from 'react';
import { HexColorPicker } from 'react-colorful';
import { getByPath, useConfigStore } from '../../store/useConfigStore';
import { useUiStore } from '../../store/useUiStore';
import { TRANSLATIONS } from '../../i18n/translations';
import { isValidHexColor, normalizeHex } from '../../utils/colorUtils';

interface ColorPickerFieldProps {
  path: string;
  label: string;
  defaultColor: string;
  allowSpecialValues?: string[];
}

export const ColorPickerField: React.FC<ColorPickerFieldProps> = ({
  path,
  label,
  defaultColor,
  allowSpecialValues = [],
}) => {
  const config = useConfigStore((s) => s.config);
  const setValue = useConfigStore((s) => s.setValue);
  const deleteValue = useConfigStore((s) => s.deleteValue);
  const lang = useUiStore((s) => s.lang);
  const t = TRANSLATIONS[lang];

  const rawValue = getByPath(config, path) as string | undefined;
  const isSet = rawValue !== undefined;
  const displayValue = rawValue ?? defaultColor;
  const isHex = isValidHexColor(displayValue);
  const normalizedHex = isHex ? normalizeHex(displayValue) : '#94a3b8';

  const [open, setOpen] = useState(false);
  const [inputText, setInputText] = useState(displayValue);
  const popRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setInputText(displayValue);
  }, [displayValue]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (popRef.current && !popRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  return (
    <div
      ref={popRef}
      className="relative flex items-center justify-between gap-2 bg-white px-3.5 py-2.5 dark:bg-zinc-900"
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <span
          className={`h-1.5 w-1.5 shrink-0 ${
            isSet ? 'bg-sky-400' : 'bg-slate-200 dark:bg-zinc-700'
          }`}
        />
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="h-5 w-5 shrink-0 shadow-sm ring-1 ring-black/10 dark:ring-white/15"
          style={{
            backgroundColor: isHex ? normalizedHex : 'transparent',
            backgroundImage: !isHex
              ? 'linear-gradient(45deg, #cbd5e1 25%, transparent 25%, transparent 75%, #cbd5e1 75%), linear-gradient(45deg, #cbd5e1 25%, transparent 25%, transparent 75%, #cbd5e1 75%)'
              : undefined,
            backgroundSize: '6px 6px',
            backgroundPosition: '0 0, 3px 3px',
          }}
        />
        <span className="text-xs text-slate-700 dark:text-zinc-200">{label}</span>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        {allowSpecialValues.length > 0 && (
          <select
            value={allowSpecialValues.includes(rawValue ?? '') ? rawValue : ''}
            onChange={(e) => {
              if (e.target.value) setValue(path, e.target.value);
            }}
            className="h-6 bg-slate-100 px-1.5 text-[11px] text-slate-600 focus:outline-none dark:bg-zinc-800 dark:text-zinc-300"
          >
            <option value="">HEX</option>
            {allowSpecialValues.map((sp) => (
              <option key={sp} value={sp}>
                {sp}
              </option>
            ))}
          </select>
        )}

        <input
          type="text"
          value={inputText}
          onChange={(e) => {
            const val = e.target.value;
            setInputText(val);
            if (
              isValidHexColor(val) ||
              allowSpecialValues.includes(val.trim())
            ) {
              setValue(path, val.trim());
            }
          }}
          className="h-6 w-20 bg-slate-100 px-2 text-[11px] tabular-nums text-slate-700 focus:bg-slate-200/70 focus:outline-none dark:bg-zinc-800 dark:text-zinc-200 dark:focus:bg-zinc-700"
          placeholder={defaultColor}
        />

        <button
          type="button"
          onClick={() => deleteValue(path)}
          disabled={!isSet}
          className={`px-1 text-[11px] ${
            isSet
              ? 'text-slate-400 hover:bg-sky-50 hover:text-sky-700 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-sky-300'
              : 'pointer-events-none opacity-0'
          }`}
        >
          {t.reset}
        </button>
      </div>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-1 bg-white p-3 shadow-xl ring-1 ring-black/10 dark:bg-zinc-900 dark:ring-white/15">
          <HexColorPicker
            color={normalizedHex}
            onChange={(hex) => setValue(path, hex)}
          />
          <div className="mt-2.5 flex items-center justify-between text-[11px] tabular-nums text-slate-500 dark:text-zinc-400">
            <span>{normalizedHex}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="bg-sky-400 px-2.5 py-0.5 text-white hover:bg-sky-500 dark:text-zinc-950"
            >
              {t.close}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
