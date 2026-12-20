import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Compass,
  Sparkles,
  Layers,
  Calendar,
  Video,
  FileCheck,
  MessageSquare,
  Settings,
  Shield,
  Send,
} from 'lucide-react';
import clsx from 'clsx';
import { useAuth } from '../../hooks/useAuth';

export const Sidebar: React.FC = () => {
  const { isAdmin } = useAuth();

  const links = [
    { to: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { to: '/discover', label: 'Discover', icon: <Compass className="w-4 h-4" /> },
    { to: '/matches', label: 'Match Engine', icon: <Sparkles className="w-4 h-4" /> },
    { to: '/proposals', label: 'Proposals', icon: <Send className="w-4 h-4" /> },
    { to: '/agreements', label: 'Exchange Workspace', icon: <Layers className="w-4 h-4" /> },
    { to: '/sessions', label: 'Live Sessions', icon: <Video className="w-4 h-4" /> },
    { to: '/calendar', label: 'Calendar', icon: <Calendar className="w-4 h-4" /> },
    { to: '/lectures', label: 'Lectures & Recordings', icon: <Video className="w-4 h-4" /> },
    { to: '/resources', label: 'Shared Resources', icon: <FileCheck className="w-4 h-4" /> },
    { to: '/messages', label: 'Messages', icon: <MessageSquare className="w-4 h-4" /> },
    { to: '/settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <aside className="w-64 shrink-0 hidden lg:block p-4 space-y-6">
      <div className="space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150',
                isActive
                  ? 'bg-primary-50 dark:bg-primary-950/60 text-primary-600 dark:text-primary-400 shadow-sm border border-primary-100 dark:border-primary-900/50'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/60'
              )
            }
          >
            {link.icon}
            <span>{link.label}</span>
          </NavLink>
        ))}

        {isAdmin && (
          <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800">
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all',
                  isActive
                    ? 'bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400'
                    : 'text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-950/50'
                )
              }
            >
              <Shield className="w-4 h-4" />
              <span>Admin Panel</span>
            </NavLink>
          </div>
        )}
      </div>
    </aside>
  );
};
