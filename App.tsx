
import React, { useState, useEffect } from 'react';
import { SkillInput } from './components/SkillInput';
import { PlanDisplay } from './components/PlanDisplay';
import { LoadingSpinner } from './components/Icons';
import { generateSkillPlan } from './services/geminiService';
import { SkillPlan, AppState } from './types';
import { Language, LANGUAGES, translations } from './translations';

const detectBrowserLanguage = (): Language => {
  const navLang = navigator.language || (navigator as any).userLanguage || 'en';
  if (navLang.startsWith('zh-CN') || navLang.startsWith('zh-Hans')) return 'zh-CN';
  if (navLang.startsWith('zh-TW') || navLang.startsWith('zh-HK') || navLang.startsWith('zh-Hant')) return 'zh-TW';
  if (navLang.startsWith('ko')) return 'ko';
  if (navLang.startsWith('ja')) return 'ja';
  if (navLang.startsWith('my')) return 'my';
  return 'en';
};

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>(detectBrowserLanguage());
  const [state, setState] = useState<AppState>('IDLE');
  const [plan, setPlan] = useState<SkillPlan | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingMsgIdx, setLoadingMsgIdx] = useState(0);

  const t = translations[language];

  useEffect(() => {
    let interval: any;
    if (state === 'LOADING') {
      interval = setInterval(() => {
        setLoadingMsgIdx((prev) => (prev + 1) % t.loadingMessages.length);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [state, t.loadingMessages]);

  const handleStartCoaching = async (goal: string) => {
    setState('LOADING');
    setError(null);
    try {
      const generatedPlan = await generateSkillPlan(goal, language);
      setPlan(generatedPlan);
      setState('PLAN_READY');
    } catch (err) {
      console.error(err);
      setError(t.error);
      setState('ERROR');
    }
  };

  const handleReset = () => {
    setState('IDLE');
    setPlan(null);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-[#f8fafc]">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200 py-4">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={handleReset}>
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
              <span className="font-bold text-lg">M</span>
            </div>
            <span className="font-bold text-xl tracking-tight hidden sm:block">Micro-Skill <span className="text-indigo-600">Coach</span></span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative group">
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="appearance-none bg-slate-50 border border-slate-200 text-slate-600 text-xs font-semibold py-1.5 pl-3 pr-8 rounded-lg outline-none focus:ring-2 focus:ring-indigo-100 transition-all cursor-pointer"
              >
                {LANGUAGES.map(lang => (
                  <option key={lang.code} value={lang.code}>{lang.label}</option>
                ))}
              </select>
              <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                  <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                </svg>
              </div>
            </div>

            <nav className="flex items-center gap-6">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest hidden md:block">{t.poweredBy}</span>
              <button className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">{t.howItWorks}</button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col py-12 md:py-20 px-4">
        {state === 'IDLE' && (
          <SkillInput onSubmit={handleStartCoaching} isLoading={false} language={language} />
        )}

        {state === 'LOADING' && (
          <div className="flex-1 flex flex-col items-center justify-center space-y-6">
            <div className="relative">
              <div className="absolute inset-0 bg-indigo-100 rounded-full blur-2xl animate-pulse"></div>
              <LoadingSpinner />
            </div>
            <div className="text-center px-6 max-w-lg">
              <p className="text-lg font-medium text-indigo-600 animate-pulse min-h-[1.75rem]">
                {t.loadingMessages[loadingMsgIdx]}
              </p>
              <p className="text-sm text-slate-400 mt-2">Personalizing your 5-day roadmap...</p>
            </div>
          </div>
        )}

        {state === 'PLAN_READY' && plan && (
          <PlanDisplay plan={plan} onReset={handleReset} language={language} />
        )}

        {state === 'ERROR' && (
          <div className="max-w-md mx-auto text-center space-y-6 py-12">
            <div className="text-6xl">⚠️</div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Oops! Something went wrong</h2>
              <p className="text-slate-600">{error}</p>
            </div>
            <button
              onClick={handleReset}
              className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-medium transition-all hover:bg-indigo-700"
            >
              {t.tryAgain}
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center text-slate-400 text-xs">
          <p>{t.footer}</p>
          <p className="mt-2">{t.footerSub}</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
