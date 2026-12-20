import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Heart } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white/80 dark:bg-slate-900/60 border-t border-slate-200/80 dark:border-slate-800/80 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <Link to="/" className="inline-block">
              <BrandLogo size="sm" showTagline />
            </Link>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              Exchange knowledge, teach your craft, and master high-income skills directly with verified peers — 100% tuition-free.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-3">Platform</h4>
            <ul className="space-y-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <li><Link to="/discover" className="hover:text-primary-600 dark:hover:text-primary-400">Discover Mentors</Link></li>
              <li><Link to="/matches" className="hover:text-primary-600 dark:hover:text-primary-400">Mutual Matches</Link></li>
              <li><Link to="/skills" className="hover:text-primary-600 dark:hover:text-primary-400">Skills Directory</Link></li>
              <li><Link to="/how-it-works" className="hover:text-primary-600 dark:hover:text-primary-400">How It Works</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-3">Delivery Options</h4>
            <ul className="space-y-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <li><span className="text-slate-600 dark:text-slate-400">📹 Zoom Live Rooms</span></li>
              <li><span className="text-slate-600 dark:text-slate-400">💬 WhatsApp Video Calls</span></li>
              <li><span className="text-slate-600 dark:text-slate-400">🏫 Google Classroom</span></li>
              <li><span className="text-slate-600 dark:text-slate-400">🎥 Google Meet</span></li>
              <li><span className="text-slate-600 dark:text-slate-400">🎬 Screen Video Library</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-3">Company & Legal</h4>
            <ul className="space-y-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <li><Link to="/about" className="hover:text-primary-600 dark:hover:text-primary-400">About SkillSwap</Link></li>
              <li><Link to="/terms" className="hover:text-primary-600 dark:hover:text-primary-400">Terms of Service</Link></li>
              <li><Link to="/privacy" className="hover:text-primary-600 dark:hover:text-primary-400">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} SkillSwap Inc. Share what you know. Learn what you don't.</p>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-50 dark:bg-primary-950/60 text-primary-600 dark:text-primary-400 font-bold text-[11px] border border-primary-100 dark:border-primary-900/40">
              <Sparkles className="w-3 h-3" />
              100% Peer-to-Peer Barter
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
