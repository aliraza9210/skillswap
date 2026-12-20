import React from 'react';
import { X, Award } from 'lucide-react';
import clsx from 'clsx';
import { Skill } from '../../types/user.types';

export interface SkillBadgeProps {
  skill: Skill | string;
  onRemove?: () => void;
  variant?: 'teach' | 'learn' | 'default';
  className?: string;
}

export const SkillBadge: React.FC<SkillBadgeProps> = ({
  skill,
  onRemove,
  variant = 'default',
  className,
}) => {
  const name = typeof skill === 'string' ? skill : skill.name;

  const variantStyles = {
    teach: 'bg-primary-50 text-primary-700 dark:bg-primary-950/70 dark:text-primary-300 border-primary-200/80 dark:border-primary-800/50',
    learn: 'bg-accent-500/10 text-accent-700 dark:bg-accent-500/20 dark:text-accent-300 border-accent-500/20',
    default: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700',
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-colors',
        variantStyles[variant],
        className
      )}
    >
      <Award className="w-3 h-3 shrink-0 opacity-70" />
      <span>{name}</span>
      {onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="p-0.5 -mr-1 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </span>
  );
};
