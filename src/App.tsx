import { useEffect } from 'react';
import { useConfigStore } from './store/useConfigStore';
import { useUiStore } from './store/useUiStore';
import { TRANSLATIONS } from './i18n/translations';
import { HeaderToolbar } from './components/layout/HeaderToolbar';
import { Sidebar } from './components/layout/Sidebar';
import { TomlCodeModal } from './components/common/TomlCodeModal';
import { ColorsSection } from './components/sections/ColorsSection';
import { WindowSection } from './components/sections/WindowSection';
import { FontSection } from './components/sections/FontSection';
import { CursorSection } from './components/sections/CursorSection';
import { ScrollingSection } from './components/sections/ScrollingSection';
import { TerminalSection } from './components/sections/TerminalSection';
import { BellSelectionSection } from './components/sections/BellSelectionSection';
import { KeyBindingsSection } from './components/sections/KeyBindingsSection';
import { MouseHintsSection } from './components/sections/MouseHintsSection';
import { GeneralSection } from './components/sections/GeneralSection';
import { EnvSection } from './components/sections/EnvSection';
import { DebugSection } from './components/sections/DebugSection';
import './App.css';

function App() {
  const initApp = useConfigStore((s) => s.initApp);
  const saveConfig = useConfigStore((s) => s.saveConfig);
  const undo = useConfigStore((s) => s.undo);
  const redo = useConfigStore((s) => s.redo);
  const isLoading = useConfigStore((s) => s.isLoading);
  const error = useConfigStore((s) => s.error);
  const statusMessage = useConfigStore((s) => s.statusMessage);
  const clearMessages = useConfigStore((s) => s.clearMessages);
  const config = useConfigStore((s) => s.config);
  const setValue = useConfigStore((s) => s.setValue);

  const activeSection = useUiStore((s) => s.activeSection);
  const lang = useUiStore((s) => s.lang);
  const theme = useUiStore((s) => s.theme);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    initApp();
  }, [initApp]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        saveConfig();
      } else if (
        (e.ctrlKey || e.metaKey) &&
        !e.shiftKey &&
        e.key.toLowerCase() === 'z'
      ) {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
          e.preventDefault();
          undo();
        }
      } else if (
        (e.ctrlKey || e.metaKey) &&
        (e.key.toLowerCase() === 'y' ||
          (e.shiftKey && e.key.toLowerCase() === 'z'))
      ) {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
          e.preventDefault();
          redo();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [saveConfig, undo, redo]);

  const renderSection = () => {
    switch (activeSection) {
      case 'colors':
        return <ColorsSection />;
      case 'window':
        return <WindowSection />;
      case 'font':
        return <FontSection />;
      case 'cursor':
        return <CursorSection />;
      case 'scrolling':
        return <ScrollingSection />;
      case 'terminal':
        return <TerminalSection />;
      case 'bell_selection':
        return <BellSelectionSection />;
      case 'keyboard':
        return <KeyBindingsSection />;
      case 'mouse_hints':
        return <MouseHintsSection />;
      case 'general':
        return <GeneralSection />;
      case 'env':
        return <EnvSection />;
      case 'debug':
        return <DebugSection />;
      default:
        return <ColorsSection />;
    }
  };

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-slate-50 text-slate-800 select-none dark:bg-zinc-950 dark:text-zinc-200">
      <HeaderToolbar />

      {error && (
        <div className="flex items-center justify-between bg-rose-50 px-4 py-1.5 text-[11px] text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
          <span className="truncate">{error}</span>
          <button type="button" onClick={clearMessages} className="ml-2 shrink-0">
            {t.close}
          </button>
        </div>
      )}

      {config.general?.live_config_reload === false && (
        <div className="flex items-center justify-between bg-amber-50 px-4 py-1.5 text-[11px] text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
          <span className="truncate">{t.watchOffWarn}</span>
          <button
            type="button"
            onClick={() => setValue('general.live_config_reload', true)}
            className="ml-2 shrink-0 bg-amber-200 px-2 py-0.5 text-[10px] text-amber-900 hover:bg-amber-300 dark:bg-amber-800 dark:text-amber-100"
          >
            {t.enableNow}
          </button>
        </div>
      )}

      {statusMessage && (
        <div className="flex items-center justify-between bg-sky-50 px-4 py-1.5 text-[11px] text-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
          <span className="truncate">{statusMessage}</span>
          <button type="button" onClick={clearMessages} className="ml-2 shrink-0">
            {t.close}
          </button>
        </div>
      )}

      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        <main className="flex-1 overflow-y-auto p-5">
          <div className="w-full">
            <div className="mb-3.5 text-sm text-slate-600 dark:text-zinc-400">
              {t.sections[activeSection]}
            </div>
            {isLoading ? (
              <div className="py-10 text-center text-xs text-slate-400 dark:text-zinc-500">
                {t.loading}
              </div>
            ) : (
              renderSection()
            )}
          </div>
        </main>
      </div>

      <TomlCodeModal />
    </div>
  );
}

export default App;
