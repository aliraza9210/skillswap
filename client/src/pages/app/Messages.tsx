import React, { useState, useEffect } from 'react';
import { MessageSquare, Search } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Avatar } from '../../components/ui/Avatar';
import { ChatWindow } from '../../components/common/ChatWindow';
import { messageService } from '../../services/api';
import { Conversation } from '../../types/agreement.types';
import { useAuth } from '../../hooks/useAuth';

export const Messages: React.FC = () => {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    messageService
      .getConversations()
      .then((res) => {
        const list = res.data?.conversations || [];
        setConversations(list);
        if (list.length > 0 && !activeConvId) {
          setActiveConvId(list[0]._id);
        }
      })
      .finally(() => setIsLoading(false));
  }, []);

  const activeConv = conversations.find((c) => c._id === activeConvId);
  const partner = activeConv?.participants?.find((p) => p._id !== user?._id);

  return (
    <div className="space-y-6 pb-12">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-sky-500" />
          Messages & Direct Chat
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">
          Coordinate sessions and communicate in real-time with your skill swap partners.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left conversations list */}
        <Card className="p-4 space-y-3 h-[600px] flex flex-col">
          <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400">Conversations</h3>

          <div className="flex-1 overflow-y-auto space-y-1">
            {isLoading ? (
              <div className="text-center py-8 text-xs text-slate-400">Loading chats...</div>
            ) : conversations.length === 0 ? (
              <div className="text-center py-8 text-xs text-slate-400">No active chats yet.</div>
            ) : (
              conversations.map((c) => {
                const other = c.participants?.find((p) => p._id !== user?._id);
                const isSelected = c._id === activeConvId;

                return (
                  <div
                    key={c._id}
                    onClick={() => setActiveConvId(c._id)}
                    className={`p-3 rounded-xl flex items-center gap-3 cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-primary-50 dark:bg-primary-950 border border-primary-100 dark:border-primary-900'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <Avatar src={other?.profile?.avatarUrl} name={other?.profile?.fullName} size="md" />
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-xs text-slate-900 dark:text-slate-100 truncate">
                        {other?.profile?.fullName || 'Partner'}
                      </p>
                      <p className="text-[11px] text-slate-400 truncate">
                        {c.lastMessage?.content || 'Click to chat'}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </Card>

        {/* Right chat window */}
        <div className="md:col-span-2">
          {activeConvId ? (
            <ChatWindow
              conversationId={activeConvId}
              recipientName={partner?.profile?.fullName}
              recipientAvatar={partner?.profile?.avatarUrl}
            />
          ) : (
            <Card className="h-[600px] flex items-center justify-center text-xs text-slate-400">
              Select a conversation to start messaging.
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
