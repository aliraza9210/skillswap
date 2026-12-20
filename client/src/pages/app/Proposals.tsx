import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, Check, X, Clock, ArrowRightLeft, Shield } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { Tabs } from '../../components/ui/Tabs';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import { proposalService, agreementService } from '../../services/api';
import { Proposal } from '../../types/agreement.types';
import { useAuth } from '../../hooks/useAuth';
import { toast } from '../../hooks/useToast';

export const Proposals: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'received' | 'sent'>('received');
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Convert to agreement modal state
  const [selectedProposal, setSelectedProposal] = useState<Proposal | null>(null);
  const [agreementModalOpen, setAgreementModalOpen] = useState(false);
  const [agreementTitle, setAgreementTitle] = useState('');
  const [agreementTerms, setAgreementTerms] = useState('');
  const [isCreatingAgreement, setIsCreatingAgreement] = useState(false);

  const fetchProposals = () => {
    setIsLoading(true);
    proposalService
      .getProposals({ type: activeTab })
      .then((res) => {
        setProposals(res.data?.proposals || []);
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchProposals();
  }, [activeTab]);

  const handleAccept = async (proposal: Proposal) => {
    try {
      await proposalService.acceptProposal(proposal._id);
      toast.success('Proposal accepted! You can now create a formal exchange agreement.');
      setSelectedProposal(proposal);
      setAgreementTitle(
        `${proposal.skillOffered?.name || 'Skill'} ↔ ${proposal.skillRequested?.name || 'Skill'} Exchange`
      );
      setAgreementTerms(
        `Both parties agree to complete ${proposal.sessions} reciprocal sessions of ${proposal.sessionDuration} minutes each over 4 weeks.`
      );
      setAgreementModalOpen(true);
      fetchProposals();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to accept proposal');
    }
  };

  const handleReject = async (id: string) => {
    try {
      await proposalService.rejectProposal(id);
      toast.info('Proposal declined');
      fetchProposals();
    } catch {
      toast.error('Failed to reject proposal');
    }
  };

  const handleCancel = async (id: string) => {
    try {
      await proposalService.cancelProposal(id);
      toast.info('Proposal cancelled');
      fetchProposals();
    } catch {
      toast.error('Failed to cancel proposal');
    }
  };

  const handleCreateAgreement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProposal) return;

    setIsCreatingAgreement(true);
    try {
      const res = await agreementService.createAgreement({
        proposalId: selectedProposal._id,
        title: agreementTitle,
        terms: agreementTerms,
        durationDays: 30,
        meetingProvider: selectedProposal.meetingPreference || 'manual',
      });
      toast.success('Agreement created! Once both participants accept, your workspace becomes active.');
      setAgreementModalOpen(false);
      navigate(`/agreements/${res.data.agreement._id}`);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to create agreement');
    } finally {
      setIsCreatingAgreement(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Send className="w-6 h-6 text-primary-600" />
          Exchange Proposals
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">
          Manage incoming offers and outgoing proposals for skill barter trades.
        </p>
      </div>

      <Tabs
        tabs={[
          { id: 'received', label: 'Received Proposals' },
          { id: 'sent', label: 'Sent Proposals' },
        ]}
        activeTab={activeTab}
        onChange={(id) => setActiveTab(id as any)}
      />

      {isLoading ? (
        <div className="text-center py-12 text-xs text-slate-400">Loading proposals...</div>
      ) : proposals.length === 0 ? (
        <Card className="p-12 text-center space-y-2">
          <p className="text-sm font-bold text-slate-700 dark:text-slate-300">No {activeTab} proposals</p>
          <p className="text-xs text-slate-400">
            {activeTab === 'received'
              ? 'When other members propose a skill exchange, it will show up here.'
              : 'Browse members in Discover to initiate your first exchange proposal.'}
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          {proposals.map((p) => {
            const isReceived = activeTab === 'received';
            const partner = isReceived ? p.sender : p.receiver;

            return (
              <Card key={p._id} className="p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Avatar src={partner?.profile?.avatarUrl} name={partner?.profile?.fullName} size="md" />
                    <div>
                      <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                        {partner?.profile?.fullName}
                      </h3>
                      <p className="text-xs text-slate-400">
                        {new Date(p.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                      </p>
                    </div>
                  </div>

                  <Badge
                    variant={
                      p.status === 'accepted'
                        ? 'success'
                        : p.status === 'pending'
                        ? 'warning'
                        : 'error'
                    }
                  >
                    {p.status.toUpperCase()}
                  </Badge>
                </div>

                {/* Skill exchange match info */}
                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex items-center justify-between text-xs font-semibold">
                  <div>
                    <span className="text-slate-400">They Teach: </span>
                    <span className="text-primary-600 dark:text-primary-400">
                      {p.skillOffered?.name || 'Offered Skill'}
                    </span>
                  </div>
                  <ArrowRightLeft className="w-4 h-4 text-slate-400 shrink-0" />
                  <div>
                    <span className="text-slate-400">You Teach: </span>
                    <span className="text-accent-600 dark:text-accent-400">
                      {p.skillRequested?.name || 'Requested Skill'}
                    </span>
                  </div>
                </div>

                {p.message && (
                  <p className="text-xs text-slate-600 dark:text-slate-300 italic p-3 bg-slate-50/50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800">
                    "{p.message}"
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-slate-500">
                  <span>
                    Sessions: <strong>{p.sessions}</strong> ({p.sessionDuration} mins each)
                  </span>

                  <div className="flex items-center gap-2">
                    {isReceived && p.status === 'pending' && (
                      <>
                        <Button
                          size="sm"
                          variant="primary"
                          leftIcon={<Check className="w-3.5 h-3.5" />}
                          onClick={() => handleAccept(p)}
                        >
                          Accept & Form Agreement
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          leftIcon={<X className="w-3.5 h-3.5 text-rose-500" />}
                          onClick={() => handleReject(p._id)}
                        >
                          Decline
                        </Button>
                      </>
                    )}

                    {!isReceived && p.status === 'pending' && (
                      <Button
                        size="sm"
                        variant="ghost"
                        leftIcon={<X className="w-3.5 h-3.5 text-rose-500" />}
                        onClick={() => handleCancel(p._id)}
                      >
                        Cancel Proposal
                      </Button>
                    )}

                    {p.status === 'accepted' && (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => {
                          setSelectedProposal(p);
                          setAgreementTitle(
                            `${p.skillOffered?.name || 'Skill'} ↔ ${p.skillRequested?.name || 'Skill'} Exchange`
                          );
                          setAgreementTerms(
                            `Both parties agree to complete ${p.sessions} reciprocal sessions of ${p.sessionDuration} minutes each over 4 weeks.`
                          );
                          setAgreementModalOpen(true);
                        }}
                      >
                        Create Formal Agreement
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Formal Agreement Creation Modal */}
      <Modal
        isOpen={agreementModalOpen}
        onClose={() => setAgreementModalOpen(false)}
        title="Create Formal Skill Exchange Agreement"
      >
        <form onSubmit={handleCreateAgreement} className="space-y-4">
          <Input
            label="Exchange Title"
            value={agreementTitle}
            onChange={(e) => setAgreementTitle(e.target.value)}
            required
          />

          <Textarea
            label="Terms & Learning Goals"
            rows={4}
            value={agreementTerms}
            onChange={(e) => setAgreementTerms(e.target.value)}
            required
          />

          <div className="p-3 bg-primary-50/70 dark:bg-primary-950/40 rounded-xl text-xs text-primary-800 dark:text-primary-300 space-y-1">
            <p className="font-bold flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-primary-600" />
              Digital Agreement Verification
            </p>
            <p>
              Both participants must click "Accept Agreement" before the workspace and session calendar activate.
            </p>
          </div>

          <Button type="submit" variant="primary" size="lg" fullWidth isLoading={isCreatingAgreement}>
            Generate Formal Agreement
          </Button>
        </form>
      </Modal>
    </div>
  );
};
