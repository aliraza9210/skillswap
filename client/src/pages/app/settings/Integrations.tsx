import React, { useState, useEffect } from 'react';
import { Video, Share2, CheckCircle2, ShieldAlert } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { meetingService } from '../../../services/api';
import { toast } from '../../../hooks/useToast';

export const Integrations: React.FC = () => {
  const [providers, setProviders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    meetingService
      .getProviders()
      .then((res) => {
        setProviders(res.data?.providers || []);
      })
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      <div className="space-y-1">
        <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Video className="w-6 h-6 text-sky-500" />
          Meeting & Video Integrations
        </h1>
        <p className="text-xs text-slate-500 font-medium">
          Connect your video meeting tools or use universal manual link generation for skill exchange sessions.
        </p>
      </div>

      <div className="space-y-4">
        {providers.map((p) => (
          <Card key={p.id} className="p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">{p.name}</h3>
                <p className="text-xs text-slate-500">{p.description}</p>
              </div>
              <Badge variant={p.isConnected ? 'success' : 'default'}>
                {p.isConnected ? 'Active' : 'Available'}
              </Badge>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
              <span className="text-slate-400">
                {p.isConfigured ? 'Ready to use in sessions' : 'Manual link supported'}
              </span>
              <Button size="sm" variant="secondary" onClick={() => toast.info(`${p.name} is ready for use.`)}>
                Configure
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
