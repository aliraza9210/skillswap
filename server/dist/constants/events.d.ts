export declare const SOCKET_EVENTS: {
    readonly CHAT_JOIN_ROOM: 'chat:join_room';
    readonly CHAT_LEAVE_ROOM: 'chat:leave_room';
    readonly CHAT_SEND_MESSAGE: 'chat:send_message';
    readonly CHAT_MESSAGE_RECEIVED: 'chat:message_received';
    readonly CHAT_TYPING_START: 'chat:typing_start';
    readonly CHAT_TYPING_STOP: 'chat:typing_stop';
    readonly CHAT_USER_TYPING: 'chat:user_typing';
    readonly CHAT_USER_STOPPED_TYPING: 'chat:user_stopped_typing';
    readonly CHAT_READ_MESSAGES: 'chat:read_messages';
    readonly CHAT_MESSAGES_READ: 'chat:messages_read';
    readonly NOTIFICATION_NEW: 'notification:new';
    readonly USER_ONLINE: 'user:online';
    readonly USER_OFFLINE: 'user:offline';
    readonly AGREEMENT_UPDATED: 'agreement:updated';
    readonly SESSION_UPDATED: 'session:updated';
};
export type SocketEvent = (typeof SOCKET_EVENTS)[keyof typeof SOCKET_EVENTS];
//# sourceMappingURL=events.d.ts.map