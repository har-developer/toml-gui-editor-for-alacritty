import React, { useEffect, useState } from 'react';
import { useConfigStore } from '../../store/useConfigStore';
import { useUiStore } from '../../store/useUiStore';
import { TRANSLATIONS } from '../../i18n/translations';

export const TomlCodeModal: React.FC = () => {
  const showTomlModal = useUiStore((s) => s.showTomlModal);
  const setShowTomlModal = useUiStore((s) => s.setShowTomlModal);
  const lang = useUiStore((s) => s.lang);
  const t = TRANSLATIONS[lang];

  const activeFilePath = useConfigStore((s) => s.activeFilePath);
  const generateTomlPreview = useConfigStore((s) => s.generateTomlPreview);
  const saveRawTomlText = useConfigStore((s) => s.saveRawTomlText);

  const [tomlText, setTomlText] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!showTomlModal) return;
    setErr(null);
    generateTomlPreview()
      .then(setTomlText)
      .catch((e) => setErr(String(e)));
  }, [showTomlModal, generateTomlPreview]);

  if (!showTomlModal) return null;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(tomlText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleSaveRaw = async () => {
    await saveRawTomlText(tomlText);
    setShowTomlModal(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 p-4 dark:bg-black/60">
      <div className="flex h-[85vh] w-full max-w-3xl flex-col bg-white shadow-2xl dark:bg-zinc-900">
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5 dark:border-zinc-800">
          <div className="min-w-0">
            <div className="text-xs text-slate-800 dark:text-zinc-100">{t.toml}</div>
            <div className="truncate text-[10px] text-slate-400 dark:text-zinc-500">{activeFilePath}</div>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={handleCopy}
              className="bg-slate-100 px-2.5 py-1 text-[11px] text-slate-700 hover:bg-slate-200 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
            >
              {copied ? t.copied : t.copy}
            </button>
            <button
              type="button"
              onClick={handleSaveRaw}
              className="bg-sky-400 px-3 py-1 text-[11px] text-white hover:bg-sky-500 dark:text-zinc-950"
            >
              {t.save}
            </button>
            <button
              type="button"
              onClick={() => setShowTomlModal(false)}
              className="bg-slate-100 px-2.5 py-1 text-[11px] text-slate-600 hover:bg-slate-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
            >
              {t.close}
            </button>
          </div>
        </div>

        {err && (
          <div className="bg-rose-50 px-4 py-2 text-[11px] text-rose-600 dark:bg-rose-950/60 dark:text-rose-300">
            {err}
          </div>
        )}

        <textarea
          value={tomlText}
          onChange={(e) => setTomlText(e.target.value)}
          spellCheck={false}
          className="flex-1 resize-none bg-slate-50 p-4 text-xs tabular-nums leading-relaxed text-slate-800 focus:outline-none dark:bg-zinc-950 dark:text-zinc-200"
        />
      </div>
    </div>
  );
};
