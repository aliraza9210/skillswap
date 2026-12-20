import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Video } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { VideoPlayer } from '../../components/common/VideoPlayer';
import { lectureService } from '../../services/api';
import { Lecture } from '../../types/agreement.types';
import { toast } from '../../hooks/useToast';

export const LectureDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [lecture, setLecture] = useState<Lecture | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (id) {
      setIsLoading(true);
      lectureService
        .getLecture(id)
        .then((res) => {
          setLecture(res.data?.lecture || null);
        })
        .catch(() => {
          toast.error('Failed to load lecture or access denied');
        })
        .finally(() => setIsLoading(false));
    }
  }, [id]);

  if (isLoading) {
    return <div className="text-center py-16 text-xs text-slate-400">Loading lecture video...</div>;
  }

  if (!lecture) {
    return <div className="text-center py-16 text-sm text-slate-400">Lecture not found</div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <Link
        to="/lectures"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Lectures
      </Link>

      <VideoPlayer
        src={lecture.videoUrl}
        title={lecture.title}
        initialPosition={lecture.userProgress?.lastPosition || 0}
        onProgress={(prog) => {
          lectureService.updateProgress(lecture._id, prog).catch(() => {});
        }}
      />

      <Card className="p-6 space-y-3">
        <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100">{lecture.title}</h1>
        {lecture.description && (
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {lecture.description}
          </p>
        )}
      </Card>
    </div>
  );
};
