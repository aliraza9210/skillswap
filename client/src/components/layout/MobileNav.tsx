import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Compass, Layers, MessageSquare, User } from 'lucide-react';
import clsx from 'clsx';

export const MobileNav: React.FC = () => {
  const links = [
    { to: '/dashboard', label: 'Home', icon: <LayoutDashboard className="w-5 h-5" /> },
    { to: '/discover', label: 'Discover', icon: <Compass className="w-5 h-5" /> },
    { to: '/agreements', label: 'Exchanges', icon: <Layers className="w-5 h-5" /> },
    { to: '/messages', label: 'Messages', icon: <MessageSquare className="w-5 h-5" /> },
    { to: '/profile', label: 'Profile', icon: <User className="w-5 h-5" /> },
  ];

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-3 py-2 flex items-center justify-around">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            clsx(
              'flex flex-col items-center gap-1 p-1 text-xs font-semibold transition-colors',
              isActive
                ? 'text-primary-600 dark:text-primary-400'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            )
          }
        >
          {link.icon}
          <span>{link.label}</span>
        </NavLink>
      ))}
    </div>
  );
};
