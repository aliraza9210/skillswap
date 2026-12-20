import React, { useState, useEffect } from 'react';
import { Video, Calendar as CalIcon, MessageCircle, School, MonitorPlay, Sparkles } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Tabs } from '../../components/ui/Tabs';
import { SessionCard } from '../../components/common/SessionCard';
import { sessionService, meetingService } from '../../services/api';
import { Session } from '../../types/agreement.types';
import { toast } from '../../hooks/useToast';

export const Sessions: React.FC = () => {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [activeTab, setActiveTab] = useState('scheduled');
  const [selectedProvider, setSelectedProvider] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(true);

  const fetchSessions = () => {
    setIsLoading(true);
    sessionService
      .getSessions({
        status: activeTab === 'all' ? undefined : activeTab,
      })
      .then((res) => {
        setSessions(res.data?.sessions || []);
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchSessions();
  }, [activeTab]);

  const handleComplete = async (session: Session) => {
    try {
      await sessionService.completeSession(session._id);
      toast.success('Session completed and stats recorded!');
      fetchSessions();
    } catch {
      toast.error('Failed to complete session');
    }
  };

  const handleCancel = async (session: Session) => {
    try {
      await sessionService.cancelSession(session._id);
      toast.info('Session cancelled');
      fetchSessions();
    } catch {
      toast.error('Failed to cancel session');
    }
  };

  const handleWhatsAppShare = async (session: Session) => {
    try {
      const res = await meetingService.getWhatsAppShare(session._id);
      window.open(res.data.shareUrl, '_blank');
    } catch {
      toast.error('Failed to generate WhatsApp share link');
    }
  };

  const filteredSessions = sessions.filter((s) => {
    if (selectedProvider === 'all') return true;
    return s.meetingProvider === selectedProvider;
  });

  return (
    <div className="space-y-6 pb-12">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Video className="w-6 h-6 text-sky-500" />
          Live Learning & Lecture Sessions
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">
          Manage upcoming scheduled sessions via Zoom, WhatsApp Video, Google Classroom, Google Meet, and Screen Recordings.
        </p>
      </div>

      {/* Tabs Menu */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Tabs
          tabs={[
            { id: 'scheduled', label: 'Upcoming' },
            { id: 'completed', label: 'Completed History' },
            { id: 'all', label: 'All Sessions' },
          ]}
          activeTab={activeTab}
          onChange={(id) => setActiveTab(id)}
        />

        {/* Delivery Provider Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-2xl border border-slate-200 dark:border-slate-700/60">
          {[
            { id: 'all', label: 'All Methods' },
            { id: 'zoom', label: 'Zoom' },
            { id: 'whatsapp', label: 'WhatsApp' },
            { id: 'google_classroom', label: 'Classroom' },
            { id: 'google_meet', label: 'Meet' },
            { id: 'screen_recording', label: 'Recording' },
          ].map((p) => (
            <button
              key={p.id}
              onClick={() => setSelectedProvider(p.id)}
              className={`px-3 py-1 text-xs font-bold rounded-xl transition-all ${
                selectedProvider === p.id
                  ? 'bg-white dark:bg-slate-900 text-primary-600 dark:text-primary-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-16 text-xs text-slate-400">Loading sessions...</div>
      ) : filteredSessions.length === 0 ? (
        <Card className="p-12 text-center text-xs text-slate-400 space-y-2">
          <p className="font-bold text-sm text-slate-700 dark:text-slate-300">
            No {activeTab} sessions found {selectedProvider !== 'all' && `for ${selectedProvider}`}
          </p>
          <p className="text-xs text-slate-500">Go to your active Exchange Workspace to schedule a new live class.</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredSessions.map((s) => (
            <SessionCard
              key={s._id}
              session={s}
              onComplete={handleComplete}
              onCancel={handleCancel}
              onWhatsAppShare={handleWhatsAppShare}
            />
          ))}
        </div>
      )}
    </div>
  );
};
