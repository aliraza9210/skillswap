import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Sparkles, CheckCircle2, Video, Award, ArrowRightLeft } from 'lucide-react';
import { ToastContainer } from '../components/ui/ToastContainer';
import { BrandLogo } from '../components/common/BrandLogo';

export const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Left Branding Showcase Side on Large Screens */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-slate-950 via-primary-950 to-accent-950 text-white p-12 flex-col justify-between relative overflow-hidden border-r border-slate-800/80">
        {/* Glowing Dynamic Ambient Orbs */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

        {/* Top Logo */}
        <div className="relative z-10">
          <Link to="/" className="inline-block">
            <BrandLogo size="md" showTagline />
          </Link>
        </div>

        {/* Middle Showcase */}
        <div className="relative z-10 space-y-6 max-w-lg">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-primary-200 text-xs font-bold backdrop-blur-xl border border-white/10 shadow-sm">
            <Sparkles className="w-4 h-4 text-primary-400" />
            <span>The #1 Peer-to-Peer Skill Barter Platform</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-[1.15] text-white">
            Share What You Know.{' '}
            <span className="bg-gradient-to-r from-primary-400 via-accent-300 to-pink-400 bg-clip-text text-transparent">
              Learn What You Don't.
            </span>
          </h1>

          <p className="text-sm text-slate-300 leading-relaxed font-medium">
            Trade WordPress for Social Media Marketing, Figma for Python, or Video Editing for SEO. Join mentors and ambitious learners exchanging knowledge directly.
          </p>

          {/* Feature Highlights Grid */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-3.5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 space-y-1.5">
              <div className="flex items-center gap-2 text-primary-300 text-xs font-bold">
                <ArrowRightLeft className="w-4 h-4" />
                <span>Deterministic Match</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Instant 2-way compatibility score for what you teach ↔ what you want.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 space-y-1.5">
              <div className="flex items-center gap-2 text-accent-300 text-xs font-bold">
                <Video className="w-4 h-4" />
                <span>Multi-Channel Classes</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Zoom, WhatsApp Video, Google Classroom, Meet & Screen Recordings.
              </p>
            </div>
          </div>

          <div className="space-y-2.5 pt-2 text-xs text-slate-300 font-medium">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>100% Free peer-to-peer knowledge bartering — Zero tuition fees</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Formal digital exchange agreements with verified milestone tracking</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 text-xs text-slate-400 flex items-center justify-between">
          <span>© {new Date().getFullYear()} SkillSwap Inc.</span>
          <span className="text-primary-400 font-semibold">Your skills are your currency</span>
        </div>
      </div>

      {/* Right Form Container */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 overflow-y-auto mesh-bg">
        <div className="w-full max-w-md space-y-6">
          <div className="lg:hidden flex items-center justify-center pb-2">
            <Link to="/">
              <BrandLogo size="md" />
            </Link>
          </div>
          <Outlet />
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};
