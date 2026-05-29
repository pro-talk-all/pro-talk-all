import { create } from 'zustand';
import { chatApi } from '../api/chatApi';
import type { ChatMessageType, SignalPayload, TurnIceServer } from './types';

interface ScreenShareState {
    isScreenSharing: boolean;
    remoteStream: MediaStream | null;
    localStream: MediaStream | null;
    peerConnection: RTCPeerConnection | null;

    startConnection: (roomId: string, sendSignal: (type: ChatMessageType, payload: SignalPayload) => void) => Promise<RTCPeerConnection>;
    startScreenShare: (roomId: string, sendSignal: (type: ChatMessageType, payload: SignalPayload) => void) => Promise<{ pc: RTCPeerConnection, stream: MediaStream }>;
    closeConnection: () => void;
    getPeerConnection: () => RTCPeerConnection | null;
}

const FALLBACK_ICE_SERVERS: RTCIceServer[] = [
    { urls: 'stun:stun.l.google.com:19302' },
];

const toRtcIceServer = (server: TurnIceServer): RTCIceServer => ({
    urls: server.urls,
    username: server.username,
    credential: server.credential,
});

const fetchIceServers = async (): Promise<RTCIceServer[]> => {
    try {
        const { iceServers } = await chatApi.getTurnConfig();
        const turnServers = iceServers.map(toRtcIceServer);
        return [...FALLBACK_ICE_SERVERS, ...turnServers];
    } catch {
        return [...FALLBACK_ICE_SERVERS];
    }
};

export const useScreenShareStore = create<ScreenShareState>((set, get) => ({
    isScreenSharing: false,
    remoteStream: null,
    localStream: null,
    peerConnection: null,

    getPeerConnection: () => get().peerConnection,

    closeConnection: () => {
        const { peerConnection, localStream } = get();
        if (peerConnection) {
            peerConnection.close();
        }
        if (localStream) {
            localStream.getTracks().forEach(track => track.stop());
        }
        set({
            peerConnection: null,
            localStream: null,
            remoteStream: null,
            isScreenSharing: false
        });
    },

    startConnection: async (roomId, sendSignal) => {
        get().closeConnection();

        const iceServers = await fetchIceServers();
        const pc = new RTCPeerConnection({ iceServers });

        pc.onicecandidate = (event) => {
            if (event.candidate) {
                sendSignal('ICE', {
                    roomId,
                    candidate: event.candidate
                });
            }
        };

        pc.ontrack = (event) => {
            set({ remoteStream: event.streams[0], isScreenSharing: true });
        };

        set({ peerConnection: pc });
        return pc;
    },

    startScreenShare: async (roomId, sendSignal) => {
        try {
            const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
            set({ localStream: stream, isScreenSharing: true });

            const currentPc = get().peerConnection;
            if (currentPc) {
                currentPc.close();
            }

            const iceServers = await fetchIceServers();
            const pc = new RTCPeerConnection({ iceServers });

            stream.getTracks().forEach(track => pc.addTrack(track, stream));

            stream.getVideoTracks()[0].onended = () => {
                get().closeConnection();
            };

            pc.onicecandidate = (event) => {
                if (event.candidate) {
                    sendSignal('ICE', {
                        roomId,
                        candidate: event.candidate
                    });
                }
            };

            set({ peerConnection: pc });
            return { pc, stream };
        } catch (error) {
            get().closeConnection();
            throw error;
        }
    }
}));
