import React from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  CheckCircle,
  XCircle,
  Calendar,
  Video,
  FileCheck,
  Star,
  Bell,
  MessageSquare,
} from 'lucide-react';
import clsx from 'clsx';
import { Notification } from '../../types/agreement.types';

export interface NotificationItemProps {
  notification: Notification;
  onRead?: (id: string) => void;
}

export const NotificationItem: React.FC<NotificationItemProps> = ({
  notification,
  onRead,
}) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'new_proposal':
        return <FileText className="w-5 h-5 text-primary-500" />;
      case 'proposal_accepted':
      case 'agreement_accepted':
      case 'agreement_completed':
        return <CheckCircle className="w-5 h-5 text-emerald-500" />;
      case 'proposal_rejected':
      case 'session_cancelled':
        return <XCircle className="w-5 h-5 text-rose-500" />;
      case 'session_scheduled':
      case 'session_reminder':
        return <Calendar className="w-5 h-5 text-amber-500" />;
      case 'lecture_uploaded':
        return <Video className="w-5 h-5 text-sky-500" />;
      case 'resource_uploaded':
        return <FileCheck className="w-5 h-5 text-indigo-500" />;
      case 'review_received':
        return <Star className="w-5 h-5 text-amber-400" />;
      case 'new_message':
        return <MessageSquare className="w-5 h-5 text-primary-500" />;
      default:
        return <Bell className="w-5 h-5 text-slate-400" />;
    }
  };

  const Content = (
    <div
      onClick={() => onRead && !notification.isRead && onRead(notification._id)}
      className={clsx(
        'flex items-start gap-3.5 p-4 rounded-2xl transition-all cursor-pointer border',
        notification.isRead
          ? 'bg-white dark:bg-slate-900 border-slate-200/60 dark:border-slate-800 text-slate-600 dark:text-slate-400'
          : 'bg-primary-50/50 dark:bg-primary-950/30 border-primary-100 dark:border-primary-900/50 text-slate-900 dark:text-slate-100 shadow-sm'
      )}
    >
      <div className="p-2 rounded-xl bg-white dark:bg-slate-800 shadow-sm shrink-0 border border-slate-100 dark:border-slate-700">
        {getIcon(notification.type)}
      </div>
      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-baseline justify-between gap-2">
          <h4 className={clsx('text-sm truncate', !notification.isRead ? 'font-bold' : 'font-semibold')}>
            {notification.title}
          </h4>
          <span className="text-[11px] text-slate-400 shrink-0">
            {new Date(notification.createdAt).toLocaleDateString()}
          </span>
        </div>
        <p className="text-xs line-clamp-2 leading-relaxed">{notification.body}</p>
      </div>
      {!notification.isRead && (
        <span className="w-2 h-2 rounded-full bg-primary-600 shrink-0 self-center" />
      )}
    </div>
  );

  if (notification.actionUrl) {
    return <Link to={notification.actionUrl}>{Content}</Link>;
  }

  return Content;
};
