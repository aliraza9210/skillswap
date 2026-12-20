import React from 'react';
import { Link } from 'react-router-dom';
import { User, Calendar, Video } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { useAuth } from '../../../hooks/useAuth';

export const Settings: React.FC = () => {
  const { user } = useAuth();

  const settingsMenu = [
    {
      to: '/profile/edit',
      title: 'Profile & Skills',
      desc: 'Update your name, bio, experience level, and teachable/desired skills.',
      icon: <User className="w-5 h-5 text-primary-500" />,
    },
    {
      to: '/settings/availability',
      title: 'Weekly Teaching Availability',
      desc: 'Set your recurring schedule and timezone for partner matching.',
      icon: <Calendar className="w-5 h-5 text-emerald-500" />,
    },
    {
      to: '/settings/integrations',
      title: 'Meeting Integrations',
      desc: 'Configure Zoom, Google Meet, and WhatsApp sharing.',
      icon: <Video className="w-5 h-5 text-sky-500" />,
    },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      <div className="space-y-1">
        <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100">Account Settings</h1>
        <p className="text-xs text-slate-500 font-medium">
          Manage your account preferences, schedule availability, and integrations.
        </p>
      </div>

      <div className="space-y-3">
        {settingsMenu.map((item, idx) => (
          <Link key={idx} to={item.to} className="block">
            <Card hover className="p-4 flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                {item.icon}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">{item.title}</h3>
                <p className="text-xs text-slate-500">{item.desc}</p>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};
