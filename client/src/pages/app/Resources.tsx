import React, { useState, useEffect } from 'react';
import { FileCheck, ExternalLink, Download } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { agreementService, resourceService } from '../../services/api';
import { Agreement, Resource } from '../../types/agreement.types';

export const Resources: React.FC = () => {
  const [agreements, setAgreements] = useState<Agreement[]>([]);
  const [selectedAgreementId, setSelectedAgreementId] = useState<string>('');
  const [resources, setResources] = useState<Resource[]>([]);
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
      resourceService
        .getResources(selectedAgreementId)
        .then((res) => {
          setResources(res.data?.resources || []);
        })
        .finally(() => setIsLoading(false));
    }
  }, [selectedAgreementId]);

  return (
    <div className="space-y-6 pb-12">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <FileCheck className="w-6 h-6 text-primary-500" />
          Shared Files & Study Materials
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">
          Download PDF notes, cheatsheets, and project files shared during your exchange sessions.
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
        <div className="text-center py-12 text-xs text-slate-400">Loading resources...</div>
      ) : resources.length === 0 ? (
        <Card className="p-12 text-center text-xs text-slate-400">
          No shared materials in this exchange yet.
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {resources.map((r) => (
            <Card key={r._id} className="p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-primary-50 dark:bg-primary-950 text-primary-600">
                  <FileCheck className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-xs truncate text-slate-900 dark:text-slate-100">{r.title}</h4>
                  <p className="text-[10px] text-slate-400 uppercase font-semibold">{r.fileType || 'Doc'}</p>
                </div>
              </div>
              {r.description && <p className="text-xs text-slate-500 line-clamp-2">{r.description}</p>}
              <a href={r.fileUrl} target="_blank" rel="noreferrer" download className="block">
                <Button size="sm" variant="secondary" fullWidth rightIcon={<Download className="w-3.5 h-3.5" />}>
                  Download
                </Button>
              </a>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
