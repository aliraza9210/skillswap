import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Award, Search, Handshake, Video } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export const HowItWorks: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight">How SkillSwap Works</h1>
        <p className="text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          SkillSwap is built on reciprocal knowledge trading. Here is the step-by-step lifecycle of an exchange.
        </p>
      </div>

      <div className="space-y-8">
        <Card className="p-8 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-primary-50 dark:bg-primary-950 text-primary-600">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary-500">Phase 1</span>
              <h2 className="text-xl font-bold">1. Define Your Skill Profile</h2>
            </div>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            When you register, you specify the skills you are qualified to teach (with years of experience) and the skills you are eager to learn.
          </p>
        </Card>

        <Card className="p-8 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-accent-500/10 text-accent-500">
              <Search className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-accent-500">Phase 2</span>
              <h2 className="text-xl font-bold">2. Discover Mutual Matches</h2>
            </div>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Our match engine ranks potential exchange partners. If User A teaches WordPress and wants SEO, and User B teaches SEO and wants WordPress, the system calculates a 98%+ match.
          </p>
        </Card>

        <Card className="p-8 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600">
              <Handshake className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-500">Phase 3</span>
              <h2 className="text-xl font-bold">3. Form a Formal Digital Agreement</h2>
            </div>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Once a proposal is accepted, a formal Skill Exchange Agreement is generated specifying the number of sessions, duration, and curriculum expectations.
          </p>
        </Card>

        <Card className="p-8 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-sky-50 dark:bg-sky-950 text-sky-600">
              <Video className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-500">Phase 4</span>
              <h2 className="text-xl font-bold">4. Schedule, Learn & Review</h2>
            </div>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Conduct live video meetings via Zoom or Google Meet, upload recordings for offline review, track milestones, and submit bilateral reviews when complete.
          </p>
        </Card>
      </div>

      <div className="text-center pt-8">
        <Link to="/register">
          <Button size="lg" variant="primary">
            Start Your First Skill Swap Now
          </Button>
        </Link>
      </div>
    </div>
  );
};
