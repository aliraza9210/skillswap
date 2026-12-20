"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SOCKET_EVENTS = void 0;
exports.SOCKET_EVENTS = {
    // Chat
    CHAT_JOIN_ROOM: 'chat:join_room',
    CHAT_LEAVE_ROOM: 'chat:leave_room',
    CHAT_SEND_MESSAGE: 'chat:send_message',
    CHAT_MESSAGE_RECEIVED: 'chat:message_received',
    CHAT_TYPING_START: 'chat:typing_start',
    CHAT_TYPING_STOP: 'chat:typing_stop',
    CHAT_USER_TYPING: 'chat:user_typing',
    CHAT_USER_STOPPED_TYPING: 'chat:user_stopped_typing',
    CHAT_READ_MESSAGES: 'chat:read_messages',
    CHAT_MESSAGES_READ: 'chat:messages_read',
    // Notifications
    NOTIFICATION_NEW: 'notification:new',
    // Presence
    USER_ONLINE: 'user:online',
    USER_OFFLINE: 'user:offline',
    // Agreement & Session
    AGREEMENT_UPDATED: 'agreement:updated',
    SESSION_UPDATED: 'session:updated',
};
//# sourceMappingURL=events.js.map