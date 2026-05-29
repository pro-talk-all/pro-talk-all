import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { toast } from 'sonner';
import { useAuthStore } from '@/features/auth';
import { getScreenShareSystemMessage } from './types';
import { useChatStore } from './useChatStore';
import { useScreenShareStore } from './useScreenShareStore';

const getLatestShareRequestIndex = (messages: { type: string }[]) => {
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    if (messages[index].type === 'SCREEN_SHARE_REQUEST') {
      return index;
    }
  }

  return -1;
};

export function useUserChatRoom() {
  const messages = useChatStore((state) => state.messages);
  const sendMessage = useChatStore((state) => state.sendMessage);
  const connected = useChatStore((state) => state.connected);
  const sendSignalingMessage = useChatStore((state) => state.sendSignalingMessage);
  const userInfo = useAuthStore((state) => state.userInfo);
  const isAuthLoading = useAuthStore((state) => state.isLoading);
  const startScreenShare = useScreenShareStore((state) => state.startScreenShare);

  const [inputValue, setInputValue] = useState('');
  const [dismissedShareRequestIndex, setDismissedShareRequestIndex] = useState<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const latestShareRequestIndex = getLatestShareRequestIndex(messages);
  const showShareModal =
    latestShareRequestIndex !== -1 && latestShareRequestIndex !== dismissedShareRequestIndex;

  const dismissShareRequest = () => {
    setDismissedShareRequestIndex(latestShareRequestIndex);
  };

  const handleDeclineShare = () => {
    dismissShareRequest();

    if (!userInfo) return;

    sendSignalingMessage('SCREEN_SHARE_DECLINE', {
      message: getScreenShareSystemMessage('SCREEN_SHARE_DECLINE'),
    });
  };

  const startChatScreenShare = async () => {
    if (!userInfo) return;

    try {
      const { pc, stream } = await startScreenShare(userInfo.userId, (type, payload) => {
        sendSignalingMessage(type, payload);
      });

      if (!pc || !stream) {
        toast.error('화면 공유를 시작하지 못했습니다.');
        return;
      }

      const videoTrack = stream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.onended = () => {
          sendSignalingMessage('SCREEN_SHARE_END', {
            message: getScreenShareSystemMessage('SCREEN_SHARE_END'),
          });
        };
      }

      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      sendSignalingMessage('OFFER', { sdp: offer.sdp });
    } catch {
      toast.error('화면 공유를 시작하지 못했습니다.');
      handleDeclineShare();
    }
  };

  const handleAcceptShare = () => {
    dismissShareRequest();

    if (!userInfo) return;

    sendSignalingMessage('SCREEN_SHARE_ACCEPT', {
      message: getScreenShareSystemMessage('SCREEN_SHARE_ACCEPT'),
    });
    void startChatScreenShare();
  };

  const sendCurrentMessage = () => {
    if (!inputValue.trim() || !connected) return;

    sendMessage(inputValue);
    setInputValue('');
  };

  const handleKeyPress = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      sendCurrentMessage();
    }
  };

  return {
    messages,
    connected,
    userInfo,
    isAuthLoading,
    inputValue,
    setInputValue,
    messagesEndRef,
    showShareModal,
    handleAcceptShare,
    handleDeclineShare,
    sendCurrentMessage,
    handleKeyPress,
  };
}
