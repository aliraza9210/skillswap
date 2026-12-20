import React from 'react';
import { Outlet, Navigate, NavLink, Link } from 'react-router-dom';
import {
  Shield,
  Users,
  Award,
  Layers,
  AlertTriangle,
  BarChart3,
  ArrowLeft,
} from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { ToastContainer } from '../components/ui/ToastContainer';
import { useAuth } from '../hooks/useAuth';
import clsx from 'clsx';

export const AdminLayout: React.FC = () => {
  const { user, isAuthenticated, isAdmin, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="animate-spin w-8 h-8 rounded-full border-3 border-primary-600 border-t-transparent" />
      </div>
    );
  }

  if (!isAuthenticated || !isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  const adminLinks = [
    { to: '/admin', label: 'Platform Overview', icon: <BarChart3 className="w-4 h-4" /> },
    { to: '/admin/users', label: 'User Moderation', icon: <Users className="w-4 h-4" /> },
    { to: '/admin/skills', label: 'Skills & Taxonomy', icon: <Award className="w-4 h-4" /> },
    { to: '/admin/reports', label: 'Incident Reports', icon: <AlertTriangle className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 flex gap-6 flex-1">
        {/* Admin Sidebar */}
        <aside className="w-64 shrink-0 hidden lg:block p-4 bg-white dark:bg-slate-900 rounded-lg border border-primary-200/60 dark:border-primary-900/40 shadow-sm space-y-6 h-fit">
          <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400 font-bold text-sm px-2">
            <Shield className="w-4 h-4" />
            <span>Admin Administration</span>
          </div>

          <div className="space-y-1">
            {adminLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/admin'}
                className={({ isActive }) =>
                  clsx(
                    'flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all',
                    isActive
                      ? 'bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400 border border-primary-200 dark:border-primary-800'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  )
                }
              >
                {link.icon}
                <span>{link.label}</span>
              </NavLink>
            ))}

            <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800">
              <Link
                to="/dashboard"
                className="flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 px-4 py-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return to App</span>
              </Link>
            </div>
          </div>
        </aside>

        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
      </div>

      <ToastContainer />
    </div>
  );
};
