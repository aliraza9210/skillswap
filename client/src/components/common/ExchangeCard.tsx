import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightLeft, Calendar, UserCheck, ChevronRight } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';
import { ProgressBar } from '../ui/ProgressBar';
import { Agreement } from '../../types/agreement.types';
import { User } from '../../types/user.types';

export interface ExchangeCardProps {
  agreement: Agreement;
  currentUser?: User | null;
}

export const ExchangeCard: React.FC<ExchangeCardProps> = ({ agreement, currentUser }) => {
  const currentUserId = currentUser?._id;
  const myParticipant = agreement.participants?.find((p) => p.user?._id === currentUserId);
  const partnerParticipant = agreement.participants?.find((p) => p.user?._id !== currentUserId);

  const myProgress = myParticipant
    ? Math.round(((myParticipant.completedSessions || 0) / (myParticipant.totalSessions || 1)) * 100)
    : 0;

  const partnerProgress = partnerParticipant
    ? Math.round(
        ((partnerParticipant.completedSessions || 0) / (partnerParticipant.totalSessions || 1)) * 100
      )
    : 0;

  const overallProgress = Math.round((myProgress + partnerProgress) / 2);

  const statusBadge = {
    active: <Badge variant="success">Active</Badge>,
    pending_acceptance: <Badge variant="warning">Pending Acceptance</Badge>,
    completed: <Badge variant="purple">Completed</Badge>,
    cancelled: <Badge variant="error">Cancelled</Badge>,
    disputed: <Badge variant="error">Disputed</Badge>,
  }[agreement.status] || <Badge>{agreement.status}</Badge>;

  return (
    <Link to={`/agreements/${agreement._id}`} className="block group">
      <Card hover className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-1">
              {agreement.title}
            </h3>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Calendar className="w-3.5 h-3.5" />
              <span>Created {new Date(agreement.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
          {statusBadge}
        </div>

        {/* Exchange Partners */}
        <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
          <div className="flex items-center gap-2.5">
            <Avatar
              src={myParticipant?.user?.profile?.avatarUrl}
              name={myParticipant?.user?.profile?.fullName || 'You'}
              size="sm"
            />
            <div>
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">You</p>
              <p className="text-[11px] text-primary-600 dark:text-primary-400 font-medium">
                Teaching {myParticipant?.skillToTeach?.name || 'Skill'}
              </p>
            </div>
          </div>

          <ArrowRightLeft className="w-4 h-4 text-slate-400 shrink-0" />

          <div className="flex items-center gap-2.5 text-right">
            <div>
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                {partnerParticipant?.user?.profile?.fullName || 'Partner'}
              </p>
              <p className="text-[11px] text-accent-600 dark:text-accent-400 font-medium">
                Teaching {partnerParticipant?.skillToTeach?.name || 'Skill'}
              </p>
            </div>
            <Avatar
              src={partnerParticipant?.user?.profile?.avatarUrl}
              name={partnerParticipant?.user?.profile?.fullName || 'Partner'}
              size="sm"
            />
          </div>
        </div>

        {/* Progress Bars */}
        <div className="space-y-2 pt-1">
          <div className="flex justify-between items-center text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Overall Progress</span>
            <span className="font-bold text-primary-600 dark:text-primary-400">{overallProgress}%</span>
          </div>
          <ProgressBar value={overallProgress} color="purple" size="md" />

          <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-500 pt-1">
            <span>
              My teaching: {myParticipant?.completedSessions || 0}/{myParticipant?.totalSessions || 0}
            </span>
            <span className="text-right">
              Partner teaching: {partnerParticipant?.completedSessions || 0}/
              {partnerParticipant?.totalSessions || 0}
            </span>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-primary-600 dark:text-primary-400">
          <span>Open Workspace</span>
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </Card>
    </Link>
  );
};
