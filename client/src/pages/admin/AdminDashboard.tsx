import React, { useEffect, useState } from 'react';
import { Users, Layers, Video, Award, AlertTriangle, TrendingUp, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { adminService } from '../../services/api';

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    adminService
      .getStats()
      .then((res) => setStats(res.data))
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return <div className="text-center py-12 text-xs text-slate-400">Loading admin telemetry...</div>;
  }

  return (
    <div className="space-y-6 pb-12">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
          Admin Operations Dashboard
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">
          Platform-wide health, active user barter exchanges, and moderation queue.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase">Total Users</span>
            <Users className="w-4 h-4 text-primary-500" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-slate-100">{stats?.totalUsers || 0}</p>
        </Card>

        <Card className="p-4 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase">Active Agreements</span>
            <Layers className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-slate-100">{stats?.activeAgreements || 0}</p>
        </Card>

        <Card className="p-4 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase">Completed Sessions</span>
            <Video className="w-4 h-4 text-sky-500" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-slate-100">{stats?.completedSessions || 0}</p>
        </Card>

        <Card className="p-4 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase">Pending Reports</span>
            <AlertTriangle className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-slate-100">{stats?.pendingReports || 0}</p>
        </Card>
      </div>
    </div>
  );
};
