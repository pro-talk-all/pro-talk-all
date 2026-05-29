import { create } from 'zustand';
import { toast } from 'sonner';
import { chatApi } from '../api/chatApi';
import { createChatStompClient, getChatSocketUrl } from '../api/chatSocket';
import { useAuthStore } from '@/features/auth';
import { useScreenShareStore } from './useScreenShareStore';
import { isSignalingMessage } from './types';
import type { ChatMessage, ChatMessageType, ChatState } from './types';

export const useChatStore = create<ChatState>((set, get) => ({

    messages: [],
    connected: false,
    client: null,
    iceCandidateQueue: [],

    addMessage: (msg) => set((state) => ({ messages: [...state.messages, msg] })),

    connect: async () => {
        const authStore = useAuthStore.getState();
        if (!authStore.isAuthenticated || !authStore.userInfo) {
            return;
        }

        const userInfo = authStore.userInfo;
        const roomId = userInfo.userId;

        try {
            const messages = await chatApi.getHistory(roomId);
            set({ messages });
        } catch {
            set({ messages: [] });
            toast.error("채팅 내역을 불러오지 못했습니다.");
        }

        if (get().client && get().client?.active) {
            return;
        }

        const client = createChatStompClient({
            socketUrl: getChatSocketUrl(),
            onConnect: () => {
                set({ connected: true });

                client.subscribe(`/sub/chat/room/${roomId}`, (message) => {
                    const received: ChatMessage = JSON.parse(message.body);

                    if (isSignalingMessage(received.type)) {
                        handleWebRTCMessage(received);
                    }

                    get().addMessage(received);
                });
            },
            onDisconnect: () => {
                set({ connected: false });
            },
        });

        client.activate();
        set({ client });
    },

    disconnect: () => {
        const { client } = get();
        if (client) {
            client.deactivate();
        }
        set({ client: null, connected: false, messages: [] });
    },

    sendMessage: (text: string) => {
        const { client, connected } = get();
        const userInfo = useAuthStore.getState().userInfo;

        if (!client || !connected || !userInfo) return;

        const msg = {
            type: 'TALK',
            roomId: userInfo.userId,
            sender: userInfo.name,
            message: text
        };

        client.publish({
            destination: '/pub/message',
            body: JSON.stringify(msg)
        });
    },

    sendSignalingMessage: (type: ChatMessageType, payload) => {
        const { client, connected } = get();
        const userInfo = useAuthStore.getState().userInfo;

        if (!client || !connected || !userInfo) return;

        const body: ChatMessage = {
            type: type,
            roomId: userInfo.userId,
            sender: userInfo.name,
            message: payload.message ?? '',
        };

        if (type === 'OFFER') body.sdp = payload.sdp;
        if (type === 'ICE') body.candidate = payload.candidate;

        client.publish({
            destination: '/pub/message',
            body: JSON.stringify(body)
        });
    }
}));

const handleWebRTCMessage = async (received: ChatMessage) => {
    const { getPeerConnection } = useScreenShareStore.getState();
    const pc = getPeerConnection();

    if (!pc) return;

    const { iceCandidateQueue } = useChatStore.getState();

    try {
        if (received.type === 'ANSWER' && received.sdp) {
            await pc.setRemoteDescription(new RTCSessionDescription({ type: 'answer', sdp: received.sdp }));

            // Flush queued candidates
            while (iceCandidateQueue.length > 0) {
                const candidate = iceCandidateQueue.shift();
                if (candidate) {
                    await pc.addIceCandidate(candidate);
                }
            }
        } else if (received.type === 'ICE' && received.candidate) {
            const candidate = new RTCIceCandidate(received.candidate);
            if (pc.remoteDescription) {
                await pc.addIceCandidate(candidate);
            } else {
                iceCandidateQueue.push(candidate);
            }
        }
    } catch {
        toast.error("화면 공유 연결 정보를 처리하지 못했습니다.");
    }
};
