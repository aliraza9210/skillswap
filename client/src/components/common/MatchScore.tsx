import React from 'react';
import { Sparkles, Check, Info, Flame, Handshake } from 'lucide-react';
import clsx from 'clsx';

export interface MatchScoreProps {
  score: number; // 0-100
  reasons?: string[];
  size?: 'sm' | 'md' | 'lg';
  showDetails?: boolean;
}

export const MatchScore: React.FC<MatchScoreProps> = ({
  score,
  reasons = [],
  size = 'md',
  showDetails = false,
}) => {
  const isPerfect = score >= 90;
  const isHigh = score >= 70 && score < 90;

  const sizeClasses = {
    sm: 'text-xs px-2.5 py-0.5 font-bold',
    md: 'text-xs sm:text-sm px-3 py-1 font-extrabold',
    lg: 'text-sm sm:text-base px-4 py-1.5 font-black',
  };

  return (
    <div className="space-y-2">
      <div className="inline-flex items-center gap-1.5">
        {isPerfect ? (
          <span
            className={clsx(
              'inline-flex items-center gap-1.5 rounded-full border shadow-md bg-gradient-to-r from-emerald-500/15 via-teal-500/15 to-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40 shadow-emerald-500/10 animate-pulse-slow',
              sizeClasses[size]
            )}
          >
            <Flame className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500" />
            <span>{score}% Perfect Match</span>
          </span>
        ) : isHigh ? (
          <span
            className={clsx(
              'inline-flex items-center gap-1.5 rounded-full border shadow-sm bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border-purple-400/40',
              sizeClasses[size]
            )}
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-500" />
            <span>{score}% Mutual Match</span>
          </span>
        ) : (
          <span
            className={clsx(
              'inline-flex items-center gap-1.5 rounded-full border shadow-sm bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border-indigo-400/40',
              sizeClasses[size]
            )}
          >
            <Handshake className="w-3.5 h-3.5 text-indigo-500" />
            <span>{score}% Compatible</span>
          </span>
        )}
      </div>

      {showDetails && reasons.length > 0 && (
        <div className="p-3.5 bg-slate-50/80 dark:bg-slate-850/80 rounded-2xl space-y-2 text-xs text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800">
          <p className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
            Why you two are an ideal skill exchange match:
          </p>
          <ul className="space-y-1.5 pl-1">
            {reasons.map((r, idx) => (
              <li key={idx} className="flex items-start gap-2 text-emerald-700 dark:text-emerald-300 font-medium">
                <Check className="w-3.5 h-3.5 shrink-0 mt-0.5 text-emerald-500" />
                <span>{r.replace(/^✓\s*/, '')}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
