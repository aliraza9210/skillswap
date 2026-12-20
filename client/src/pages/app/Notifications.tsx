import React, { useState, useEffect } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { NotificationItem } from '../../components/common/NotificationItem';
import { notificationService } from '../../services/api';
import { Notification } from '../../types/agreement.types';
import { toast } from '../../hooks/useToast';

export const Notifications: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchNotifications = () => {
    setIsLoading(true);
    notificationService
      .getNotifications()
      .then((res) => {
        setNotifications(res.data?.notifications || []);
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleMarkAllRead = async () => {
    try {
      await notificationService.markAllRead();
      toast.success('All marked as read');
      fetchNotifications();
    } catch {
      toast.error('Failed to mark all as read');
    }
  };

  const handleMarkSingle = async (id: string) => {
    try {
      await notificationService.markRead(id);
      fetchNotifications();
    } catch {
      // ignore
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary-600" />
            Notifications Center
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Updates on proposals, agreement acceptances, scheduled sessions, and reviews.
          </p>
        </div>

        <Button size="sm" variant="secondary" leftIcon={<CheckCheck className="w-4 h-4" />} onClick={handleMarkAllRead}>
          Mark All Read
        </Button>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-xs text-slate-400">Loading notifications...</div>
      ) : notifications.length === 0 ? (
        <Card className="p-12 text-center text-xs text-slate-400">
          You're all caught up! No notifications.
        </Card>
      ) : (
        <div className="space-y-2">
          {notifications.map((n) => (
            <NotificationItem key={n._id} notification={n} onRead={handleMarkSingle} />
          ))}
        </div>
      )}
    </div>
  );
};
