import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Conversation, Message } from '@/types/agreement.types';

interface ChatState {
  conversations: Conversation[];
  activeConversationId: string | null;
  onlineUsers: string[];
}

const initialState: ChatState = {
  conversations: [],
  activeConversationId: null,
  onlineUsers: [],
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setConversations: (state, action: PayloadAction<Conversation[]>) => {
      state.conversations = action.payload;
    },
    setActiveConversation: (state, action: PayloadAction<string | null>) => {
      state.activeConversationId = action.payload;
    },
    addMessage: (state, action: PayloadAction<{ conversationId: string, message: Message }>) => {
      const conv = state.conversations.find(c => c._id === action.payload.conversationId);
      if (conv) {
        conv.lastMessage = action.payload.message;
      }
    },
    setUserOnline: (state, action: PayloadAction<string>) => {
      if (!state.onlineUsers.includes(action.payload)) {
        state.onlineUsers.push(action.payload);
      }
    },
    setUserOffline: (state, action: PayloadAction<string>) => {
      state.onlineUsers = state.onlineUsers.filter(id => id !== action.payload);
    },
  },
});

export const { setConversations, setActiveConversation, addMessage, setUserOnline, setUserOffline } = chatSlice.actions;
export default chatSlice.reducer;
