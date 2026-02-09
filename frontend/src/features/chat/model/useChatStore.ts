import { create } from 'zustand';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import api, { getAccessToken } from '@/shared/api/axiosInstance';
import { useAuthStore } from '@/features/auth/model/useAuthStore';
import { useScreenShareStore } from './useScreenShareStore';
import type { ChatMessage, ChatState } from './types';

export const useChatStore = create<ChatState>((set, get) => ({

    messages: [],
    connected: false,
    client: null,
    iceCandidateQueue: [],

    addMessage: (msg) => set((state) => ({ messages: [...state.messages, msg] })),

    connect: async () => {
        const authStore = useAuthStore.getState();
        if (!authStore.isAuthenticated || !authStore.userInfo) {
            console.warn("ChatStore: Not authenticated, aborting connect.");
            return;
        }

        const userInfo = authStore.userInfo;
        const roomId = userInfo.userId;
        const token = getAccessToken();

        // 1. Fetch History
        try {
            const response = await api.get(`/chat/history/${roomId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            set({ messages: response.data });
        } catch (error) {
            console.error("Failed to fetch history", error);
        }

        // 2. Connect Socket
        if (get().client && get().client?.active) {
            console.log("ChatStore: Already connected");
            return;
        }

        // Always use relative path.
        // In Dev: handled by Vite proxy.
        // In Prod: handled by Nginx.
        const socketUrl = '/api/ws-stomp';

        const client = new Client({
            webSocketFactory: () => new SockJS(socketUrl),
            connectHeaders: {
                Authorization: `Bearer ${token}`
            },
            onConnect: () => {
                console.log('ChatStore: Connected');
                set({ connected: true });

                client.subscribe(`/sub/chat/room/${roomId}`, (message) => {
                    const received: ChatMessage = JSON.parse(message.body);

                    // Handle Signaling & System Messages logic
                    if (['ANSWER', 'ICE'].includes(received.type)) {
                        // We need to handle this via a helper or direct method call to ScreenShareStore
                        // But ScreenShareStore manages PC.
                        // Let's implement a handler function inside the store or call ScreenShareStore.
                        handleWebRTCMessage(received);
                    } else if (received.type === 'SCREEN_SHARE_REQUEST') {
                        // Just add to messages, UI handles the rest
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

    sendSignalingMessage: (type: string, payload: any) => {
        const { client, connected } = get();
        const userInfo = useAuthStore.getState().userInfo;

        if (!client || !connected || !userInfo) return;

        const body: any = {
            type: type,
            roomId: userInfo.userId,
            sender: userInfo.name,
        };

        if (type === 'OFFER') body.sdp = payload.sdp;
        if (type === 'ICE') body.candidate = payload.candidate;
        if (type === 'SCREEN_SHARE_ACCEPT') body.message = payload.message;
        if (type === 'SCREEN_SHARE_DECLINE') body.message = payload.message;
        if (type === 'SCREEN_SHARE_END') body.message = payload.message;

        client.publish({
            destination: '/pub/message',
            body: JSON.stringify(body)
        });
    }
}));

// Helper function to handle WebRTC messages (moved from UserChatContext)
const handleWebRTCMessage = async (received: ChatMessage) => {
    // We need to access ScreenShareStore to get PC
    // We can import it dynamically or assume it's initialized
    // Circular dependency risk if we just import it?
    // Typescript allows it usually for types, but runtime access via getState is safer.

    // Check if ScreenShareStore is ready
    // Actually, we can just import useScreenShareStore
    // But since useScreenShareStore also needs signaling (sendSignalingMessage) which is here...
    // The dependency is: ScreenShareStore calls ChatStore.sendSignalingMessage
    // ChatStore calls ScreenShareStore.getPeerConnection (or adds candidates)

    const { getPeerConnection } = useScreenShareStore.getState();
    const pc = getPeerConnection();

    if (!pc) return; // Or maybe buffer if PC not ready? Context had buffering logic.

    const { iceCandidateQueue } = useChatStore.getState(); // Access queue from store?
    // Actually, queue was in Chat Store state above.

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
                console.log("Buffering ICE candidate in ChatStore");
                iceCandidateQueue.push(candidate);
                // We need to update state if we want to reflect change?
                // Arrays in zustand are immutable. We should use set.
                // But this function is outside...
                // Let's move this logic INTO the store action or just mutate if we don't care about reactivity for queue.
                // Ideally, useChatStore.getState().bufferCandidate(candidate);
            }
        }
    } catch (e) {
        console.error("Error handling WebRTC message in ChatStore:", e);
    }
};
