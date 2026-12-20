import React, { useState, useEffect } from 'react';
import { Sparkles, Flame, Info, ArrowRightLeft, Send, Video, MessageCircle, School, MonitorPlay } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card } from '../../components/ui/Card';
import { UserCard } from '../../components/common/UserCard';
import { MatchScore } from '../../components/common/MatchScore';
import { Modal } from '../../components/ui/Modal';
import { Button } from '../../components/ui/Button';
import { Textarea } from '../../components/ui/Textarea';
import { matchService, proposalService } from '../../services/api';
import { MatchResult, User } from '../../types/user.types';
import { MeetingProvider } from '../../types/agreement.types';
import { useAuth } from '../../hooks/useAuth';
import { toast } from '../../hooks/useToast';

export const Matches: React.FC = () => {
  const { user: currentUser } = useAuth();
  const [matches, setMatches] = useState<MatchResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Proposal modal
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [proposalModalOpen, setProposalModalOpen] = useState(false);
  const [offeredSkillId, setOfferedSkillId] = useState('');
  const [requestedSkillId, setRequestedSkillId] = useState('');
  const [sessionsCount, setSessionsCount] = useState(8);
  const [meetingPreference, setMeetingPreference] = useState<MeetingProvider>('zoom');
  const [proposalMessage, setProposalMessage] = useState('');
  const [isSendingProposal, setIsSendingProposal] = useState(false);

  const getSkillId = (s: any) => (typeof s === 'string' ? s : s?._id || '');
  const getSkillName = (s: any) => (typeof s === 'string' ? s : s?.name || '');

  useEffect(() => {
    setIsLoading(true);
    matchService
      .getMatches({ limit: 50 })
      .then((res) => {
        setMatches(res.data?.matches || []);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const handleOpenPropose = (user: User, prefill?: { offeredSkillId?: string; requestedSkillId?: string }) => {
    setSelectedUser(user);
    if (prefill?.offeredSkillId) {
      setOfferedSkillId(prefill.offeredSkillId);
    } else if (currentUser?.skillsTeach?.length) {
      const first = currentUser.skillsTeach[0];
      setOfferedSkillId(getSkillId(first));
    }

    if (prefill?.requestedSkillId) {
      setRequestedSkillId(prefill.requestedSkillId);
    } else if (user.skillsTeach?.length) {
      const first = user.skillsTeach[0];
      setRequestedSkillId(getSkillId(first));
    }

    setProposalMessage(
      `Hi ${user.profile?.fullName || user.username}! Our skills are a reciprocal match on SkillSwap. Let's exchange knowledge through structured live sessions!`
    );
    setProposalModalOpen(true);
  };

  const handleSendProposal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser || !offeredSkillId || !requestedSkillId) {
      toast.error('Please select both offered and requested skills');
      return;
    }

    setIsSendingProposal(true);
    try {
      await proposalService.createProposal({
        receiverId: selectedUser._id,
        skillOfferedId: offeredSkillId,
        skillRequestedId: requestedSkillId,
        message: proposalMessage,
        sessions: Number(sessionsCount),
        sessionDuration: 60,
        meetingPreference,
      });
      toast.success(`Proposal sent to ${selectedUser.profile?.fullName || selectedUser.username}!`);
      setProposalModalOpen(false);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to send proposal');
    } finally {
      setIsSendingProposal(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-accent-500" />
          Deterministic Skill Match Engine
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">
          Deterministic algorithm matching members where your teaching skills directly overlap with their learning interests and vice-versa.
        </p>
      </div>

      {isLoading ? (
        <div className="text-center py-16 text-xs text-slate-400">Computing real-time 2-way compatibility scores...</div>
      ) : matches.length === 0 ? (
        <Card className="p-12 text-center space-y-3">
          <p className="font-bold text-sm text-slate-800 dark:text-slate-200">No direct reciprocal matches found yet</p>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Add more skills you can teach and skills you want to learn in your profile to expand your mutual matching opportunities.
          </p>
        </Card>
      ) : (
        <div className="space-y-6">
          {matches.map((m) => (
            <Card key={m.user._id} className="p-6 space-y-4 border border-slate-200/80 dark:border-slate-800">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-2 border-b border-slate-100 dark:border-slate-800">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                      {m.user.profile?.fullName || m.user.username}
                    </h3>
                    {m.score >= 90 && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-[10px] flex items-center gap-1">
                        <Flame className="w-3 h-3 text-emerald-500 fill-emerald-500" />
                        Top Mutual Match
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 font-medium">
                    {m.user.profile?.profession || 'Member'} • {m.user.profile?.location || 'Remote'}
                  </p>
                </div>
                <MatchScore score={m.score} reasons={m.matchReasons} showDetails size="md" />
              </div>

              <UserCard user={m.user} matchResult={m} onPropose={handleOpenPropose} />
            </Card>
          ))}
        </div>
      )}

      {/* Propose Exchange Modal */}
      <Modal
        isOpen={proposalModalOpen}
        onClose={() => setProposalModalOpen(false)}
        title={`Propose Skill Exchange with ${selectedUser?.profile?.fullName || selectedUser?.username}`}
      >
        {selectedUser && (
          <form onSubmit={handleSendProposal} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">
                Skill You Will Teach:
              </label>
              <select
                value={offeredSkillId}
                onChange={(e) => setOfferedSkillId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium"
              >
                <option value="">Select a skill you teach</option>
                {currentUser?.skillsTeach?.map((s) => {
                  const id = getSkillId(s);
                  const name = getSkillName(s);
                  return (
                    <option key={id} value={id}>
                      {name}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">
                Skill You Want To Learn:
              </label>
              <select
                value={requestedSkillId}
                onChange={(e) => setRequestedSkillId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium"
              >
                <option value="">Select a skill they teach</option>
                {selectedUser.skillsTeach?.map((s) => {
                  const id = getSkillId(s);
                  const name = getSkillName(s);
                  return (
                    <option key={id} value={id}>
                      {name}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">
                Lecture Delivery Method:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { id: 'zoom', label: 'Zoom Meeting', icon: <Video className="w-3.5 h-3.5 text-blue-500" /> },
                  { id: 'whatsapp', label: 'WhatsApp Video', icon: <MessageCircle className="w-3.5 h-3.5 text-emerald-500" /> },
                  { id: 'google_classroom', label: 'Google Classroom', icon: <School className="w-3.5 h-3.5 text-amber-500" /> },
                  { id: 'google_meet', label: 'Google Meet', icon: <Video className="w-3.5 h-3.5 text-teal-500" /> },
                  { id: 'screen_recording', label: 'Screen Recordings', icon: <MonitorPlay className="w-3.5 h-3.5 text-purple-500" /> },
                ].map((meth) => (
                  <button
                    type="button"
                    key={meth.id}
                    onClick={() => setMeetingPreference(meth.id as MeetingProvider)}
                    className={`p-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 transition-all ${
                      meetingPreference === meth.id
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
              <div className="space-y-1">
                <label className="text-xs font-semibold">Total Sessions Each</label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={sessionsCount}
                  onChange={(e) => setSessionsCount(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Session Length</label>
                <div className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-500">
                  60 minutes
                </div>
              </div>
            </div>

            <Textarea
              label="Introductory Proposal Message"
              rows={3}
              value={proposalMessage}
              onChange={(e) => setProposalMessage(e.target.value)}
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              isLoading={isSendingProposal}
              leftIcon={<Send className="w-4 h-4" />}
            >
              Send Exchange Proposal
            </Button>
          </form>
        )}
      </Modal>
    </div>
  );
};
