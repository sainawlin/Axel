
import React from 'react';
import { SkillPlan } from '../types';
import { DayCard } from './DayCard';
import { Language, translations } from '../translations';

interface PlanDisplayProps {
  plan: SkillPlan;
  onReset: () => void;
  language: Language;
}

export const PlanDisplay: React.FC<PlanDisplayProps> = ({ plan, onReset, language }) => {
  const t = translations[language];

  return (
    <div className="w-full max-w-5xl mx-auto space-y-12 pb-24 animate-in fade-in duration-1000">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider">
            {plan.difficulty} {t.difficulty}
          </div>
          <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            {plan.skillName}
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
            {plan.description}
          </p>
        </div>
        <button
          onClick={onReset}
          className="text-slate-400 hover:text-indigo-600 font-medium text-sm transition-colors"
        >
          ← {t.reset}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
        {plan.days.sort((a,b) => a.dayNumber - b.dayNumber).map((day) => (
          <DayCard key={day.dayNumber} task={day} language={language} />
        ))}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-8 rounded-3xl flex flex-col items-center justify-center text-center text-white space-y-4 shadow-xl">
           <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
             <span className="text-3xl">🎯</span>
           </div>
           <h3 className="text-xl font-bold">{t.gotThis}</h3>
           <p className="text-sm text-indigo-100 leading-relaxed">
             {t.consistency}
           </p>
        </div>
      </div>
    </div>
  );
};
