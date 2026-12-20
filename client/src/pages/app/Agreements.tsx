import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Layers, Plus, Filter } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Tabs } from '../../components/ui/Tabs';
import { ExchangeCard } from '../../components/common/ExchangeCard';
import { agreementService } from '../../services/api';
import { Agreement } from '../../types/agreement.types';
import { useAuth } from '../../hooks/useAuth';

export const Agreements: React.FC = () => {
  const { user } = useAuth();
  const [agreements, setAgreements] = useState<Agreement[]>([]);
  const [activeTab, setActiveTab] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    agreementService
      .getAgreements({
        status: activeTab === 'all' ? undefined : activeTab,
      })
      .then((res) => {
        setAgreements(res.data?.agreements || []);
      })
      .finally(() => setIsLoading(false));
  }, [activeTab]);

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Layers className="w-6 h-6 text-primary-500" />
            Exchange Workspaces
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Your formal digital agreements, reciprocal session progress, lectures, and resources.
          </p>
        </div>

        <Link to="/discover">
          <Button size="sm" variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            New Exchange
          </Button>
        </Link>
      </div>

      <Tabs
        tabs={[
          { id: 'all', label: 'All Exchanges' },
          { id: 'active', label: 'Active Now' },
          { id: 'pending_acceptance', label: 'Pending Signature' },
          { id: 'completed', label: 'Completed' },
        ]}
        activeTab={activeTab}
        onChange={(id) => setActiveTab(id)}
      />

      {isLoading ? (
        <div className="text-center py-12 text-xs text-slate-400">Loading workspaces...</div>
      ) : agreements.length === 0 ? (
        <Card className="p-12 text-center space-y-3">
          <p className="text-sm font-bold text-slate-700 dark:text-slate-300">No exchanges found</p>
          <p className="text-xs text-slate-500">
            Accept a proposal or initiate an exchange from Discover to start your collaborative workspace.
          </p>
          <Link to="/discover">
            <Button size="sm" variant="primary">
              Discover Mentors
            </Button>
          </Link>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {agreements.map((a) => (
            <ExchangeCard key={a._id} agreement={a} currentUser={user} />
          ))}
        </div>
      )}
    </div>
  );
};
