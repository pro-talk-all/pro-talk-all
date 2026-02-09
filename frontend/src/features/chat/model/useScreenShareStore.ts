import { create } from 'zustand';
import api, { getAccessToken } from '@/shared/api/axiosInstance';

interface ScreenShareState {
    isScreenSharing: boolean;
    remoteStream: MediaStream | null;
    localStream: MediaStream | null;
    peerConnection: RTCPeerConnection | null;

    // Actions
    startConnection: (roomId: string, sendSignal: (type: string, payload: any) => void) => Promise<RTCPeerConnection>;
    startScreenShare: (roomId: string, sendSignal: (type: string, payload: any) => void) => Promise<{ pc: RTCPeerConnection, stream: MediaStream }>;
    closeConnection: () => void;
    getPeerConnection: () => RTCPeerConnection | null;
}

// Fetch ICE Servers from Backend
const fetchIceServers = async (): Promise<RTCIceServer[]> => {
    try {
        const token = getAccessToken();
        const response = await api.get('/turn/config', {
            headers: { Authorization: `Bearer ${token}` }
        });

        if (response.data && response.data.data && response.data.data.iceServers) {
             const servers = response.data.data.iceServers.map((server: any) => ({
                urls: server.urls,
                username: server.username,
                credential: server.credential
            }));

            // Add Google STUN as backup
             return [
                { urls: 'stun:stun.l.google.com:19302' },
                ...servers
            ];
        }

    } catch (error) {
        console.error("Failed to fetch TURN config, falling back to public STUN", error);
    }

    // Fallback if API fails
    return [{ urls: 'stun:stun.l.google.com:19302' }];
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
        // Close existing
        get().closeConnection();

        const iceServers = await fetchIceServers();
        console.log("Initializing PC with ICE Servers:", iceServers);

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
            console.log("Global Store: Received remote track", event.streams[0]);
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
             console.log("Initializing ScreenShare PC with ICE Servers:", iceServers);

            const pc = new RTCPeerConnection({ iceServers });

            stream.getTracks().forEach(track => pc.addTrack(track, stream));

            stream.getVideoTracks()[0].onended = () => {
                get().closeConnection();
                // Optionally notify peers?
                // sendSignal('SCREEN_SHARE_END', { ... });
                // Context handles the signal sending for 'end' usually from UI or here via callback if passed.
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
        } catch (err) {
            console.error("Error starting screen share:", err);
            throw err;
        }
    }
}));
