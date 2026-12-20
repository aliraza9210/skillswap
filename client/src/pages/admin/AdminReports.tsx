import React, { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { adminService } from '../../services/api';
import { toast } from '../../hooks/useToast';

export const AdminReports: React.FC = () => {
  const [reports, setReports] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchReports = () => {
    setIsLoading(true);
    adminService
      .getReports()
      .then((res) => {
        setReports(res.data?.reports || []);
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleResolve = async (id: string) => {
    try {
      await adminService.resolveReport(id, { status: 'resolved', resolution: 'Reviewed and dismissed/addressed' });
      toast.success('Report resolved');
      fetchReports();
    } catch {
      toast.error('Failed to resolve report');
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="space-y-1">
        <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-amber-500" />
          Incident & User Reports
        </h1>
        <p className="text-xs text-slate-500 font-medium">Review and resolve safety/conduct flags reported by members.</p>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-xs text-slate-400">Loading incident reports...</div>
      ) : reports.length === 0 ? (
        <Card className="p-12 text-center text-xs text-slate-400">
          No incident reports currently pending review.
        </Card>
      ) : (
        <div className="space-y-3">
          {reports.map((r) => (
            <Card key={r._id} className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <Badge variant={r.status === 'pending' ? 'warning' : 'success'}>
                  {r.status.toUpperCase()}
                </Badge>
                <span className="text-[11px] text-slate-400">
                  {new Date(r.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="font-bold text-sm text-slate-900 dark:text-slate-100">{r.reason}</p>
              {r.description && <p className="text-xs text-slate-500">{r.description}</p>}
              {r.status === 'pending' && (
                <div className="pt-2">
                  <Button size="sm" variant="secondary" onClick={() => handleResolve(r._id)}>
                    Mark Resolved
                  </Button>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
