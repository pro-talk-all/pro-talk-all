import { useCallback, useRef } from 'react';
import { toast } from 'sonner';
import {
  ADMIN_CHAT_SENDER_NAME,
  getScreenShareSystemMessage,
  type ChatMessage,
  type ChatMessageType,
  type SignalPayload,
} from './types';
import { useScreenShareStore } from './useScreenShareStore';

export type AdminChatOutboundMessage = Pick<ChatMessage, 'type' | 'roomId' | 'sender'> &
  Partial<Pick<ChatMessage, 'message' | 'sdp' | 'candidate'>>;

interface UseAdminScreenShareSignalingOptions {
  roomId?: string;
  publishAdminMessage: (body: AdminChatOutboundMessage) => boolean;
}

export function useAdminScreenShareSignaling({
  roomId,
  publishAdminMessage,
}: UseAdminScreenShareSignalingOptions) {
  const iceCandidateQueue = useRef<RTCIceCandidate[]>([]);
  const pendingOfferRef = useRef<string | null>(null);

  const startConnection = useScreenShareStore((state) => state.startConnection);
  const closeConnection = useScreenShareStore((state) => state.closeConnection);
  const isScreenSharing = useScreenShareStore((state) => state.isScreenSharing);
  const remoteStream = useScreenShareStore((state) => state.remoteStream);
  const getPeerConnection = useScreenShareStore((state) => state.getPeerConnection);

  const publishSignal = useCallback(
    (type: ChatMessageType, payload: SignalPayload) => {
      const signalRoomId = payload.roomId ?? roomId;
      if (!signalRoomId) return;

      publishAdminMessage({
        type,
        roomId: signalRoomId,
        sender: ADMIN_CHAT_SENDER_NAME,
        message: payload.message,
        sdp: payload.sdp,
        candidate: payload.candidate,
      });
    },
    [publishAdminMessage, roomId]
  );

  const flushQueuedIceCandidates = useCallback(async (pc: RTCPeerConnection) => {
    while (iceCandidateQueue.current.length > 0) {
      const candidate = iceCandidateQueue.current.shift();
      if (candidate) await pc.addIceCandidate(candidate);
    }
  }, []);

  const publishAnswer = useCallback(
    async (pc: RTCPeerConnection, activeRoomId: string) => {
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);

      publishAdminMessage({
        type: 'ANSWER',
        roomId: activeRoomId,
        sender: ADMIN_CHAT_SENDER_NAME,
        sdp: answer.sdp,
      });
    },
    [publishAdminMessage]
  );

  const handleScreenShareAccept = useCallback(async () => {
    if (!roomId) return;

    toast.info('사용자가 화면 공유를 수락했습니다. 연결 중...');

    const pc = await startConnection(roomId, publishSignal);
    iceCandidateQueue.current = [];

    if (!pc || !pendingOfferRef.current) return;

    await pc.setRemoteDescription(
      new RTCSessionDescription({ type: 'offer', sdp: pendingOfferRef.current })
    );
    pendingOfferRef.current = null;
    await flushQueuedIceCandidates(pc);
    await publishAnswer(pc, roomId);
  }, [flushQueuedIceCandidates, publishAnswer, publishSignal, roomId, startConnection]);

  const handleOffer = useCallback(
    async (received: ChatMessage) => {
      if (!received.sdp || !roomId) return;

      try {
        const pc = getPeerConnection();
        if (!pc) {
          pendingOfferRef.current = received.sdp;
          return;
        }

        await pc.setRemoteDescription(
          new RTCSessionDescription({ type: 'offer', sdp: received.sdp })
        );
        await flushQueuedIceCandidates(pc);
        await publishAnswer(pc, roomId);
      } catch {
        toast.error('화면 공유 연결을 처리하지 못했습니다.');
      }
    },
    [flushQueuedIceCandidates, getPeerConnection, publishAnswer, roomId]
  );

  const handleIceCandidate = useCallback(
    async (received: ChatMessage) => {
      if (!received.candidate) return;

      try {
        const pc = getPeerConnection();
        if (!pc) return;

        const candidate = new RTCIceCandidate(received.candidate);
        if (pc.remoteDescription) {
          await pc.addIceCandidate(candidate);
        } else {
          iceCandidateQueue.current.push(candidate);
        }
      } catch {
        toast.error('화면 공유 연결 정보를 처리하지 못했습니다.');
      }
    },
    [getPeerConnection]
  );

  const handleScreenShareMessage = useCallback(
    async (received: ChatMessage) => {
      if (received.type === 'SCREEN_SHARE_ACCEPT') {
        await handleScreenShareAccept();
        return true;
      }

      if (received.type === 'OFFER') {
        await handleOffer(received);
        return true;
      }

      if (received.type === 'ICE') {
        await handleIceCandidate(received);
        return true;
      }

      if (received.type === 'SCREEN_SHARE_DECLINE') {
        toast.error(getScreenShareSystemMessage('SCREEN_SHARE_DECLINE'));
        closeConnection();
        return true;
      }

      return false;
    },
    [closeConnection, handleIceCandidate, handleOffer, handleScreenShareAccept]
  );

  return {
    isScreenSharing,
    remoteStream,
    closeConnection,
    handleScreenShareMessage,
  };
}
