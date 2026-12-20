import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRightLeft,
  Sparkles,
  Search,
  Handshake,
  Video,
  Shield,
  Star,
  Users,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  Award,
  MessageCircle,
  School,
  MonitorPlay,
  Flame,
  Layers,
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { SkillBadge } from '../../components/common/SkillBadge';
import { RatingStars } from '../../components/common/RatingStars';
import { BrandLogo } from '../../components/common/BrandLogo';

export const Landing: React.FC = () => {
  return (
    <div className="space-y-24 pb-24 overflow-hidden mesh-bg">
      {/* ── 1. HERO SECTION ────────────────────────────────────────── */}
      <section className="relative pt-12 lg:pt-20 pb-12 overflow-hidden">
        {/* Dynamic Glowing Radial Blurs */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-primary-500/15 via-accent-500/15 to-pink-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-50 dark:bg-primary-950/70 border border-primary-100 dark:border-primary-900/60 text-primary-700 dark:text-primary-300 text-xs font-black shadow-sm"
              >
                <Flame className="w-4 h-4 text-primary-500 fill-primary-500 animate-pulse" />
                <span>The #1 Peer-to-Peer Skill Barter & Lecture Network</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="text-4xl sm:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.1]"
              >
                Share What You Know.{' '}
                <span className="gradient-text">Learn What You Don't.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium"
              >
                SkillSwap connects you directly with mentors and learners. Enter the skills you can teach and what you want to learn — our deterministic match engine finds your perfect barter partner. Conduct classes via Zoom, WhatsApp Video, Google Classroom, or Screen Recordings.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2"
              >
                <Link to="/register" className="w-full sm:w-auto">
                  <Button size="lg" variant="primary" fullWidth rightIcon={<ChevronRight className="w-4 h-4" />}>
                    Start Swapping Skills Free
                  </Button>
                </Link>
                <Link to="/skills" className="w-full sm:w-auto">
                  <Button size="lg" variant="secondary" fullWidth>
                    Explore 100+ Skills
                  </Button>
                </Link>
              </motion.div>

              {/* Supported Delivery Providers Strip */}
              <div className="pt-6 space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Deliver lectures flexibly via:
                </span>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-blue-900/50">
                    <Video className="w-3.5 h-3.5 text-blue-500" /> Zoom
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-100 dark:border-emerald-900/50">
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-500" /> WhatsApp Video
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-100 dark:border-amber-900/50">
                    <School className="w-3.5 h-3.5 text-amber-500" /> Google Classroom
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-100 dark:border-teal-900/50">
                    <Video className="w-3.5 h-3.5 text-teal-500" /> Google Meet
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-100 dark:border-purple-900/50">
                    <MonitorPlay className="w-3.5 h-3.5 text-purple-500" /> Screen Recordings
                  </span>
                </div>
              </div>
            </div>

            {/* Right Visual: The Live Reciprocal Match Simulation Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xl space-y-6">
                {/* Match Banner */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-accent-500" />
                    Bilateral Matching Engine
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-black flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 fill-emerald-500" />
                    100% Perfect Match
                  </span>
                </div>

                {/* User A: Ali */}
                <div className="p-4 rounded-2xl bg-primary-50/70 dark:bg-primary-950/50 border border-primary-100 dark:border-primary-900/60 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-primary-600 text-white font-bold flex items-center justify-center shadow-md">
                      MA
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Muhammad Ali</h4>
                      <p className="text-xs text-primary-600 dark:text-primary-400 font-semibold">Teaches: WordPress Dev</p>
                    </div>
                  </div>
                  <Badge variant="success">Teacher A</Badge>
                </div>

                {/* Reciprocal Animated Arrow Bar */}
                <div className="flex items-center justify-center -my-2 relative z-10">
                  <div className="px-4 py-1.5 rounded-full bg-gradient-to-r from-primary-600 via-accent-600 to-pink-600 text-white text-xs font-black flex items-center gap-2 shadow-lg shadow-primary-500/30 animate-pulse">
                    <ArrowRightLeft className="w-4 h-4" />
                    <span>Reciprocal Exchange</span>
                  </div>
                </div>

                {/* User B: Ahmed */}
                <div className="p-4 rounded-2xl bg-accent-500/10 dark:bg-accent-500/20 border border-accent-500/20 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-accent-600 text-white font-bold flex items-center justify-center shadow-md">
                      AK
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Ahmed Khan</h4>
                      <p className="text-xs text-accent-600 dark:text-accent-400 font-semibold">Teaches: Social Media Marketing</p>
                    </div>
                  </div>
                  <Badge variant="purple">Teacher B</Badge>
                </div>

                {/* Exchange Terms & Delivery */}
                <div className="p-3.5 bg-slate-50 dark:bg-slate-850 rounded-xl space-y-2 text-xs text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Ali teaches Ahmed: 8 WordPress development classes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Ahmed teaches Ali: 8 SMM & Meta Ads growth sessions</span>
                  </div>
                  <div className="flex items-center gap-2 pt-1 border-t border-slate-200/60 dark:border-slate-700/60 text-[11px] text-primary-600 dark:text-primary-400 font-semibold">
                    <Video className="w-3.5 h-3.5 shrink-0" />
                    <span>Conduct via Zoom or WhatsApp Video + Screen Recordings</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 2. HOW IT WORKS (4 STEPS) ─────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <Badge variant="purple">Simple 4-Step Process</Badge>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-slate-100">
            How SkillSwap Works
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
            From entering your skills to completing live sessions and recording progress.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              step: '01',
              title: 'Add Skills (Teach & Learn)',
              desc: 'Select the skills you can teach and choose what you want to learn in return.',
              icon: <Award className="w-6 h-6 text-primary-500" />,
            },
            {
              step: '02',
              title: 'Get Bilateral Matches',
              desc: 'Our deterministic algorithm pairs you with partners who want your skill and have what you need.',
              icon: <Sparkles className="w-6 h-6 text-accent-500" />,
            },
            {
              step: '03',
              title: 'Create Agreement',
              desc: 'Agree on number of sessions, timeline, and preferred delivery channels.',
              icon: <Handshake className="w-6 h-6 text-indigo-500" />,
            },
            {
              step: '04',
              title: 'Learn & Exchange Lectures',
              desc: 'Meet via Zoom, WhatsApp Video, Classroom, Meet, or upload recorded video lectures.',
              icon: <Video className="w-6 h-6 text-emerald-500" />,
            },
          ].map((item, idx) => (
            <Card key={idx} hover className="space-y-4 relative overflow-hidden border border-slate-200/80 dark:border-slate-800">
              <span className="text-4xl font-black text-slate-200/70 dark:text-slate-800/70 absolute top-4 right-4 pointer-events-none select-none">
                {item.step}
              </span>
              <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100">{item.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                {item.desc}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* ── 3. FEATURE HIGHLIGHTS ──────────────────────────────────── */}
      <section className="bg-white/60 dark:bg-slate-900/60 py-20 border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <Badge variant="purple">Modern Platform Features</Badge>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-slate-100">
              Everything You Need for Serious Peer Learning
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="space-y-4 border border-slate-200/80 dark:border-slate-800">
              <div className="w-12 h-12 rounded-2xl bg-primary-100 dark:bg-primary-950 text-primary-600 dark:text-primary-400 flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold">2-Way Deterministic Matcher</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Calculates exact reciprocal skill compatibility so both participants receive equal value from the trade.
              </p>
            </Card>

            <Card className="space-y-4 border border-slate-200/80 dark:border-slate-800">
              <div className="w-12 h-12 rounded-2xl bg-accent-500/20 text-accent-500 flex items-center justify-center">
                <Handshake className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold">Digital Exchange Agreements</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Structured workspaces with milestone tracking, bilateral lesson counters, and verified ratings.
              </p>
            </Card>

            <Card className="space-y-4 border border-slate-200/80 dark:border-slate-800">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
                <Video className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold">Multi-Channel Delivery</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Conduct classes via Zoom, WhatsApp Video Call, Google Classroom, Meet, or signed Screen Recording library.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* ── 4. CTA BANNER ─────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-14 rounded-3xl bg-gradient-to-tr from-primary-900 via-primary-800 to-accent-950 text-white text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-accent-500/20 rounded-full blur-2xl" />
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight relative z-10">
            Ready to swap your knowledge?
          </h2>
          <p className="text-sm sm:text-base text-primary-200 max-w-xl mx-auto font-medium relative z-10">
            Join developers, marketers, designers, and AI creators exchanging skills every day.
          </p>
          <div className="pt-2 relative z-10">
            <Link to="/register">
              <Button size="lg" className="bg-white text-primary-900 hover:bg-slate-100 shadow-xl font-bold">
                Create Free Account
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
