import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Layers,
  Calendar,
  Video,
  FileText,
  FileCheck,
  MessageSquare,
  Star,
  CheckCircle2,
  AlertCircle,
  Plus,
  ArrowRightLeft,
  Share2,
  Clock,
  ExternalLink,
  MessageCircle,
  School,
  MonitorPlay,
  KeyRound,
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { Tabs } from '../../components/ui/Tabs';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { SessionCard } from '../../components/common/SessionCard';
import { FileUpload } from '../../components/common/FileUpload';
import { ChatWindow } from '../../components/common/ChatWindow';
import { RatingStars } from '../../components/common/RatingStars';
import { VideoPlayer } from '../../components/common/VideoPlayer';
import {
  agreementService,
  sessionService,
  lectureService,
  resourceService,
  lessonService,
  reviewService,
  meetingService,
} from '../../services/api';
import { Agreement, Session, Lecture, Resource, Lesson, MeetingProvider } from '../../types/agreement.types';
import { useAuth } from '../../hooks/useAuth';
import { toast } from '../../hooks/useToast';

export const AgreementDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user: currentUser } = useAuth();
  const navigate = useNavigate();

  const [agreement, setAgreement] = useState<Agreement | null>(null);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [lectures, setLectures] = useState<Lecture[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(true);

  // Modal states
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [uploadLectureModalOpen, setUploadLectureModalOpen] = useState(false);
  const [uploadResourceModalOpen, setUploadResourceModalOpen] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);

  // Schedule session form
  const [sessionTitle, setSessionTitle] = useState('');
  const [sessionDate, setSessionDate] = useState('');
  const [sessionTime, setSessionTime] = useState('20:00');
  const [sessionDuration, setSessionDuration] = useState(60);
  const [selectedProvider, setSelectedProvider] = useState<MeetingProvider>('zoom');
  const [sessionMeetingUrl, setSessionMeetingUrl] = useState('');
  const [sessionMeetingId, setSessionMeetingId] = useState('');
  const [sessionPasscode, setSessionPasscode] = useState('');
  const [sessionWhatsappNumber, setSessionWhatsappNumber] = useState('');
  const [sessionClassroomCode, setSessionClassroomCode] = useState('');
  const [sessionRecordingUrl, setSessionRecordingUrl] = useState('');
  const [isScheduling, setIsScheduling] = useState(false);

  // Upload lecture form
  const [lectureFile, setLectureFile] = useState<File | null>(null);
  const [lectureTitle, setLectureTitle] = useState('');
  const [lectureDesc, setLectureDesc] = useState('');
  const [isUploadingLecture, setIsUploadingLecture] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Upload resource form
  const [resourceFile, setResourceFile] = useState<File | null>(null);
  const [resourceTitle, setResourceTitle] = useState('');
  const [resourceDesc, setResourceDesc] = useState('');
  const [isUploadingResource, setIsUploadingResource] = useState(false);

  // Review form
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  // Active playing video state
  const [activeLecture, setActiveLecture] = useState<Lecture | null>(null);

  const fetchWorkspaceData = () => {
    if (!id) return;
    setIsLoading(true);

    Promise.all([
      agreementService.getAgreement(id),
      sessionService.getSessions({ agreementId: id }),
      lectureService.getLectures(id),
      resourceService.getResources(id),
      lessonService.getLessons(id),
    ])
      .then(([agrRes, sessRes, lectRes, resRes, lesRes]) => {
        setAgreement(agrRes.data?.agreement || null);
        setSessions(sessRes.data?.sessions || []);
        setLectures(lectRes.data?.lectures || []);
        setResources(resRes.data?.resources || []);
        setLessons(lesRes.data?.lessons || []);
        if (lectRes.data?.lectures?.length > 0 && !activeLecture) {
          setActiveLecture(lectRes.data.lectures[0]);
        }
      })
      .catch(() => {
        toast.error('Failed to load exchange workspace or access denied');
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchWorkspaceData();
  }, [id]);

  if (isLoading) {
    return <div className="text-center py-16 text-xs text-slate-400">Loading Exchange Workspace...</div>;
  }

  if (!agreement) {
    return <div className="text-center py-16 text-sm text-slate-400">Workspace not found</div>;
  }

  const myParticipant = agreement.participants?.find((p) => p.user?._id === currentUser?._id);
  const partnerParticipant = agreement.participants?.find((p) => p.user?._id !== currentUser?._id);
  const hasAccepted = agreement.acceptedBy?.includes(currentUser?._id as any);

  const handleAcceptAgreement = async () => {
    try {
      const res = await agreementService.acceptAgreement(agreement._id);
      setAgreement(res.data.agreement);
      toast.success(res.message);
      fetchWorkspaceData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to accept agreement');
    }
  };

  const handleCompleteAgreement = async () => {
    try {
      await agreementService.completeAgreement(agreement._id);
      toast.success('Skill exchange completed! Please submit a review.');
      setReviewModalOpen(true);
      fetchWorkspaceData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to complete agreement');
    }
  };

  const handleScheduleSession = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsScheduling(true);

    let calculatedUrl = sessionMeetingUrl;
    if (selectedProvider === 'whatsapp' && sessionWhatsappNumber) {
      const clean = sessionWhatsappNumber.replace(/[^0-9]/g, '');
      calculatedUrl = `https://wa.me/${clean}?text=${encodeURIComponent(
        `Hello! Starting our SkillSwap lecture session: "${sessionTitle}"`
      )}`;
    } else if (selectedProvider === 'google_classroom' && sessionClassroomCode && !calculatedUrl) {
      calculatedUrl = `https://classroom.google.com/c/${sessionClassroomCode}`;
    } else if (selectedProvider === 'screen_recording' && sessionRecordingUrl) {
      calculatedUrl = sessionRecordingUrl;
    }

    try {
      await sessionService.createSession({
        agreementId: agreement._id,
        title: sessionTitle,
        date: sessionDate,
        startTime: sessionTime,
        duration: Number(sessionDuration),
        meetingProvider: selectedProvider,
        meetingUrl: calculatedUrl,
        meetingId: sessionMeetingId,
        passcode: sessionPasscode,
        whatsappNumber: sessionWhatsappNumber,
        classroomCode: sessionClassroomCode,
        recordingUrl: sessionRecordingUrl,
      });
      toast.success(`Session scheduled via ${selectedProvider.replace('_', ' ')}!`);
      setScheduleModalOpen(false);
      setSessionTitle('');
      fetchWorkspaceData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to schedule session');
    } finally {
      setIsScheduling(false);
    }
  };

  const handleUploadLecture = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lectureFile) {
      toast.error('Please select a video file');
      return;
    }

    const formData = new FormData();
    formData.append('video', lectureFile);
    formData.append('agreementId', agreement._id);
    formData.append('title', lectureTitle);
    formData.append('description', lectureDesc);

    setIsUploadingLecture(true);
    try {
      await lectureService.uploadLecture(formData, (pct) => setUploadProgress(pct));
      toast.success('Lecture uploaded successfully!');
      setUploadLectureModalOpen(false);
      setLectureFile(null);
      setLectureTitle('');
      fetchWorkspaceData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to upload lecture');
    } finally {
      setIsUploadingLecture(false);
    }
  };

  const handleUploadResource = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resourceFile) {
      toast.error('Please select a file to upload');
      return;
    }

    const formData = new FormData();
    formData.append('file', resourceFile);
    formData.append('agreementId', agreement._id);
    formData.append('title', resourceTitle);
    formData.append('description', resourceDesc);

    setIsUploadingResource(true);
    try {
      await resourceService.uploadResource(formData);
      toast.success('Resource shared with exchange partner!');
      setUploadResourceModalOpen(false);
      setResourceFile(null);
      setResourceTitle('');
      fetchWorkspaceData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to upload resource');
    } finally {
      setIsUploadingResource(false);
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerParticipant?.user?._id) return;

    setIsSubmittingReview(true);
    try {
      await reviewService.createReview({
        agreementId: agreement._id,
        revieweeId: partnerParticipant.user._id,
        ratings: { overall: reviewRating },
        comment: reviewComment,
      });
      toast.success('Thank you! Your review has been published.');
      setReviewModalOpen(false);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setIsSubmittingReview(false);
    }
  };

  const handleWhatsAppShare = async (session: Session) => {
    try {
      const res = await meetingService.getWhatsAppShare(session._id);
      window.open(res.data.shareUrl, '_blank');
    } catch {
      toast.error('Failed to generate WhatsApp share link');
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Top Banner: Status & Action Bar */}
      <Card className="p-6 space-y-6 border border-slate-200/80 dark:border-slate-800">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Formal Bilateral Exchange Workspace
              </span>
              <Badge
                variant={
                  agreement.status === 'active'
                    ? 'success'
                    : agreement.status === 'completed'
                    ? 'purple'
                    : 'warning'
                }
              >
                {agreement.status.replace('_', ' ').toUpperCase()}
              </Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-100">
              {agreement.title}
            </h1>
          </div>

          {/* Action buttons based on agreement state */}
          <div className="flex flex-wrap items-center gap-2">
            {agreement.status === 'pending_acceptance' && !hasAccepted && (
              <Button size="md" variant="primary" onClick={handleAcceptAgreement}>
                Accept Agreement & Sign
              </Button>
            )}

            {agreement.status === 'pending_acceptance' && hasAccepted && (
              <Badge variant="warning">Awaiting Partner Signature</Badge>
            )}

            {agreement.status === 'active' && (
              <>
                <Button
                  size="sm"
                  variant="primary"
                  leftIcon={<Plus className="w-4 h-4" />}
                  onClick={() => setScheduleModalOpen(true)}
                >
                  Schedule Next Session
                </Button>
                <Button size="sm" variant="secondary" onClick={handleCompleteAgreement}>
                  Mark Complete & Review
                </Button>
              </>
            )}

            {agreement.status === 'completed' && (
              <Button size="sm" variant="primary" leftIcon={<Star className="w-4 h-4" />} onClick={() => setReviewModalOpen(true)}>
                Leave Review
              </Button>
            )}
          </div>
        </div>

        {/* Bilateral Exchange Counters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {/* User A (You) */}
          <div className="p-4 bg-primary-50/50 dark:bg-primary-950/30 rounded-2xl border border-primary-100 dark:border-primary-900/50 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Avatar src={myParticipant?.user?.profile?.avatarUrl} name={myParticipant?.user?.profile?.fullName} size="sm" />
                <div>
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100">You (Teaching)</span>
                  <p className="text-xs text-primary-600 dark:text-primary-400 font-semibold">
                    {myParticipant?.skillToTeach?.name}
                  </p>
                </div>
              </div>
              <span className="text-xs font-black text-primary-700 dark:text-primary-300">
                {myParticipant?.completedSessions || 0} / {myParticipant?.totalSessions || 0} Completed
              </span>
            </div>
            <ProgressBar
              value={Math.round(((myParticipant?.completedSessions || 0) / (myParticipant?.totalSessions || 1)) * 100)}
              color="primary"
              size="sm"
            />
          </div>

          {/* User B (Partner) */}
          <div className="p-4 bg-accent-500/10 dark:bg-accent-500/20 rounded-2xl border border-accent-500/20 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Avatar src={partnerParticipant?.user?.profile?.avatarUrl} name={partnerParticipant?.user?.profile?.fullName} size="sm" />
                <div>
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    {partnerParticipant?.user?.profile?.fullName} (Teaching)
                  </span>
                  <p className="text-xs text-accent-600 dark:text-accent-400 font-semibold">
                    {partnerParticipant?.skillToTeach?.name}
                  </p>
                </div>
              </div>
              <span className="text-xs font-black text-accent-700 dark:text-accent-300">
                {partnerParticipant?.completedSessions || 0} / {partnerParticipant?.totalSessions || 0} Completed
              </span>
            </div>
            <ProgressBar
              value={Math.round(
                ((partnerParticipant?.completedSessions || 0) / (partnerParticipant?.totalSessions || 1)) * 100
              )}
              color="purple"
              size="sm"
            />
          </div>
        </div>
      </Card>

      {/* Tabs Menu */}
      <Tabs
        tabs={[
          { id: 'overview', label: 'Overview & Syllabus' },
          { id: 'sessions', label: `Live Sessions (${sessions.length})` },
          { id: 'lectures', label: `Recorded Lectures (${lectures.length})` },
          { id: 'resources', label: `Shared Files (${resources.length})` },
          { id: 'chat', label: 'Direct Chat' },
        ]}
        activeTab={activeTab}
        onChange={(id) => setActiveTab(id)}
      />

      {/* ── TAB 1: OVERVIEW & TERMS ─────────────────────────────────── */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6 space-y-3 border border-slate-200/80 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
                Agreed Terms & Mutual Commitment
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line font-medium">
                {agreement.terms || 'Both parties commit to active participation and high-quality skill instruction.'}
              </p>
            </Card>

            {/* Curriculum Outline */}
            <Card className="p-6 space-y-4 border border-slate-200/80 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
                Lesson Topics & Milestones ({lessons.length})
              </h3>
              {lessons.length === 0 ? (
                <p className="text-xs text-slate-400 italic">No structured lessons outlined yet.</p>
              ) : (
                <div className="space-y-2">
                  {lessons.map((l) => (
                    <div key={l._id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between border border-slate-100 dark:border-slate-800">
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-lg bg-primary-100 dark:bg-primary-950 text-primary-600 font-bold text-xs flex items-center justify-center">
                          {l.lessonNumber}
                        </span>
                        <div>
                          <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{l.title}</p>
                          {l.description && <p className="text-[11px] text-slate-400">{l.description}</p>}
                        </div>
                      </div>
                      <Badge variant="default" size="sm">
                        Milestone {l.lessonNumber}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          {/* Timeline & Supported Channels */}
          <div className="space-y-4">
            <Card className="p-6 space-y-4 border border-slate-200/80 dark:border-slate-800">
              <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">Delivery Channels</h3>
              <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-2 p-2 rounded-xl bg-blue-50/50 dark:bg-blue-950/30">
                  <Video className="w-4 h-4 text-blue-500" />
                  <span>Zoom Meetings & Screen Sharing</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/30">
                  <MessageCircle className="w-4 h-4 text-emerald-500" />
                  <span>WhatsApp Video Call & Chat</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-amber-50/50 dark:bg-amber-950/30">
                  <School className="w-4 h-4 text-amber-500" />
                  <span>Google Classroom Codes & Streams</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-teal-50/50 dark:bg-teal-950/30">
                  <Video className="w-4 h-4 text-teal-500" />
                  <span>Google Meet Rooms</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-purple-50/50 dark:bg-purple-950/30">
                  <MonitorPlay className="w-4 h-4 text-purple-500" />
                  <span>Screen Video Recordings & Notes</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* ── TAB 2: SESSIONS & SCHEDULE ───────────────────────────────── */}
      {activeTab === 'sessions' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
              Live & Scheduled Sessions ({sessions.length})
            </h3>
            {agreement.status === 'active' && (
              <Button
                size="sm"
                variant="primary"
                leftIcon={<Plus className="w-4 h-4" />}
                onClick={() => setScheduleModalOpen(true)}
              >
                Schedule Next Class
              </Button>
            )}
          </div>

          {sessions.length === 0 ? (
            <Card className="p-12 text-center space-y-3">
              <p className="font-bold text-sm">No live sessions scheduled yet</p>
              <p className="text-xs text-slate-500">Pick a time and conduct via Zoom, WhatsApp Video, Classroom, or Meet.</p>
              {agreement.status === 'active' && (
                <Button size="sm" variant="primary" onClick={() => setScheduleModalOpen(true)}>
                  Schedule First Session
                </Button>
              )}
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sessions.map((s) => (
                <SessionCard
                  key={s._id}
                  session={s}
                  onComplete={async (sess) => {
                    await sessionService.completeSession(sess._id);
                    toast.success('Session marked complete and progress recorded!');
                    fetchWorkspaceData();
                  }}
                  onWhatsAppShare={handleWhatsAppShare}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── TAB 3: LECTURES & RECORDINGS ────────────────────────────── */}
      {activeTab === 'lectures' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
              Recorded Video Lectures & Classes
            </h3>
            <Button
              size="sm"
              variant="primary"
              leftIcon={<Plus className="w-4 h-4" />}
              onClick={() => setUploadLectureModalOpen(true)}
            >
              Upload Lecture Video
            </Button>
          </div>

          {/* Active Video Player */}
          {activeLecture && (
            <div className="space-y-2">
              <VideoPlayer
                src={activeLecture.videoUrl}
                title={activeLecture.title}
                initialPosition={activeLecture.userProgress?.lastPosition || 0}
                onProgress={(prog) => {
                  lectureService.updateProgress(activeLecture._id, prog).catch(() => {});
                }}
              />
              <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
                <h4 className="font-bold text-base text-slate-900 dark:text-slate-100">{activeLecture.title}</h4>
                {activeLecture.description && (
                  <p className="text-xs text-slate-500 mt-1">{activeLecture.description}</p>
                )}
              </div>
            </div>
          )}

          {/* Lectures List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {lectures.map((lec) => (
              <Card
                key={lec._id}
                hover
                onClick={() => setActiveLecture(lec)}
                className={`p-4 space-y-2 cursor-pointer border transition-all ${
                  activeLecture?._id === lec._id ? 'ring-2 ring-primary-500 border-primary-500' : ''
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-xl bg-sky-50 dark:bg-sky-950 text-sky-600">
                    <Video className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className="font-bold text-xs truncate text-slate-900 dark:text-slate-100">{lec.title}</h5>
                    <p className="text-[10px] text-slate-400">Uploaded {new Date(lec.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* ── TAB 4: RESOURCES ────────────────────────────────────────── */}
      {activeTab === 'resources' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
              Shared Learning Files & Cheatsheets
            </h3>
            <Button
              size="sm"
              variant="primary"
              leftIcon={<Plus className="w-4 h-4" />}
              onClick={() => setUploadResourceModalOpen(true)}
            >
              Share Resource
            </Button>
          </div>

          {resources.length === 0 ? (
            <Card className="p-12 text-center text-xs text-slate-400">
              No files or cheatsheets shared in this exchange yet.
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {resources.map((res) => (
                <Card key={res._id} className="p-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-primary-50 dark:bg-primary-950 text-primary-600">
                      <FileCheck className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-xs truncate text-slate-900 dark:text-slate-100">{res.title}</h4>
                      <p className="text-[10px] text-slate-400 uppercase font-semibold">{res.fileType || 'File'}</p>
                    </div>
                  </div>
                  {res.description && <p className="text-xs text-slate-500 line-clamp-2">{res.description}</p>}
                  <a href={res.fileUrl} target="_blank" rel="noreferrer" download className="block">
                    <Button size="sm" variant="secondary" fullWidth rightIcon={<ExternalLink className="w-3.5 h-3.5" />}>
                      Download File
                    </Button>
                  </a>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── TAB 5: DIRECT CHAT ──────────────────────────────────────── */}
      {activeTab === 'chat' && (
        <div className="max-w-2xl mx-auto">
          <ChatWindow
            conversationId={agreement._id}
            recipientName={partnerParticipant?.user?.profile?.fullName}
            recipientAvatar={partnerParticipant?.user?.profile?.avatarUrl}
          />
        </div>
      )}

      {/* ── MODAL: SCHEDULE MULTI-CHANNEL SESSION ────────────────────── */}
      <Modal
        isOpen={scheduleModalOpen}
        onClose={() => setScheduleModalOpen(false)}
        title="Schedule Learning Session"
      >
        <form onSubmit={handleScheduleSession} className="space-y-4">
          <Input
            label="Session Title"
            placeholder="e.g. WordPress Session 7: Performance Optimization"
            value={sessionTitle}
            onChange={(e) => setSessionTitle(e.target.value)}
            required
          />

          {/* Delivery Method Selection */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">
              Select Delivery Channel:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { id: 'zoom', label: 'Zoom Meeting', icon: <Video className="w-3.5 h-3.5 text-blue-500" /> },
                { id: 'whatsapp', label: 'WhatsApp Video', icon: <MessageCircle className="w-3.5 h-3.5 text-emerald-500" /> },
                { id: 'google_classroom', label: 'Google Classroom', icon: <School className="w-3.5 h-3.5 text-amber-500" /> },
                { id: 'google_meet', label: 'Google Meet', icon: <Video className="w-3.5 h-3.5 text-teal-500" /> },
                { id: 'screen_recording', label: 'Screen Recording', icon: <MonitorPlay className="w-3.5 h-3.5 text-purple-500" /> },
              ].map((meth) => (
                <button
                  type="button"
                  key={meth.id}
                  onClick={() => setSelectedProvider(meth.id as MeetingProvider)}
                  className={`p-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 transition-all ${
                    selectedProvider === meth.id
                      ? 'bg-primary-50 dark:bg-primary-950 border-primary-500 text-primary-700 dark:text-primary-300 shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-850 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {meth.icon}
                  <span className="truncate">{meth.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Date"
              type="date"
              value={sessionDate}
              onChange={(e) => setSessionDate(e.target.value)}
              required
            />
            <Input
              label="Time"
              type="time"
              value={sessionTime}
              onChange={(e) => setSessionTime(e.target.value)}
              required
            />
          </div>

          {/* Conditional Provider Fields */}
          {selectedProvider === 'zoom' && (
            <div className="space-y-3 p-3.5 rounded-2xl bg-blue-50/50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50">
              <Input
                label="Zoom Meeting URL"
                placeholder="https://zoom.us/j/1234567890"
                value={sessionMeetingUrl}
                onChange={(e) => setSessionMeetingUrl(e.target.value)}
              />
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Meeting ID (Optional)"
                  placeholder="123 456 7890"
                  value={sessionMeetingId}
                  onChange={(e) => setSessionMeetingId(e.target.value)}
                />
                <Input
                  label="Passcode (Optional)"
                  placeholder="Pass123"
                  value={sessionPasscode}
                  onChange={(e) => setSessionPasscode(e.target.value)}
                />
              </div>
            </div>
          )}

          {selectedProvider === 'whatsapp' && (
            <div className="p-3.5 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/50 space-y-2">
              <Input
                label="Partner WhatsApp Phone Number (with Country Code)"
                placeholder="e.g. +923001234567"
                value={sessionWhatsappNumber}
                onChange={(e) => setSessionWhatsappNumber(e.target.value)}
              />
              <p className="text-[11px] text-emerald-700 dark:text-emerald-300">
                A direct 1-click WhatsApp video call launcher will be generated for both participants.
              </p>
            </div>
          )}

          {selectedProvider === 'google_classroom' && (
            <div className="p-3.5 rounded-2xl bg-amber-50/50 dark:bg-amber-950/30 border border-amber-100 dark:border-amber-900/50 space-y-3">
              <Input
                label="Google Classroom Code"
                placeholder="e.g. abcd123"
                value={sessionClassroomCode}
                onChange={(e) => setSessionClassroomCode(e.target.value)}
              />
              <Input
                label="Google Classroom Invite URL"
                placeholder="https://classroom.google.com/c/..."
                value={sessionMeetingUrl}
                onChange={(e) => setSessionMeetingUrl(e.target.value)}
              />
            </div>
          )}

          {selectedProvider === 'google_meet' && (
            <div className="p-3.5 rounded-2xl bg-teal-50/50 dark:bg-teal-950/30 border border-teal-100 dark:border-teal-900/50">
              <Input
                label="Google Meet URL"
                placeholder="https://meet.google.com/abc-defg-hij"
                value={sessionMeetingUrl}
                onChange={(e) => setSessionMeetingUrl(e.target.value)}
              />
            </div>
          )}

          {selectedProvider === 'screen_recording' && (
            <div className="p-3.5 rounded-2xl bg-purple-50/50 dark:bg-purple-950/30 border border-purple-100 dark:border-purple-900/50 space-y-2">
              <Input
                label="Screen Recording URL (Loom, YouTube, Cloudinary or Drive)"
                placeholder="https://loom.com/share/... or https://youtube.com/..."
                value={sessionRecordingUrl}
                onChange={(e) => setSessionRecordingUrl(e.target.value)}
              />
              <p className="text-[11px] text-purple-700 dark:text-purple-300">
                You can also upload full MP4/WebM video recordings directly in the Lectures tab.
              </p>
            </div>
          )}

          <Button type="submit" variant="primary" size="lg" fullWidth isLoading={isScheduling}>
            Schedule Session & Send Notification
          </Button>
        </form>
      </Modal>

      {/* ── MODAL: UPLOAD LECTURE ───────────────────────────────────── */}
      <Modal
        isOpen={uploadLectureModalOpen}
        onClose={() => setUploadLectureModalOpen(false)}
        title="Upload Video Lecture Recording"
      >
        <form onSubmit={handleUploadLecture} className="space-y-4">
          <FileUpload
            accept="video/*"
            maxSizeMB={500}
            onFileSelect={(f) => setLectureFile(f)}
            isUploading={isUploadingLecture}
            uploadProgress={uploadProgress}
            label="Select MP4 / WebM video recording"
          />

          <Input
            label="Lecture Title"
            placeholder="e.g. Lesson 4: WooCommerce Custom Setup"
            value={lectureTitle}
            onChange={(e) => setLectureTitle(e.target.value)}
            required
          />

          <Textarea
            label="Lecture Notes & Summary"
            rows={2}
            value={lectureDesc}
            onChange={(e) => setLectureDesc(e.target.value)}
          />

          <Button type="submit" variant="primary" size="lg" fullWidth isLoading={isUploadingLecture}>
            Upload to Lecture Library
          </Button>
        </form>
      </Modal>

      {/* ── MODAL: UPLOAD RESOURCE ──────────────────────────────────── */}
      <Modal
        isOpen={uploadResourceModalOpen}
        onClose={() => setUploadResourceModalOpen(false)}
        title="Share Cheatsheet or File"
      >
        <form onSubmit={handleUploadResource} className="space-y-4">
          <FileUpload
            accept=".pdf,.doc,.docx,.zip,.png,.jpg"
            maxSizeMB={50}
            onFileSelect={(f) => setResourceFile(f)}
            isUploading={isUploadingResource}
            label="Select document or PDF cheatsheet"
          />

          <Input
            label="Resource Title"
            placeholder="e.g. Complete Meta Ads Strategy Cheatsheet"
            value={resourceTitle}
            onChange={(e) => setResourceTitle(e.target.value)}
            required
          />

          <Textarea
            label="Description"
            rows={2}
            value={resourceDesc}
            onChange={(e) => setResourceDesc(e.target.value)}
          />

          <Button type="submit" variant="primary" size="lg" fullWidth isLoading={isUploadingResource}>
            Share with Exchange
          </Button>
        </form>
      </Modal>

      {/* ── MODAL: COMPLETE & REVIEW ───────────────────────────────── */}
      <Modal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        title={`Review Your Exchange with ${partnerParticipant?.user?.profile?.fullName}`}
      >
        <form onSubmit={handleSubmitReview} className="space-y-4">
          <div className="space-y-2 text-center py-2">
            <span className="text-xs font-bold uppercase text-slate-400">Overall Rating</span>
            <div className="flex justify-center">
              <RatingStars
                rating={reviewRating}
                interactive
                onChange={(val) => setReviewRating(val)}
                size="lg"
              />
            </div>
          </div>

          <Textarea
            label="Feedback & Testimonial"
            rows={4}
            placeholder="How was their teaching? Were they reliable and knowledgeable?"
            value={reviewComment}
            onChange={(e) => setReviewComment(e.target.value)}
            required
          />

          <Button type="submit" variant="primary" size="lg" fullWidth isLoading={isSubmittingReview}>
            Submit Review & Rating
          </Button>
        </form>
      </Modal>
    </div>
  );
};
