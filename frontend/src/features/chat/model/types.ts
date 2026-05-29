import type { Client } from '@stomp/stompjs';

export type ChatMessageType =
    | 'ENTER'
    | 'TALK'
    | 'SCREEN_SHARE_REQUEST'
    | 'SCREEN_SHARE_ACCEPT'
    | 'SCREEN_SHARE_DECLINE'
    | 'SCREEN_SHARE_END'
    | 'OFFER'
    | 'ANSWER'
    | 'ICE';

export const ADMIN_CHAT_SENDER_NAME = '시스템 관리자';

export const SIGNALING_MESSAGE_TYPES = ['OFFER', 'ANSWER', 'ICE'] as const satisfies readonly ChatMessageType[];

export const SCREEN_SHARE_SYSTEM_MESSAGE_TYPES = [
    'SCREEN_SHARE_REQUEST',
    'SCREEN_SHARE_ACCEPT',
    'SCREEN_SHARE_DECLINE',
    'SCREEN_SHARE_END',
] as const satisfies readonly ChatMessageType[];

export type SignalingMessageType = typeof SIGNALING_MESSAGE_TYPES[number];
export type ScreenShareSystemMessageType = typeof SCREEN_SHARE_SYSTEM_MESSAGE_TYPES[number];

export const isSignalingMessage = (type: ChatMessageType): type is SignalingMessageType => {
    return SIGNALING_MESSAGE_TYPES.includes(type as SignalingMessageType);
};

export const isScreenShareSystemMessage = (
    type: ChatMessageType
): type is ScreenShareSystemMessageType => {
    return SCREEN_SHARE_SYSTEM_MESSAGE_TYPES.includes(type as ScreenShareSystemMessageType);
};

export const getScreenShareSystemMessage = (type: ScreenShareSystemMessageType) => {
    const messageByType: Record<ScreenShareSystemMessageType, string> = {
        SCREEN_SHARE_REQUEST: '화면 공유를 요청했습니다.',
        SCREEN_SHARE_ACCEPT: '화면 공유를 수락했습니다.',
        SCREEN_SHARE_DECLINE: '화면 공유를 거절했습니다.',
        SCREEN_SHARE_END: '화면 공유가 종료되었습니다.',
    };

    return messageByType[type];
};

export interface SignalPayload {
    roomId?: string;
    sdp?: string;
    candidate?: RTCIceCandidateInit;
    message?: string;
}

export interface TurnIceServer {
    urls: string | string[];
    username?: string;
    credential?: string;
}

export interface TurnConfigDto {
    iceServers: TurnIceServer[];
}

export interface ChatMessage {
    type: ChatMessageType;
    roomId: string;
    sender: string;
    message: string;
    createdAt?: string;
    sdp?: string;
    candidate?: RTCIceCandidateInit;
}

export interface ChatState {
    messages: ChatMessage[];
    connected: boolean;
    client: Client | null;
    iceCandidateQueue: RTCIceCandidate[];

    connect: () => Promise<void>;
    disconnect: () => void;
    sendMessage: (text: string) => void;
    sendSignalingMessage: (type: ChatMessageType, payload: SignalPayload) => void;
    addMessage: (msg: ChatMessage) => void;
}
