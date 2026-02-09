import { create } from 'zustand';

interface ScreenShareState {
    isScreenSharing: boolean;
    remoteStream: MediaStream | null;
    localStream: MediaStream | null;
    peerConnection: RTCPeerConnection | null;

    // Actions
    startConnection: (roomId: string, sendSignal: (type: string, payload: any) => void) => RTCPeerConnection;
    startScreenShare: (roomId: string, sendSignal: (type: string, payload: any) => void) => Promise<{ pc: RTCPeerConnection, stream: MediaStream }>;
    closeConnection: () => void;
    getPeerConnection: () => RTCPeerConnection | null;
}

const STUN_SERVERS = {
    iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        {
            urls: 'turn:protalkall.site:3478',
            username: 'kurento', // TODO: Fetch dynamic credentials from Backend API
            credential: 'password',
        }
    ],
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

    startConnection: (roomId, sendSignal) => {
        // Close existing
        get().closeConnection();

        const pc = new RTCPeerConnection(STUN_SERVERS);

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

            const pc = new RTCPeerConnection(STUN_SERVERS);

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
        } catch (err) {
            console.error("Error starting screen share:", err);
            throw err;
        }
    }
}));
