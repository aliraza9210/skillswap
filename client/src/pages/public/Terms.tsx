import React from 'react';
import { Card } from '../../components/ui/Card';

export const Terms: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
      <h1 className="text-3xl font-extrabold tracking-tight">Terms of Service</h1>
      <Card className="p-8 space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <p>Welcome to SkillSwap. By accessing or using our platform, you agree to comply with our Terms of Service.</p>
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">1. Nature of the Platform</h2>
        <p>SkillSwap is a reciprocal knowledge-exchange platform. Users do not exchange currency for basic skill swaps.</p>
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">2. Code of Conduct</h2>
        <p>Users must maintain a respectful, professional, and harassment-free environment during all sessions and chats.</p>
      </Card>
    </div>
  );
};
