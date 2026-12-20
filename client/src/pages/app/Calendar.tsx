import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Video } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { CalendarView } from '../../components/common/CalendarView';
import { SessionCard } from '../../components/common/SessionCard';
import { sessionService } from '../../services/api';
import { Session } from '../../types/agreement.types';

export const Calendar: React.FC = () => {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    sessionService
      .getSessions({ limit: 100 })
      .then((res) => {
        setSessions(res.data?.sessions || []);
      })
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="space-y-6 pb-12">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <CalendarIcon className="w-6 h-6 text-primary-600" />
          Sessions Schedule & Calendar
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">
          View all scheduled teaching and learning dates across your exchange agreements.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <CalendarView sessions={sessions} onSelectSession={(s) => setSelectedSession(s)} />
        </div>

        <div>
          <Card className="p-6 space-y-4">
            <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
              Selected Session Details
            </h3>

            {selectedSession ? (
              <SessionCard session={selectedSession} />
            ) : (
              <p className="text-xs text-slate-400 italic">Click on any scheduled date or meeting to view details.</p>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};
