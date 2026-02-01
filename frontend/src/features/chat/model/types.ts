import { Client } from '@stomp/stompjs';

export interface ChatMessage {
    type: 'ENTER' | 'TALK' | 'SCREEN_SHARE_REQUEST' | 'SCREEN_SHARE_ACCEPT' | 'SCREEN_SHARE_DECLINE' | 'SCREEN_SHARE_END' | 'OFFER' | 'ANSWER' | 'ICE';
    roomId: string;
    sender: string;
    message: string;
    createdAt?: string;
    sdp?: string;
    candidate?: any;
}

export interface ChatState {
    messages: ChatMessage[];
    connected: boolean;
    client: Client | null;
    iceCandidateQueue: RTCIceCandidate[];

    // Actions
    connect: () => Promise<void>;
    disconnect: () => void;
    sendMessage: (text: string) => void;
    sendSignalingMessage: (type: string, payload: any) => void;
    addMessage: (msg: ChatMessage) => void;
}
