import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, MapPin, Send, MessageSquare, Flame, Sparkles, ArrowRightLeft } from 'lucide-react';
import { Card } from '../ui/Card';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
import { SkillBadge } from './SkillBadge';
import { MatchScore } from './MatchScore';
import { RatingStars } from './RatingStars';
import { User, MatchResult } from '../../types/user.types';
import { useAuth } from '../../hooks/useAuth';

export interface UserCardProps {
  user: User;
  matchResult?: MatchResult;
  onPropose?: (user: User, prefill?: { offeredSkillId?: string; requestedSkillId?: string }) => void;
  onMessage?: (user: User) => void;
}

export const UserCard: React.FC<UserCardProps> = ({
  user,
  matchResult,
  onPropose,
  onMessage,
}) => {
  const { user: currentUser } = useAuth();

  // Helper to extract skill name & ID
  const getSkillId = (s: any) => (typeof s === 'string' ? s : s?._id || '');
  const getSkillName = (s: any) => (typeof s === 'string' ? s : s?.name || '');

  // Calculate matching skills between logged-in user and candidate
  const myTeachSkills = currentUser?.skillsTeach || [];
  const myLearnSkills = currentUser?.skillsLearn || [];
  const theirTeachSkills = user.skillsTeach || [];
  const theirLearnSkills = user.skillsLearn || [];

  // Skills I teach that they want to learn
  const iCanTeachThem = myTeachSkills.filter((myTeach) =>
    theirLearnSkills.some(
      (theirLearn) =>
        getSkillId(myTeach) === getSkillId(theirLearn) ||
        getSkillName(myTeach).toLowerCase() === getSkillName(theirLearn).toLowerCase()
    )
  );

  // Skills they teach that I want to learn
  const theyCanTeachMe = theirTeachSkills.filter((theirTeach) =>
    myLearnSkills.some(
      (myLearn) =>
        getSkillId(theirTeach) === getSkillId(myLearn) ||
        getSkillName(theirTeach).toLowerCase() === getSkillName(myLearn).toLowerCase()
    )
  );

  const isBilateralMatch = iCanTeachThem.length > 0 && theyCanTeachMe.length > 0;
  const isOneWayMatch = (iCanTeachThem.length > 0 && theyCanTeachMe.length === 0) || (theyCanTeachMe.length > 0 && iCanTeachThem.length === 0);

  const calculatedScore = matchResult?.score || (isBilateralMatch ? 98 : isOneWayMatch ? 65 : 40);

  const handleProposeClick = () => {
    if (!onPropose) return;
    const offeredSkillId = iCanTeachThem.length > 0 ? getSkillId(iCanTeachThem[0]) : undefined;
    const requestedSkillId = theyCanTeachMe.length > 0 ? getSkillId(theyCanTeachMe[0]) : undefined;
    onPropose(user, { offeredSkillId, requestedSkillId });
  };

  return (
    <Card hover className="flex flex-col justify-between h-full group border border-slate-200/80 dark:border-slate-800 transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/5">
      <div className="space-y-4">
        {/* Top header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={`/profile/${user._id}`}>
              <Avatar
                src={user.profile?.avatarUrl}
                name={user.profile?.fullName || user.username}
                size="lg"
                className="group-hover:ring-2 group-hover:ring-primary-500 transition-all shadow-sm"
              />
            </Link>
            <div>
              <Link
                to={`/profile/${user._id}`}
                className="font-bold text-slate-900 dark:text-slate-100 hover:text-primary-600 dark:hover:text-primary-400 transition-colors flex items-center gap-1.5"
              >
                <span>{user.profile?.fullName || user.username}</span>
                {user.verification?.email && (
                  <CheckCircle className="w-4 h-4 text-primary-500 fill-primary-50 dark:fill-primary-950" />
                )}
              </Link>
              <p className="text-xs text-slate-500 font-medium">@{user.username}</p>
              <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                <RatingStars
                  rating={user.stats?.rating || 0}
                  count={user.stats?.totalReviews}
                  showCount
                  size="sm"
                />
              </div>
            </div>
          </div>

          <MatchScore score={calculatedScore} size="sm" />
        </div>

        {/* Bilateral Match Highlight Banner */}
        {isBilateralMatch && (
          <div className="p-2.5 rounded-xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-primary-500/10 border border-emerald-500/30 text-xs space-y-1.5">
            <div className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-300">
              <Flame className="w-4 h-4 text-emerald-500 fill-emerald-500 animate-pulse" />
              <span>Perfect 2-Way Skill Compatibility!</span>
            </div>
            <div className="text-[11px] text-slate-700 dark:text-slate-300 space-y-0.5 pl-1">
              <p className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>You teach: <strong>{getSkillName(iCanTeachThem[0])}</strong> ➔ They want it!</span>
              </p>
              <p className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                <span>They teach: <strong>{getSkillName(theyCanTeachMe[0])}</strong> ➔ You want it!</span>
              </p>
            </div>
          </div>
        )}

        {/* Location & Experience */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
          {user.profile?.location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              {user.profile.location}
            </span>
          )}
          {user.profile?.experience && (
            <span className="capitalize font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px]">
              {user.profile.experience}
            </span>
          )}
          <span>{user.stats?.completedExchanges || 0} exchanges</span>
        </div>

        {/* Bio */}
        {user.profile?.bio && (
          <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
            {user.profile.bio}
          </p>
        )}

        {/* Skills Can Teach */}
        <div className="space-y-1.5">
          <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
            Can Teach (Mentor)
          </span>
          <div className="flex flex-wrap gap-1.5">
            {user.skillsTeach?.length > 0 ? (
              user.skillsTeach.slice(0, 3).map((s) => (
                <SkillBadge key={typeof s === 'string' ? s : s._id} skill={s} variant="teach" />
              ))
            ) : (
              <span className="text-xs text-slate-400 italic">No skills listed</span>
            )}
            {user.skillsTeach?.length > 3 && (
              <span className="text-xs font-semibold text-slate-400 self-center">
                +{user.skillsTeach.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Skills Wants to Learn */}
        <div className="space-y-1.5">
          <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
            Wants to Learn (Student)
          </span>
          <div className="flex flex-wrap gap-1.5">
            {user.skillsLearn?.length > 0 ? (
              user.skillsLearn.slice(0, 3).map((s) => (
                <SkillBadge key={typeof s === 'string' ? s : s._id} skill={s} variant="learn" />
              ))
            ) : (
              <span className="text-xs text-slate-400 italic">Open to explore</span>
            )}
            {user.skillsLearn?.length > 3 && (
              <span className="text-xs font-semibold text-slate-400 self-center">
                +{user.skillsLearn.length - 3} more
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2 pt-4 mt-4 border-t border-slate-100 dark:border-slate-800/80">
        <Button
          variant="primary"
          size="sm"
          fullWidth
          leftIcon={<Send className="w-3.5 h-3.5" />}
          onClick={handleProposeClick}
        >
          {isBilateralMatch ? 'Instant Swap' : 'Propose Exchange'}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          leftIcon={<MessageSquare className="w-3.5 h-3.5" />}
          onClick={() => onMessage && onMessage(user)}
        >
          Chat
        </Button>
      </div>
    </Card>
  );
};
