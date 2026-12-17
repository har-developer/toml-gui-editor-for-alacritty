import React, { useState } from 'react';
import { useUiStore } from '../../store/useUiStore';
import { TRANSLATIONS } from '../../i18n/translations';

interface KeyRecorderProps {
  onCapture: (key: string, mods: string) => void;
}

function mapDomKeyToAlacrittyKey(e: React.KeyboardEvent): string | null {
  const ignore = ['Control', 'Shift', 'Alt', 'Meta', 'OS'];
  if (ignore.includes(e.key)) return null;

  if (e.key === ' ') return 'Space';
  if (e.key === 'Enter') return 'Return';
  if (e.key === 'Backspace') return 'Back';
  if (e.key === 'Escape') return 'Escape';
  if (e.key === 'Tab') return 'Tab';
  if (e.key === 'ArrowUp') return 'Up';
  if (e.key === 'ArrowDown') return 'Down';
  if (e.key === 'ArrowLeft') return 'Left';
  if (e.key === 'ArrowRight') return 'Right';
  if (e.key === 'Delete') return 'Delete';
  if (e.key === 'Insert') return 'Insert';
  if (e.key === 'Home') return 'Home';
  if (e.key === 'End') return 'End';
  if (e.key === 'PageUp') return 'PageUp';
  if (e.key === 'PageDown') return 'PageDown';
  if (/^F([1-9]|1[0-2])$/.test(e.key)) return e.key;
  if (e.key === '+') return 'Plus';
  if (e.key === '-') return 'Minus';
  if (e.key === '=') return 'Equals';
  if (e.key.length === 1) return e.key.toUpperCase();
  return e.key;
}

export const KeyRecorder: React.FC<KeyRecorderProps> = ({ onCapture }) => {
  const [recording, setRecording] = useState(false);
  const lang = useUiStore((s) => s.lang);
  const t = TRANSLATIONS[lang];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (!recording) return;
    e.preventDefault();
    e.stopPropagation();

    const mapped = mapDomKeyToAlacrittyKey(e);
    if (!mapped) return;

    const mods: string[] = [];
    if (e.ctrlKey) mods.push('Control');
    if (e.shiftKey) mods.push('Shift');
    if (e.altKey) mods.push('Alt');
    if (e.metaKey) mods.push('Super');

    onCapture(mapped, mods.join('|'));
    setRecording(false);
  };

  return (
    <button
      type="button"
      onClick={() => setRecording((r) => !r)}
      onKeyDown={handleKeyDown}
      onBlur={() => setRecording(false)}
      className={`px-2.5 py-0.5 text-[11px] transition ${
        recording
          ? 'bg-sky-400 text-white dark:text-zinc-950'
          : 'bg-sky-100 text-sky-800 hover:bg-sky-200 dark:bg-sky-400/20 dark:text-sky-300 dark:hover:bg-sky-400/30'
      }`}
    >
      {recording ? t.keys.waiting : t.keys.capture}
    </button>
  );
};
