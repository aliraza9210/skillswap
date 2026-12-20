import React from 'react';
import { Card } from '../../components/ui/Card';

export const Privacy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
      <h1 className="text-3xl font-extrabold tracking-tight">Privacy Policy</h1>
      <Card className="p-8 space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <p>At SkillSwap, your privacy and data security are our top priorities.</p>
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">Data We Collect</h2>
        <p>We only collect information necessary to facilitate peer matching, session coordination, and secure authentication.</p>
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">Media Security</h2>
        <p>Recorded lectures and resources uploaded to exchanges are restricted strictly to authorized agreement participants.</p>
      </Card>
    </div>
  );
};
