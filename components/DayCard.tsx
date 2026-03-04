
import React, { useState } from 'react';
import { DayTask } from '../types';
import { CheckCircleIcon } from './Icons';
import { Language, translations } from '../translations';

interface DayCardProps {
  task: DayTask;
  language: Language;
}

export const DayCard: React.FC<DayCardProps> = ({ task, language }) => {
  const [completed, setCompleted] = useState(false);
  const t = translations[language];

  return (
    <div className={`relative group p-6 rounded-3xl transition-all duration-300 border-2 ${
      completed 
        ? 'bg-emerald-50 border-emerald-200 scale-[0.98]' 
        : 'bg-white border-transparent shadow-sm hover:shadow-md hover:border-indigo-100'
    }`}>
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <span className={`text-xs font-bold uppercase tracking-widest ${completed ? 'text-emerald-600' : 'text-indigo-600'}`}>
            {t.day} {task.dayNumber} {language === 'ja' || language === 'ko' || language === 'my' ? '' : ''}
          </span>
          <h3 className={`text-xl font-bold mt-1 ${completed ? 'text-emerald-900 line-through opacity-60' : 'text-slate-900'}`}>
            {task.title}
          </h3>
        </div>
        <button 
          onClick={() => setCompleted(!completed)}
          className={`p-2 rounded-full transition-all ${
            completed 
              ? 'bg-emerald-500 text-white rotate-[360deg]' 
              : 'bg-slate-100 text-slate-400 hover:bg-indigo-100 hover:text-indigo-600'
          }`}
        >
          <CheckCircleIcon />
        </button>
      </div>

      <div className="space-y-4">
        <div className={`p-4 rounded-2xl ${completed ? 'bg-emerald-100/50' : 'bg-slate-50'}`}>
          <p className={`text-sm leading-relaxed ${completed ? 'text-emerald-800 opacity-60' : 'text-slate-700'}`}>
            <span className="font-semibold block mb-1">{t.yourTask}</span>
            {task.task}
          </p>
        </div>

        {!completed && (
          <div className="animate-in fade-in slide-in-from-top-2">
             <p className="text-xs text-slate-500 italic">
               <span className="font-semibold not-italic">{t.proTip} </span>
               {task.whyItWorks}
             </p>
          </div>
        )}

        {task.toolsNeeded && task.toolsNeeded.length > 0 && !completed && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            {task.toolsNeeded.map(tool => (
              <span key={tool} className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md">
                {tool}
              </span>
            ))}
          </div>
        )}
      </div>

      {completed && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-emerald-500/10 scale-150 rotate-[-12deg]">
             <CheckCircleIcon className="w-24 h-24" />
          </div>
        </div>
      )}
    </div>
  );
};
