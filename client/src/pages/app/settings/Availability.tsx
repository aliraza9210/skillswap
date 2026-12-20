import React, { useState } from 'react';
import { Calendar, Save } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { userService } from '../../../services/api';
import { toast } from '../../../hooks/useToast';

const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const;

export const Availability: React.FC = () => {
  const [schedule, setSchedule] = useState([
    { day: 'monday', slots: [{ start: '18:00', end: '21:00' }], isAvailable: true },
    { day: 'wednesday', slots: [{ start: '18:00', end: '21:00' }], isAvailable: true },
    { day: 'friday', slots: [{ start: '19:00', end: '22:00' }], isAvailable: true },
    { day: 'saturday', slots: [{ start: '14:00', end: '18:00' }], isAvailable: true },
    { day: 'tuesday', slots: [], isAvailable: false },
    { day: 'thursday', slots: [], isAvailable: false },
    { day: 'sunday', slots: [], isAvailable: false },
  ]);
  const [timezone, setTimezone] = useState('UTC');
  const [isSaving, setIsSaving] = useState(false);

  const toggleDay = (dayName: string) => {
    setSchedule((prev) =>
      prev.map((s) =>
        s.day === dayName
          ? {
              ...s,
              isAvailable: !s.isAvailable,
              slots: !s.isAvailable ? [{ start: '18:00', end: '21:00' }] : [],
            }
          : s
      )
    );
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await userService.updateAvailability({ schedule, timezone });
      toast.success('Availability schedule saved!');
    } catch {
      toast.error('Failed to save availability');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      <div className="space-y-1">
        <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Calendar className="w-6 h-6 text-emerald-500" />
          Weekly Availability Schedule
        </h1>
        <p className="text-xs text-slate-500 font-medium">
          Set your preferred days and teaching hours so partners can match with your time.
        </p>
      </div>

      <Card className="p-6 space-y-4">
        <div className="space-y-3">
          {DAYS.map((day) => {
            const entry = schedule.find((s) => s.day === day);
            const isAvail = entry?.isAvailable;

            return (
              <div
                key={day}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={isAvail}
                    onChange={() => toggleDay(day)}
                    className="w-4 h-4 rounded text-primary-600 focus:ring-primary-500"
                  />
                  <span className="capitalize text-sm font-bold text-slate-800 dark:text-slate-200">
                    {day}
                  </span>
                </div>

                <div className="text-xs font-semibold text-slate-500">
                  {isAvail ? `${entry?.slots[0]?.start || '18:00'} - ${entry?.slots[0]?.end || '21:00'}` : 'Unavailable'}
                </div>
              </div>
            );
          })}
        </div>

        <Button
          variant="primary"
          size="lg"
          fullWidth
          isLoading={isSaving}
          leftIcon={<Save className="w-4 h-4" />}
          onClick={handleSave}
        >
          Save Availability Schedule
        </Button>
      </Card>
    </div>
  );
};
