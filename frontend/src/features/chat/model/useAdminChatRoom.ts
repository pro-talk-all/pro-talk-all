import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { Client } from '@stomp/stompjs';
import { toast } from 'sonner';
import { chatApi } from '../api/chatApi';
import { createChatStompClient, getChatSocketUrl } from '../api/chatSocket';
import { useAuthStore } from '@/features/auth';
import {
  ADMIN_CHAT_SENDER_NAME,
  getScreenShareSystemMessage,
  type ChatMessage,
} from './types';
import {
  useAdminScreenShareSignaling,
  type AdminChatOutboundMessage,
} from './useAdminScreenShareSignaling';

export function useAdminChatRoom(roomId?: string) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const stompClient = useRef<Client | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const adminUser = useAuthStore((state) => state.userInfo);

  const publishAdminMessage = useCallback((body: AdminChatOutboundMessage) => {
    if (!stompClient.current?.connected) return false;

    stompClient.current.publish({
      destination: '/pub/message',
      body: JSON.stringify({
        message: '',
        ...body,
      }),
    });

    return true;
  }, []);

  const {
    isScreenSharing,
    remoteStream,
    closeConnection,
    handleScreenShareMessage,
  } = useAdminScreenShareSignaling({
    roomId,
    publishAdminMessage,
  });

  const handleIncomingMessage = useCallback(
    async (received: ChatMessage) => {
      if (await handleScreenShareMessage(received)) return;

      setMessages((prev) => [...prev, received]);
    },
    [handleScreenShareMessage]
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (isScreenSharing && videoRef.current && remoteStream) {
      videoRef.current.srcObject = remoteStream;
    }
  }, [isScreenSharing, remoteStream]);

  useEffect(() => {
    if (!roomId || !adminUser) return undefined;

    const timeoutId = window.setTimeout(() => {
      void chatApi
        .getHistory(roomId)
        .then((history) => {
          setMessages(history);
          setError(null);
        })
        .catch(() => {
          setError('채팅 내역을 불러오지 못했습니다.');
        });
    }, 0);

    const client = createChatStompClient({
      socketUrl: getChatSocketUrl({ directDevBackend: true }),
      onConnect: () => {
        setConnected(true);

        client.subscribe(`/sub/chat/room/${roomId}`, (message) => {
          const received: ChatMessage = JSON.parse(message.body);
          void handleIncomingMessage(received);
        });
      },
      onDisconnect: () => {
        setConnected(false);
      },
    });

    client.activate();
    stompClient.current = client;

    return () => {
      window.clearTimeout(timeoutId);
      void client.deactivate();
      closeConnection();
      stompClient.current = null;
    };
  }, [adminUser, closeConnection, handleIncomingMessage, roomId]);

  const sendMessage = useCallback(() => {
    if (!inputValue.trim() || !connected || !adminUser || !roomId) return;

    publishAdminMessage({
      type: 'TALK',
      roomId,
      sender: ADMIN_CHAT_SENDER_NAME,
      message: inputValue,
    });

    setInputValue('');
  }, [adminUser, connected, inputValue, publishAdminMessage, roomId]);

  const requestScreenShare = useCallback(() => {
    if (!connected || !roomId) {
      toast.error('채팅 연결 후 다시 시도해주세요.');
      return;
    }

    const didPublish = publishAdminMessage({
      type: 'SCREEN_SHARE_REQUEST',
      roomId,
      sender: ADMIN_CHAT_SENDER_NAME,
      message: getScreenShareSystemMessage('SCREEN_SHARE_REQUEST'),
    });

    if (!didPublish) {
      toast.error('화면 공유 요청을 보내지 못했습니다.');
    }
  }, [connected, publishAdminMessage, roomId]);

  const handleKeyPress = useCallback(
    (event: KeyboardEvent<HTMLTextAreaElement>) => {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
      }
    },
    [sendMessage]
  );

  return {
    adminUser,
    messages,
    inputValue,
    setInputValue,
    connected,
    error,
    isScreenSharing,
    videoRef,
    messagesEndRef,
    closeConnection,
    requestScreenShare,
    sendMessage,
    handleKeyPress,
  };
}
