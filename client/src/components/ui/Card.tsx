import React from 'react';
import clsx from 'clsx';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  border?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  hover = false,
  padding = 'md',
  border = true,
  className,
  ...props
}) => {
  const paddingMap = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div
      className={clsx(
        'bg-white dark:bg-slate-900 rounded-2xl shadow-sm',
        border && 'border border-slate-200/80 dark:border-slate-800',
        hover &&
          'hover:shadow-md hover:border-primary-200 dark:hover:border-primary-800/80 transition-all duration-200',
        paddingMap[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
