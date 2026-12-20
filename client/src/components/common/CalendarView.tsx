import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Video, Calendar as CalIcon } from 'lucide-react';
import clsx from 'clsx';
import { Session } from '../../types/agreement.types';

export interface CalendarViewProps {
  sessions: Session[];
  onSelectSession?: (session: Session) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({ sessions, onSelectSession }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayIndex = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  const getSessionsForDay = (day: number) => {
    return sessions.filter((s) => {
      const d = new Date(s.date);
      return d.getFullYear() === year && d.getMonth() === month && d.getDate() === day;
    });
  };

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-slate-900 dark:text-slate-100 text-lg flex items-center gap-2">
          <CalIcon className="w-5 h-5 text-primary-600" />
          {monthName}
        </h3>
        <div className="flex items-center gap-1">
          <button
            onClick={prevMonth}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={nextMonth}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center font-bold text-xs text-slate-400">
        {daysOfWeek.map((d) => (
          <div key={d} className="py-2">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1.5">
        {Array.from({ length: firstDayIndex }).map((_, i) => (
          <div key={`empty-${i}`} className="min-h-[70px] p-1 rounded-xl bg-slate-50/50 dark:bg-slate-950/20" />
        ))}

        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const daySessions = getSessionsForDay(day);
          const isToday =
            new Date().getDate() === day &&
            new Date().getMonth() === month &&
            new Date().getFullYear() === year;

          return (
            <div
              key={day}
              className={clsx(
                'min-h-[70px] p-1.5 rounded-xl border flex flex-col justify-between transition-colors',
                isToday
                  ? 'border-primary-500 bg-primary-50/20 dark:bg-primary-950/20'
                  : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900'
              )}
            >
              <span
                className={clsx(
                  'text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full',
                  isToday ? 'bg-primary-600 text-white' : 'text-slate-700 dark:text-slate-300'
                )}
              >
                {day}
              </span>

              <div className="space-y-1">
                {daySessions.map((s) => (
                  <button
                    key={s._id}
                    onClick={() => onSelectSession && onSelectSession(s)}
                    className="w-full text-left p-1 rounded bg-primary-50 dark:bg-primary-950 border border-primary-200/50 text-[10px] text-primary-700 dark:text-primary-300 font-semibold truncate flex items-center gap-1 hover:brightness-95"
                  >
                    <Video className="w-2.5 h-2.5 shrink-0" />
                    <span className="truncate">{s.startTime} {s.skill?.name || 'Class'}</span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
