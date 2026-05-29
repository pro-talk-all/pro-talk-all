import type { ChatMessage } from './types';
import {
    getScreenShareSystemMessage,
    isScreenShareSystemMessage,
    isSignalingMessage,
} from './types';

export type ChatDisplayMessage =
    | { kind: 'hidden' }
    | { kind: 'system'; text: string }
    | { kind: 'chat'; message: ChatMessage };

export const getChatDisplayMessage = (message: ChatMessage): ChatDisplayMessage => {
    if (isSignalingMessage(message.type)) {
        return { kind: 'hidden' };
    }

    if (isScreenShareSystemMessage(message.type)) {
        return {
            kind: 'system',
            text: message.message || getScreenShareSystemMessage(message.type),
        };
    }

    return { kind: 'chat', message };
};

export const getChatMessageKey = (message: ChatMessage, index: number) => {
    const payloadKey = message.sdp ?? message.candidate?.candidate ?? message.message;
    const stableKeyParts = [
        message.roomId,
        message.type,
        message.sender,
        message.createdAt,
        payloadKey,
    ].filter(Boolean);

    return stableKeyParts.length > 0
        ? `${stableKeyParts.join(':')}:${index}`
        : `${message.type}:${index}`;
};
