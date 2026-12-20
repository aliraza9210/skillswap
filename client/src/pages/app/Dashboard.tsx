import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Layers,
  Video,
  Sparkles,
  Award,
  ArrowRight,
  Plus,
  Send,
  Calendar,
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { ExchangeCard } from '../../components/common/ExchangeCard';
import { SessionCard } from '../../components/common/SessionCard';
import { UserCard } from '../../components/common/UserCard';
import { useAuth } from '../../hooks/useAuth';
import { agreementService, sessionService, matchService } from '../../services/api';
import { Agreement, Session } from '../../types/agreement.types';
import { MatchResult } from '../../types/user.types';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [agreements, setAgreements] = useState<Agreement[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [matches, setMatches] = useState<MatchResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      agreementService.getAgreements({ limit: 3, status: 'active' }),
      sessionService.getSessions({ limit: 3, status: 'scheduled' }),
      matchService.getMatches({ limit: 3 }),
    ])
      .then(([agreementsRes, sessionsRes, matchesRes]) => {
        setAgreements(agreementsRes.data?.agreements || []);
        setSessions(sessionsRes.data?.sessions || []);
        setMatches(matchesRes.data?.matches || []);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const greetingTime = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            {greetingTime()},{' '}
            <span className="gradient-text">{user?.profile?.fullName?.split(' ')[0] || user?.username}</span> 👋
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Here's an overview of your active knowledge trades and upcoming sessions.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link to="/discover">
            <Button size="sm" variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
              Find New Match
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Active Trades</span>
            <Layers className="w-4 h-4 text-primary-500" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-slate-100">
            {agreements.length}
          </p>
        </Card>

        <Card className="p-4 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Upcoming Sessions</span>
            <Video className="w-4 h-4 text-sky-500" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-slate-100">
            {sessions.length}
          </p>
        </Card>

        <Card className="p-4 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Teaching Skills</span>
            <Award className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-slate-100">
            {user?.skillsTeach?.length || 0}
          </p>
        </Card>

        <Card className="p-4 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Completed Trades</span>
            <Sparkles className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-slate-100">
            {user?.stats?.completedExchanges || 0}
          </p>
        </Card>
      </div>

      {/* Active Exchanges Workspace Preview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Layers className="w-5 h-5 text-primary-600" />
            Active Skill Exchanges
          </h2>
          <Link
            to="/agreements"
            className="text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {isLoading ? (
          <div className="text-center py-8 text-xs text-slate-400">Loading your exchanges...</div>
        ) : agreements.length === 0 ? (
          <Card className="p-8 text-center space-y-3">
            <p className="font-bold text-sm text-slate-700 dark:text-slate-300">No active skill exchanges yet</p>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Explore mentors in the Discover tab or check your Match Engine to start your first reciprocal barter!
            </p>
            <Link to="/discover">
              <Button size="sm" variant="primary">
                Discover Exchange Partners
              </Button>
            </Link>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {agreements.map((agreement) => (
              <ExchangeCard key={agreement._id} agreement={agreement} currentUser={user} />
            ))}
          </div>
        )}
      </div>

      {/* Upcoming Sessions Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-sky-500" />
            Upcoming Live Sessions
          </h2>
          <Link
            to="/sessions"
            className="text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1"
          >
            All Sessions <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {sessions.length === 0 ? (
          <Card className="p-6 text-center text-xs text-slate-400">
            No live sessions scheduled for today or this week.
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sessions.map((session) => (
              <SessionCard key={session._id} session={session} />
            ))}
          </div>
        )}
      </div>

      {/* Recommended Match Partners */}
      {matches.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              High Compatibility Matches For You
            </h2>
            <Link
              to="/matches"
              className="text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1"
            >
              See All Matches <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {matches.map((m) => (
              <UserCard key={m.user._id} user={m.user} matchResult={m} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
