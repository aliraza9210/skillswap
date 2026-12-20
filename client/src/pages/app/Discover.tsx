import React, { useState, useEffect, useMemo } from 'react';
import { Search, Filter, Sparkles, Send, Flame, Video, MessageCircle, School, MonitorPlay } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Textarea } from '../../components/ui/Textarea';
import { UserCard } from '../../components/common/UserCard';
import { userService, proposalService } from '../../services/api';
import { User } from '../../types/user.types';
import { MeetingProvider } from '../../types/agreement.types';
import { useAuth } from '../../hooks/useAuth';
import { useDebounce } from '../../hooks/useDebounce';
import { toast } from '../../hooks/useToast';

export const Discover: React.FC = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState('');
  const [experience, setExperience] = useState('');
  const [sort, setSort] = useState('rating');
  const [mutualOnly, setMutualOnly] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Proposal modal state
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [proposalModalOpen, setProposalModalOpen] = useState(false);
  const [offeredSkillId, setOfferedSkillId] = useState('');
  const [requestedSkillId, setRequestedSkillId] = useState('');
  const [sessionsCount, setSessionsCount] = useState(8);
  const [meetingPreference, setMeetingPreference] = useState<MeetingProvider>('zoom');
  const [proposalMessage, setProposalMessage] = useState('');
  const [isSendingProposal, setIsSendingProposal] = useState(false);

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    setIsLoading(true);
    userService
      .discoverUsers({
        search: debouncedSearch,
        experience: experience || undefined,
        sort,
      })
      .then((res) => {
        setUsers(res.data?.users || []);
      })
      .finally(() => setIsLoading(false));
  }, [debouncedSearch, experience, sort]);

  const getSkillId = (s: any) => (typeof s === 'string' ? s : s?._id || '');
  const getSkillName = (s: any) => (typeof s === 'string' ? s : s?.name || '');

  // Filter users based on mutual matching if mutualOnly is toggled
  const filteredUsers = useMemo(() => {
    if (!mutualOnly || !currentUser) return users;

    const myTeach = currentUser.skillsTeach || [];
    const myLearn = currentUser.skillsLearn || [];

    return users.filter((u) => {
      const uTeach = u.skillsTeach || [];
      const uLearn = u.skillsLearn || [];

      const iTeachTheyWant = myTeach.some((mt) =>
        uLearn.some((ul) => getSkillId(mt) === getSkillId(ul) || getSkillName(mt).toLowerCase() === getSkillName(ul).toLowerCase())
      );
      const theyTeachIWant = uTeach.some((ut) =>
        myLearn.some((ml) => getSkillId(ut) === getSkillId(ml) || getSkillName(ut).toLowerCase() === getSkillName(ml).toLowerCase())
      );

      return iTeachTheyWant && theyTeachIWant;
    });
  }, [users, mutualOnly, currentUser]);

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
      `Hi ${user.profile?.fullName || user.username}! I checked your profile and would love to exchange skills with you. Let's schedule ${sessionsCount} reciprocal learning sessions.`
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
          <Sparkles className="w-6 h-6 text-primary-500" />
          Discover Exchange Mentors
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">
          Browse verified members with complementary skills, filter mutual compatibility, and initiate reciprocal trades.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <Card className="p-4 flex flex-col md:flex-row items-center gap-3">
        <div className="flex-1 w-full">
          <Input
            placeholder="Search by skill name (WordPress, SMM, Python, Figma), user name, or bio..."
            leftIcon={<Search className="w-4 h-4 text-slate-400" />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {/* Mutual match quick switch */}
          <button
            type="button"
            onClick={() => setMutualOnly(!mutualOnly)}
            className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              mutualOnly
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            <Flame className={`w-3.5 h-3.5 ${mutualOnly ? 'text-white' : 'text-emerald-500'}`} />
            <span>Mutual Matches Only</span>
          </button>

          <Select
            options={[
              { value: '', label: 'All Levels' },
              { value: 'beginner', label: 'Beginner' },
              { value: 'intermediate', label: 'Intermediate' },
              { value: 'advanced', label: 'Advanced' },
              { value: 'expert', label: 'Expert' },
            ]}
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
          />

          <Select
            options={[
              { value: 'rating', label: 'Highest Rated' },
              { value: 'exchanges', label: 'Most Active' },
              { value: 'newest', label: 'Recently Joined' },
            ]}
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          />
        </div>
      </Card>

      {/* Results Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <Card key={n} className="h-64 animate-pulse bg-slate-100 dark:bg-slate-900" />
          ))}
        </div>
      ) : filteredUsers.length === 0 ? (
        <Card className="p-12 text-center space-y-3">
          <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
            {mutualOnly ? 'No 100% mutual matches found for your current skills' : 'No mentors found'}
          </p>
          <p className="text-xs text-slate-500">
            {mutualOnly
              ? 'Try turning off "Mutual Matches Only" or add more skills to your profile (skills you teach & want to learn).'
              : 'Try adjusting your search keywords or filter settings.'}
          </p>
          {mutualOnly && (
            <Button size="sm" variant="secondary" onClick={() => setMutualOnly(false)}>
              Show All Mentors
            </Button>
          )}
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredUsers.map((u) => (
            <UserCard key={u._id} user={u} onPropose={handleOpenPropose} />
          ))}
        </div>
      )}

      {/* Propose Exchange Modal with Multi-Channel Delivery options */}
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

            {/* Preferred Delivery Channel Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">
                Preferred Lecture Delivery Method:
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
                  60 minutes / session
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
