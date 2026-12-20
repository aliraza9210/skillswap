import React from 'react';
import { Card } from '../../components/ui/Card';
import { Sparkles, Shield, Heart } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center space-y-3">
        <h1 className="text-4xl font-black tracking-tight">About SkillSwap</h1>
        <p className="text-base text-slate-600 dark:text-slate-400">
          Reimagining professional education through direct peer-to-peer barter.
        </p>
      </div>

      <div className="space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
        <Card className="p-8 space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary-500" />
            Our Vision
          </h2>
          <p>
            Traditional courses often cost hundreds of dollars and lack interactive accountability. SkillSwap was founded on a simple principle: <strong>Everyone has something valuable to teach, and everyone has something new to learn.</strong>
          </p>
        </Card>

        <Card className="p-8 space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Shield className="w-5 h-5 text-emerald-500" />
            Commitment to Safety & Trust
          </h2>
          <p>
            We enforce strict user accountability with bilateral verification, formal learning agreements, lesson tracking, verified participant ratings, and transparent moderation.
          </p>
        </Card>
      </div>
    </div>
  );
};
