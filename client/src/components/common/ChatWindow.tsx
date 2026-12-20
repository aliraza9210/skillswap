import React, { useState, useEffect, useRef } from 'react';
import { Send, Paperclip, Check, CheckCheck } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
import { useSocket } from '../../hooks/useSocket';
import { useAuth } from '../../hooks/useAuth';
import { messageService } from '../../services/api';
import { Message, Conversation } from '../../types/agreement.types';
import clsx from 'clsx';

export interface ChatWindowProps {
  conversationId: string;
  recipientName?: string;
  recipientAvatar?: string;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({
  conversationId,
  recipientName = 'Exchange Partner',
  recipientAvatar,
}) => {
  const { user } = useAuth();
  const socket = useSocket();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<any>(null);

  useEffect(() => {
    if (!conversationId) return;

    setIsLoading(true);
    messageService
      .getMessages(conversationId)
      .then((res) => {
        setMessages(res.data.messages || []);
      })
      .finally(() => setIsLoading(false));

    if (socket) {
      socket.emit('chat:join_room', { conversationId });

      socket.on('chat:message_received', (data: any) => {
        if (data.message?.conversation === conversationId) {
          setMessages((prev) => [...prev, data.message]);
        }
      });

      socket.on('chat:user_typing', (data: any) => {
        if (data.conversationId === conversationId && data.userId !== user?._id) {
          setIsTyping(true);
        }
      });

      socket.on('chat:user_stopped_typing', (data: any) => {
        if (data.conversationId === conversationId) {
          setIsTyping(false);
        }
      });
    }

    return () => {
      if (socket) {
        socket.emit('chat:leave_room', { conversationId });
        socket.off('chat:message_received');
        socket.off('chat:user_typing');
        socket.off('chat:user_stopped_typing');
      }
    };
  }, [conversationId, socket, user?._id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputMessage(e.target.value);
    if (socket) {
      socket.emit('chat:typing_start', { conversationId });
      clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = setTimeout(() => {
        socket.emit('chat:typing_stop', { conversationId });
      }, 1500);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const content = inputMessage.trim();
    setInputMessage('');

    try {
      const res = await messageService.sendMessage(conversationId, { content });
      setMessages((prev) => [...prev, res.data.message]);
      if (socket) {
        socket.emit('chat:typing_stop', { conversationId });
      }
    } catch {
      // handled
    }
  };

  return (
    <div className="flex flex-col h-[600px] bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
      {/* Top Header */}
      <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/20">
        <div className="flex items-center gap-3">
          <Avatar src={recipientAvatar} name={recipientName} size="md" />
          <div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">{recipientName}</h4>
            <p className="text-[11px] text-emerald-500 font-semibold">Active in exchange</p>
          </div>
        </div>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {isLoading ? (
          <div className="flex justify-center items-center h-full text-xs text-slate-400">
            Loading messages...
          </div>
        ) : messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-6 text-slate-400 space-y-2">
            <p className="text-sm font-semibold">No messages yet</p>
            <p className="text-xs">Say hello and coordinate your skill exchange sessions!</p>
          </div>
        ) : (
          messages.map((m) => {
            const isMe = m.sender?._id === user?._id;
            return (
              <div
                key={m._id}
                className={clsx('flex flex-col max-w-[75%]', isMe ? 'ml-auto items-end' : 'mr-auto items-start')}
              >
                <div
                  className={clsx(
                    'p-3 rounded-2xl text-sm leading-relaxed shadow-sm',
                    isMe
                      ? 'bg-primary-600 text-white rounded-br-none'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-bl-none'
                  )}
                >
                  {m.content}
                </div>
                <div className="flex items-center gap-1 mt-1 text-[10px] text-slate-400">
                  <span>{new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  {isMe && <CheckCheck className="w-3 h-3 text-primary-500" />}
                </div>
              </div>
            );
          })
        )}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-slate-400 italic">
            <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" />
            <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce delay-100" />
            <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce delay-200" />
            <span>{recipientName} is typing...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input bar */}
      <form onSubmit={handleSend} className="p-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
        <input
          type="text"
          value={inputMessage}
          onChange={handleInputChange}
          placeholder="Type your message..."
          className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
        <Button type="submit" size="md" variant="primary">
          <Send className="w-4 h-4" />
        </Button>
      </form>
    </div>
  );
};
