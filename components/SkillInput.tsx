
import React, { useState } from 'react';
import { SparklesIcon } from './Icons';
import { Language, translations } from '../translations';

interface SkillInputProps {
  onSubmit: (goal: string) => void;
  isLoading: boolean;
  language: Language;
}

const SUGGESTIONS = [
  "Mindful breathing",
  "Speed reading",
  "Public speaking confidence",
  "Basic coding syntax",
  "Professional networking",
  "Creative writing habits"
];

export const SkillInput: React.FC<SkillInputProps> = ({ onSubmit, isLoading, language }) => {
  const [goal, setGoal] = useState('');
  const t = translations[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (goal.trim()) {
      onSubmit(goal.trim());
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
          {t.title} <span className="text-indigo-600">{t.titleSuffix}</span>.
        </h1>
        <p className="text-lg text-slate-600 max-w-lg mx-auto">
          {t.subtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative bg-white rounded-2xl shadow-xl flex items-center p-2">
          <input
            type="text"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            disabled={isLoading}
            placeholder={t.placeholder}
            className="flex-1 px-4 py-4 text-lg bg-transparent border-none focus:ring-0 text-slate-900 outline-none placeholder-slate-400"
          />
          <button
            type="submit"
            disabled={isLoading || !goal.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white px-6 py-3 rounded-xl font-medium flex items-center gap-2 transition-all active:scale-95 shadow-md shadow-indigo-100"
          >
            {isLoading ? t.crafting : (
              <>
                <SparklesIcon />
                <span>{t.coachMe}</span>
              </>
            )}
          </button>
        </div>
      </form>

      <div className="space-y-3">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider text-center">{t.popularGoals}</p>
        <div className="flex flex-wrap justify-center gap-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => setGoal(s)}
              className="px-4 py-2 bg-white hover:bg-indigo-50 border border-slate-200 text-slate-600 text-sm rounded-full transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
