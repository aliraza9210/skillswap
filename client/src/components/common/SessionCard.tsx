import React from 'react';
import {
  Calendar,
  Clock,
  Video,
  CheckCircle2,
  XCircle,
  Share2,
  MessageCircle,
  School,
  MonitorPlay,
  ExternalLink,
  PhoneCall,
  KeyRound,
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Avatar } from '../ui/Avatar';
import { Session, MeetingProvider } from '../../types/agreement.types';

export interface SessionCardProps {
  session: Session;
  onComplete?: (session: Session) => void;
  onCancel?: (session: Session) => void;
  onWhatsAppShare?: (session: Session) => void;
}

export const SessionCard: React.FC<SessionCardProps> = ({
  session,
  onComplete,
  onCancel,
  onWhatsAppShare,
}) => {
  const providerConfig = {
    zoom: {
      name: 'Zoom Meeting',
      color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30',
      icon: <Video className="w-3.5 h-3.5 text-blue-500" />,
      btnText: 'Launch Zoom',
      btnVariant: 'primary' as const,
    },
    whatsapp: {
      name: 'WhatsApp Video Call',
      color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
      icon: <MessageCircle className="w-3.5 h-3.5 text-emerald-500" />,
      btnText: 'Open WhatsApp Call',
      btnVariant: 'primary' as const,
    },
    google_classroom: {
      name: 'Google Classroom',
      color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30',
      icon: <School className="w-3.5 h-3.5 text-amber-500" />,
      btnText: 'Open Classroom',
      btnVariant: 'primary' as const,
    },
    google_meet: {
      name: 'Google Meet',
      color: 'bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/30',
      icon: <Video className="w-3.5 h-3.5 text-teal-500" />,
      btnText: 'Join Google Meet',
      btnVariant: 'primary' as const,
    },
    screen_recording: {
      name: 'Screen Recording',
      color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/30',
      icon: <MonitorPlay className="w-3.5 h-3.5 text-purple-500" />,
      btnText: 'Watch Recording',
      btnVariant: 'primary' as const,
    },
    manual: {
      name: 'Direct Video Room',
      color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/30',
      icon: <ExternalLink className="w-3.5 h-3.5 text-indigo-500" />,
      btnText: 'Join Session',
      btnVariant: 'primary' as const,
    },
  };

  const provider = providerConfig[session.meetingProvider || 'google_meet'] || providerConfig.manual;

  const statusBadge = {
    scheduled: <Badge variant="info">Scheduled</Badge>,
    live: <Badge variant="error">Live Now</Badge>,
    completed: <Badge variant="success">Completed</Badge>,
    cancelled: <Badge variant="error">Cancelled</Badge>,
    missed: <Badge variant="warning">Missed</Badge>,
  }[session.status] || <Badge>{session.status}</Badge>;

  return (
    <Card className="space-y-4 border border-slate-200/80 dark:border-slate-800 transition-all hover:shadow-lg hover:shadow-primary-500/5">
      {/* Header: Skill & Status */}
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-primary-600 bg-primary-50 dark:bg-primary-950/80 px-2.5 py-0.5 rounded-lg border border-primary-100 dark:border-primary-900/50">
              {session.skill?.name || 'Skill Session'}
            </span>
            {session.sessionNumber && (
              <span className="text-xs font-bold text-slate-400">
                Session #{session.sessionNumber}
              </span>
            )}
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-lg border ${provider.color}`}
            >
              {provider.icon}
              <span>{provider.name}</span>
            </span>
          </div>
          <h4 className="font-bold text-slate-900 dark:text-slate-100 text-base leading-snug">
            {session.title}
          </h4>
        </div>
        {statusBadge}
      </div>

      {session.description && (
        <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
          {session.description}
        </p>
      )}

      {/* Date, Time, Teacher & Learner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300 p-3.5 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-primary-500 shrink-0" />
          <span className="font-semibold">
            {new Date(session.date).toLocaleDateString(undefined, {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary-500 shrink-0" />
          <span className="font-semibold">{session.startTime} ({session.duration} mins)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-slate-400 font-medium">Teacher:</span>
          <Avatar src={session.teacher?.profile?.avatarUrl} name={session.teacher?.profile?.fullName || session.teacher?.username} size="xs" />
          <span className="font-bold text-slate-800 dark:text-slate-200 truncate">
            {session.teacher?.profile?.fullName || session.teacher?.username}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-slate-400 font-medium">Learner:</span>
          <Avatar src={session.learner?.profile?.avatarUrl} name={session.learner?.profile?.fullName || session.learner?.username} size="xs" />
          <span className="font-bold text-slate-800 dark:text-slate-200 truncate">
            {session.learner?.profile?.fullName || session.learner?.username}
          </span>
        </div>
      </div>

      {/* Additional Credentials (Passcode, Meeting ID, Classroom Code) */}
      {(session.meetingId || session.passcode || session.classroomCode || session.whatsappNumber) && (
        <div className="flex flex-wrap gap-3 p-2.5 rounded-xl bg-primary-50/50 dark:bg-primary-950/30 text-[11px] font-semibold text-slate-600 dark:text-slate-300 border border-primary-100 dark:border-primary-900/40">
          {session.meetingId && <span><strong>Meeting ID:</strong> {session.meetingId}</span>}
          {session.passcode && (
            <span className="flex items-center gap-1 text-primary-700 dark:text-primary-300">
              <KeyRound className="w-3 h-3" />
              <strong>Passcode:</strong> {session.passcode}
            </span>
          )}
          {session.classroomCode && <span><strong>Classroom Code:</strong> {session.classroomCode}</span>}
          {session.whatsappNumber && <span><strong>WhatsApp:</strong> {session.whatsappNumber}</span>}
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          {session.meetingUrl ? (
            <a href={session.meetingUrl} target="_blank" rel="noopener noreferrer">
              <Button size="sm" variant="primary" leftIcon={provider.icon}>
                {provider.btnText}
              </Button>
            </a>
          ) : (
            <span className="text-xs text-slate-400 italic">No link specified</span>
          )}

          {onWhatsAppShare && (
            <Button
              size="sm"
              variant="outline"
              leftIcon={<Share2 className="w-3.5 h-3.5 text-emerald-500" />}
              onClick={() => onWhatsAppShare(session)}
            >
              WhatsApp Invite
            </Button>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {session.status === 'scheduled' && onComplete && (
            <Button
              size="sm"
              variant="secondary"
              leftIcon={<CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
              onClick={() => onComplete(session)}
            >
              Complete
            </Button>
          )}
          {session.status === 'scheduled' && onCancel && (
            <Button
              size="sm"
              variant="ghost"
              leftIcon={<XCircle className="w-3.5 h-3.5 text-rose-500" />}
              onClick={() => onCancel(session)}
            >
              Cancel
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};
