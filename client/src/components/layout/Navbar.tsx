import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Compass,
  Sparkles,
  Layers,
  MessageSquare,
  Bell,
  Sun,
  Moon,
  LogOut,
  User as UserIcon,
  Settings as SettingsIcon,
  Shield,
  Video,
} from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { toggleTheme } from '../../features/ui/themeSlice';
import { useAuth } from '../../hooks/useAuth';
import { Avatar } from '../ui/Avatar';
import { Dropdown } from '../ui/Dropdown';
import { Button } from '../ui/Button';
import { BrandLogo } from '../common/BrandLogo';

export const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout, isAdmin } = useAuth();
  const dispatch = useDispatch();
  const theme = useSelector((state: RootState) => state.theme.theme);
  const unreadCount = useSelector((state: RootState) => state.notifications.unreadCount);
  const navigate = useNavigate();
  const location = useLocation();

  const userMenuItems = [
    { label: 'My Profile', icon: <UserIcon className="w-4 h-4 text-primary-500" />, onClick: () => navigate('/profile') },
    { label: 'Settings & Integrations', icon: <SettingsIcon className="w-4 h-4 text-slate-500" />, onClick: () => navigate('/settings') },
    ...(isAdmin
      ? [{ label: 'Admin Dashboard', icon: <Shield className="w-4 h-4 text-accent-500" />, onClick: () => navigate('/admin') }]
      : []),
    { label: 'Sign Out', icon: <LogOut className="w-4 h-4 text-rose-500" />, onClick: logout, danger: true },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 w-full glass border-b border-slate-200/80 dark:border-slate-800/80 transition-all duration-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link to={isAuthenticated ? '/dashboard' : '/'} className="flex items-center">
          <BrandLogo size="sm" showTagline={false} />
        </Link>

        {/* Desktop Navigation Links */}
        {isAuthenticated ? (
          <nav className="hidden md:flex items-center gap-1.5 bg-slate-100/60 dark:bg-slate-850/60 p-1 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 backdrop-blur-md">
            <Link
              to="/discover"
              className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
                isActive('/discover')
                  ? 'bg-white dark:bg-slate-900 text-primary-600 dark:text-primary-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Compass className="w-3.5 h-3.5 text-primary-500" />
              Discover
            </Link>
            <Link
              to="/matches"
              className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
                isActive('/matches')
                  ? 'bg-white dark:bg-slate-900 text-accent-600 dark:text-accent-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-accent-500" />
              Mutual Matches
            </Link>
            <Link
              to="/agreements"
              className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
                isActive('/agreements')
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-indigo-500" />
              Exchanges
            </Link>
            <Link
              to="/sessions"
              className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
                isActive('/sessions')
                  ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Video className="w-3.5 h-3.5 text-teal-500" />
              Sessions
            </Link>
            <Link
              to="/messages"
              className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
                isActive('/messages')
                  ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 text-sky-500" />
              Messages
            </Link>
          </nav>
        ) : (
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600 dark:text-slate-300">
            <Link to="/how-it-works" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
              How It Works
            </Link>
            <Link to="/skills" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
              Explore Skills
            </Link>
            <Link to="/about" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
              About
            </Link>
          </nav>
        )}

        {/* Right side user menu & toggles */}
        <div className="flex items-center gap-2.5">
          {/* Theme toggle with animated transition */}
          <button
            onClick={() => dispatch(toggleTheme())}
            className="p-2 rounded-xl text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700 active:scale-95"
            title="Toggle theme (Light / Dark)"
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-amber-400 animate-spin-slow" />
            ) : (
              <Moon className="w-5 h-5 text-indigo-600" />
            )}
          </button>

          {isAuthenticated ? (
            <>
              {/* Notification bell */}
              <Link
                to="/notifications"
                className="relative p-2 rounded-xl text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white dark:ring-slate-900 animate-pulse" />
                )}
              </Link>

              {/* User Profile Dropdown */}
              <Dropdown
                trigger={
                  <div className="flex items-center gap-2 pl-2 cursor-pointer group">
                    <Avatar
                      src={user?.profile?.avatarUrl}
                      name={user?.profile?.fullName || user?.username}
                      size="sm"
                      className="group-hover:ring-2 group-hover:ring-primary-500 transition-all"
                    />
                    <div className="hidden lg:flex flex-col text-left">
                      <span className="text-xs font-bold leading-none text-slate-900 dark:text-slate-100">
                        {user?.profile?.fullName || user?.username}
                      </span>
                      <span className="text-[10px] text-primary-600 dark:text-primary-400 font-semibold mt-0.5">
                        {user?.profile?.profession || 'Member'}
                      </span>
                    </div>
                  </div>
                }
                items={userMenuItems}
              />
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="primary" size="sm">
                  Get Started Free
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
