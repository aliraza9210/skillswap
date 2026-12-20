import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Video, Play, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { agreementService, lectureService } from '../../services/api';
import { Agreement, Lecture } from '../../types/agreement.types';

export const Lectures: React.FC = () => {
  const [agreements, setAgreements] = useState<Agreement[]>([]);
  const [selectedAgreementId, setSelectedAgreementId] = useState<string>('');
  const [lectures, setLectures] = useState<Lecture[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    agreementService.getAgreements().then((res) => {
      const list = res.data?.agreements || [];
      setAgreements(list);
      if (list.length > 0) {
        setSelectedAgreementId(list[0]._id);
      } else {
        setIsLoading(false);
      }
    });
  }, []);

  useEffect(() => {
    if (selectedAgreementId) {
      setIsLoading(true);
      lectureService
        .getLectures(selectedAgreementId)
        .then((res) => {
          setLectures(res.data?.lectures || []);
        })
        .finally(() => setIsLoading(false));
    }
  }, [selectedAgreementId]);

  return (
    <div className="space-y-6 pb-12">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Video className="w-6 h-6 text-sky-500" />
          Recorded Lectures & Video Library
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">
          Watch recorded 1-on-1 lessons with progress bookmarking and signed secure playback.
        </p>
      </div>

      {agreements.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {agreements.map((a) => (
            <button
              key={a._id}
              onClick={() => setSelectedAgreementId(a._id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedAgreementId === a._id
                  ? 'bg-primary-600 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {a.title}
            </button>
          ))}
        </div>
      )}

      {isLoading ? (
        <div className="text-center py-12 text-xs text-slate-400">Loading lecture recordings...</div>
      ) : lectures.length === 0 ? (
        <Card className="p-12 text-center text-xs text-slate-400">
          No lecture recordings uploaded for this exchange yet.
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {lectures.map((lec) => (
            <Link key={lec._id} to={`/lectures/${lec._id}`}>
              <Card hover className="p-4 space-y-3">
                <div className="aspect-video rounded-xl bg-black/90 flex items-center justify-center text-white relative overflow-hidden group">
                  <Play className="w-10 h-10 group-hover:scale-125 transition-transform text-primary-400 fill-current" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 line-clamp-1">
                    {lec.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2">{lec.description || 'Class recording'}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
