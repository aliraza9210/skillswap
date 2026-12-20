import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { initSocket, getSocket } from '../lib/socket';
import { addNotification } from '../features/notifications/notificationSlice';
import { addMessage, setUserOnline, setUserOffline } from '../features/chat/chatSlice';
import { toast } from './useToast';

export const useSocket = () => {
  const dispatch = useDispatch();
  const { accessToken } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (!accessToken) return;

    const socket = initSocket(accessToken);

    socket.on('notification:new', (notification) => {
      dispatch(addNotification(notification));
      toast.info(notification.title || 'New notification');
    });

    socket.on('chat:message_received', (data) => {
      dispatch(addMessage(data));
    });

    socket.on('user:online', ({ userId }) => {
      dispatch(setUserOnline(userId));
    });

    socket.on('user:offline', ({ userId }) => {
      dispatch(setUserOffline(userId));
    });

    return () => {
      socket.off('notification:new');
      socket.off('chat:message_received');
      socket.off('user:online');
      socket.off('user:offline');
    };
  }, [accessToken, dispatch]);

  return getSocket();
};
