import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  Globe,
  Github,
  Linkedin,
  Calendar,
  Star,
  CheckCircle,
  Edit,
  Award,
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Avatar } from '../../components/ui/Avatar';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { SkillBadge } from '../../components/common/SkillBadge';
import { RatingStars } from '../../components/common/RatingStars';
import { useAuth } from '../../hooks/useAuth';
import { userService, reviewService } from '../../services/api';
import { User } from '../../types/user.types';
import { Review } from '../../types/agreement.types';

export const Profile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user: currentUser } = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const isOwnProfile = !id || id === currentUser?._id;
  const targetId = isOwnProfile ? currentUser?._id : id;

  useEffect(() => {
    if (!targetId) return;
    setIsLoading(true);
    Promise.all([
      isOwnProfile ? userService.getMe() : userService.getUserById(targetId),
      reviewService.getUserReviews(targetId),
    ])
      .then(([userRes, reviewsRes]) => {
        setUser(userRes.data?.user || null);
        setReviews(reviewsRes.data?.reviews || []);
      })
      .finally(() => setIsLoading(false));
  }, [targetId, isOwnProfile]);

  if (isLoading) {
    return <div className="text-center py-12 text-xs text-slate-400">Loading profile...</div>;
  }

  if (!user) {
    return <div className="text-center py-12 text-sm text-slate-400">User not found</div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Header Banner & Info */}
      <Card className="p-6 sm:p-8 space-y-6 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Avatar src={user.profile.avatarUrl} name={user.profile.fullName} size="xl" />
            <div className="space-y-1">
              <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <span>{user.profile.fullName}</span>
                {user.verification?.email && (
                  <CheckCircle className="w-5 h-5 text-primary-500 fill-primary-50 dark:fill-primary-950" />
                )}
              </h1>
              <p className="text-xs font-semibold text-slate-400">@{user.username}</p>
              {user.profile.profession && (
                <p className="text-xs font-bold text-primary-600 dark:text-primary-400">
                  {user.profile.profession}
                </p>
              )}
            </div>
          </div>

          {isOwnProfile && (
            <Link to="/profile/edit">
              <Button size="sm" variant="secondary" leftIcon={<Edit className="w-3.5 h-3.5" />}>
                Edit Profile
              </Button>
            </Link>
          )}
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl text-center">
          <div>
            <span className="text-xs text-slate-400 font-medium">Rating</span>
            <div className="flex justify-center mt-0.5">
              <RatingStars rating={user.stats?.rating || 0} size="sm" />
            </div>
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium">Completed Swaps</span>
            <p className="font-extrabold text-sm text-slate-900 dark:text-slate-100 mt-0.5">
              {user.stats?.completedExchanges || 0}
            </p>
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium">Teaching Sessions</span>
            <p className="font-extrabold text-sm text-slate-900 dark:text-slate-100 mt-0.5">
              {user.stats?.teachingSessions || 0}
            </p>
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium">Response Rate</span>
            <p className="font-extrabold text-sm text-slate-900 dark:text-slate-100 mt-0.5">
              {user.stats?.responseRate || 100}%
            </p>
          </div>
        </div>

        {/* Bio */}
        {user.profile.bio && (
          <div className="space-y-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">About Me</h3>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {user.profile.bio}
            </p>
          </div>
        )}

        {/* Links & Details */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-2">
          {user.profile.location && (
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              {user.profile.location}
            </span>
          )}
          {user.profile.github && (
            <a href={user.profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-primary-600">
              <Github className="w-3.5 h-3.5" /> GitHub
            </a>
          )}
          {user.profile.linkedin && (
            <a href={user.profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-primary-600">
              <Linkedin className="w-3.5 h-3.5" /> LinkedIn
            </a>
          )}
        </div>
      </Card>

      {/* Skills Teaches / Learns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card className="p-6 space-y-3">
          <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Award className="w-4 h-4 text-primary-600" />
            Skills I Teach
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {user.skillsTeach?.length > 0 ? (
              user.skillsTeach.map((s) => (
                <SkillBadge key={typeof s === 'string' ? s : s._id} skill={s} variant="teach" />
              ))
            ) : (
              <p className="text-xs text-slate-400 italic">No teaching skills configured yet.</p>
            )}
          </div>
        </Card>

        <Card className="p-6 space-y-3">
          <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Award className="w-4 h-4 text-accent-500" />
            Skills I Want to Learn
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {user.skillsLearn?.length > 0 ? (
              user.skillsLearn.map((s) => (
                <SkillBadge key={typeof s === 'string' ? s : s._id} skill={s} variant="learn" />
              ))
            ) : (
              <p className="text-xs text-slate-400 italic">No learning interests configured yet.</p>
            )}
          </div>
        </Card>
      </div>

      {/* Reviews Section */}
      <Card className="p-6 space-y-4">
        <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
          Reviews & Feedback ({reviews.length})
        </h3>

        {reviews.length === 0 ? (
          <p className="text-xs text-slate-400 italic">No reviews received yet.</p>
        ) : (
          <div className="space-y-4">
            {reviews.map((r) => (
              <div key={r._id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar src={r.reviewer?.profile?.avatarUrl} name={r.reviewer?.profile?.fullName} size="xs" />
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {r.reviewer?.profile?.fullName}
                    </span>
                  </div>
                  <RatingStars rating={r.ratings?.overall || 5} size="sm" />
                </div>
                {r.comment && <p className="text-xs text-slate-600 dark:text-slate-300">{r.comment}</p>}
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};
