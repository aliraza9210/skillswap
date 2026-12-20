import React, { useEffect } from 'react';
import { Outlet, Navigate, Link } from 'react-router-dom';
import { AlertCircle, ArrowRight } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Sidebar } from '../components/layout/Sidebar';
import { MobileNav } from '../components/layout/MobileNav';
import { ToastContainer } from '../components/ui/ToastContainer';
import { useAuth } from '../hooks/useAuth';
import { useSocket } from '../hooks/useSocket';

export const AppLayout: React.FC = () => {
  const { user, isAuthenticated, isLoading } = useAuth();
  useSocket(); // connect real-time events

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="animate-spin w-8 h-8 rounded-full border-3 border-primary-600 border-t-transparent" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <Navbar />

      {/* Profile Completion Warning Banner */}
      {user && !user.isProfileComplete && (
        <div className="bg-amber-500 text-amber-950 px-4 py-2 text-xs font-bold flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2 max-w-7xl mx-auto w-full">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>
              Your profile is incomplete! Add your skills to start matching with mentors and partners.
            </span>
            <Link to="/profile/edit" className="underline hover:text-white ml-auto flex items-center gap-1 font-extrabold">
              Complete Profile <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 flex gap-6 flex-1 mb-16 md:mb-0">
        <Sidebar />
        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
      </div>

      <MobileNav />
      <ToastContainer />
    </div>
  );
};
