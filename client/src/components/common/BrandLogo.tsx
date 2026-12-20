import React from 'react';
import { motion } from 'framer-motion';

export interface BrandLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  showTagline?: boolean;
  animated?: boolean;
  className?: string;
}

const sizeConfig = {
  xs: { box: 'w-7 h-7', iconSize: 16, text: 'text-base', sub: 'text-[9px]' },
  sm: { box: 'w-8 h-8', iconSize: 18, text: 'text-lg', sub: 'text-[10px]' },
  md: { box: 'w-10 h-10', iconSize: 22, text: 'text-xl', sub: 'text-xs' },
  lg: { box: 'w-12 h-12', iconSize: 26, text: 'text-2xl', sub: 'text-xs' },
  xl: { box: 'w-16 h-16', iconSize: 36, text: 'text-3xl', sub: 'text-sm' },
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showText = true,
  showTagline = false,
  animated = true,
  className = '',
}) => {
  const cfg = sizeConfig[size];

  return (
    <div className={`flex items-center gap-3 select-none group ${className}`}>
      {/* Emblem Icon */}
      <div
        className={`relative ${cfg.box} rounded-2xl bg-gradient-to-tr from-primary-600 via-indigo-600 to-accent-600 p-[1.5px] shadow-lg shadow-primary-500/25 group-hover:shadow-primary-500/40 transition-all duration-300 group-hover:scale-105 flex items-center justify-center`}
      >
        <div className="w-full h-full rounded-[14px] bg-white dark:bg-slate-950 flex items-center justify-center overflow-hidden relative">
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/20 via-accent-500/10 to-pink-500/20 opacity-80" />

          {/* SVG Reciprocal Icon */}
          <svg
            viewBox="0 0 32 32"
            fill="none"
            className="w-3/4 h-3/4 relative z-10 drop-shadow-sm"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="logo-arrow-1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4F46E5" />
                <stop offset="100%" stopColor="#818CF8" />
              </linearGradient>
              <linearGradient id="logo-arrow-2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#9333EA" />
                <stop offset="100%" stopColor="#C084FC" />
              </linearGradient>
            </defs>

            {/* Top Share Arrow */}
            <motion.path
              d="M7 11H25M25 11L19 5M25 11L19 17"
              stroke="url(#logo-arrow-1)"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={animated ? { pathLength: 0.9, x: -1 } : false}
              animate={animated ? { x: [0, 1.5, 0] } : false}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            />

            {/* Bottom Learn Arrow */}
            <motion.path
              d="M25 21H7M7 21L13 15M7 21L13 27"
              stroke="url(#logo-arrow-2)"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={animated ? { pathLength: 0.9, x: 1 } : false}
              animate={animated ? { x: [0, -1.5, 0] } : false}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            />

            {/* Knowledge Nodes */}
            <circle cx="6" cy="11" r="2.2" fill="#38BDF8" className="animate-pulse" />
            <circle cx="26" cy="21" r="2.2" fill="#F43F5E" className="animate-pulse" />
          </svg>
        </div>
      </div>

      {/* Typography Wordmark */}
      {showText && (
        <div className="flex flex-col">
          <div className={`${cfg.text} font-black tracking-tight flex items-center leading-none text-slate-900 dark:text-white`}>
            <span>Skill</span>
            <span className="bg-gradient-to-r from-primary-600 via-accent-500 to-pink-500 bg-clip-text text-transparent ml-0.5">
              Swap
            </span>
          </div>
          {showTagline && (
            <span className={`${cfg.sub} font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mt-1`}>
              Peer Skill Barter
            </span>
          )}
        </div>
      )}
    </div>
  );
};
