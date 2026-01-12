// src/components/Header.jsx
import React from 'react';
import { RefreshCw, Sun, Moon, BarChart2, ArrowLeft, Globe } from 'lucide-react';
import { TROPHY_URL, TRANSLATIONS } from '../data/constants';

export const Header = ({ darkMode, setDarkMode, reset, view, onViewStats, onBack, language, setLanguage, t }) => {
  
  const showBack = view !== 'landing' && view !== 'stats' && onBack;

  return (
    <header className={`p-4 flex flex-wrap justify-between items-center shadow-md print:hidden gap-4 ${darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`}>
      
      <div className="flex items-center gap-3">
        {showBack && (
            <button onClick={onBack} className="mr-2 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-800 transition">
                <ArrowLeft size={24} />
            </button>
        )}
        
        <img src={TROPHY_URL} alt="Trophy" className="h-10 md:h-12 drop-shadow-md hover:scale-110 transition-transform" />
        
        <div>
          <h1 className="text-xl md:text-2xl font-black tracking-tighter italic bg-gradient-to-r from-yellow-500 to-yellow-200 bg-clip-text text-transparent drop-shadow-sm">
              {t('landingTitle')}
          </h1>
          <p className="hidden md:block text-xs opacity-70 font-mono uppercase tracking-widest">Sim Oficial</p>
        </div>
      </div>

      <div className="flex gap-2 md:gap-4 items-center">
        
        {/* Selector de Idioma */}
        <div className="relative group">
            <button className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition ${darkMode ? 'bg-slate-800 border-slate-700 hover:bg-slate-700' : 'bg-gray-100 border-gray-200 hover:bg-white'}`}>
                <Globe size={16} /> <span className="font-bold">{TRANSLATIONS[language].flag}</span>
            </button>
            <div className={`absolute right-0 top-full mt-2 w-32 py-2 rounded-xl shadow-xl border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-gray-200'}`}>
                {Object.keys(TRANSLATIONS).map(lang => (
                    <button 
                        key={lang}
                        onClick={() => setLanguage(lang)} 
                        className={`w-full text-left px-4 py-2 text-sm font-bold flex items-center justify-between hover:bg-blue-500/10 ${language === lang ? 'text-blue-500' : darkMode ? 'text-slate-300' : 'text-slate-700'}`}
                    >
                        <span className="uppercase">{lang}</span>
                        <span>{TRANSLATIONS[lang].flag}</span>
                    </button>
                ))}
            </div>
        </div>

        {view !== 'landing' && view !== 'stats' && (
          <button onClick={reset} className="hidden md:flex items-center gap-2 text-sm font-semibold hover:text-blue-500 transition" title={t('reset')}>
            <RefreshCw size={16} /> <span className="hidden lg:inline">{t('reset')}</span>
          </button>
        )}
        
        {view !== 'stats' && (
            <button onClick={onViewStats} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-800 transition text-blue-500" title={t('statsTitle')}>
              <BarChart2 size={24} />
            </button>
        )}

        <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700 transition">
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </header>
  );
};