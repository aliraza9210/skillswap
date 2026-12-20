import React, { useState, useEffect } from 'react';
import { Users, Search, ShieldCheck, Ban, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { adminService } from '../../services/api';
import { User } from '../../types/user.types';
import { toast } from '../../hooks/useToast';

export const AdminUsers: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const fetchUsers = () => {
    setIsLoading(true);
    adminService
      .getUsers({ search: search || undefined })
      .then((res) => {
        setUsers(res.data?.users || []);
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchUsers();
  }, [search]);

  const handleSuspend = async (id: string) => {
    try {
      await adminService.suspendUser(id, 'Terms of service violation');
      toast.success('User suspended');
      fetchUsers();
    } catch {
      toast.error('Failed to suspend user');
    }
  };

  const handleUnsuspend = async (id: string) => {
    try {
      await adminService.unsuspendUser(id);
      toast.success('User unsuspended');
      fetchUsers();
    } catch {
      toast.error('Failed to unsuspend user');
    }
  };

  const handleVerify = async (id: string) => {
    try {
      await adminService.verifyUser(id);
      toast.success('User marked as verified');
      fetchUsers();
    } catch {
      toast.error('Failed to verify user');
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="space-y-1">
        <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Users className="w-6 h-6 text-purple-600" />
          User Moderation
        </h1>
        <p className="text-xs text-slate-500 font-medium">Manage member statuses, manual verifications, and suspensions.</p>
      </div>

      <Card className="p-4">
        <Input
          placeholder="Search by name, email, or username..."
          leftIcon={<Search className="w-4 h-4" />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Card>

      {isLoading ? (
        <div className="text-center py-12 text-xs text-slate-400">Loading users...</div>
      ) : (
        <div className="space-y-3">
          {users.map((u) => (
            <Card key={u._id} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Avatar src={u.profile?.avatarUrl} name={u.profile?.fullName} size="md" />
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">{u.profile?.fullName}</h4>
                    <Badge variant={u.role === 'admin' ? 'purple' : 'default'} size="sm">
                      {u.role}
                    </Badge>
                    {u.isSuspended && <Badge variant="error" size="sm">Suspended</Badge>}
                  </div>
                  <p className="text-xs text-slate-400 font-medium">{u.email} • @{u.username}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                {!u.verification?.email && (
                  <Button size="sm" variant="secondary" onClick={() => handleVerify(u._id)}>
                    Verify
                  </Button>
                )}

                {u.isSuspended ? (
                  <Button size="sm" variant="outline" onClick={() => handleUnsuspend(u._id)}>
                    Unsuspend
                  </Button>
                ) : (
                  <Button size="sm" variant="ghost" onClick={() => handleSuspend(u._id)}>
                    Suspend
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
