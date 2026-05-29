import { Client, type StompConfig } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { getAccessToken } from '@/shared/api/axiosInstance';

interface ChatStompClientOptions extends Omit<StompConfig, 'webSocketFactory'> {
    socketUrl: string;
}

interface ChatSocketUrlOptions {
    directDevBackend?: boolean;
}

export const getChatSocketUrl = ({ directDevBackend = false }: ChatSocketUrlOptions = {}) => {
    if (directDevBackend && import.meta.env.DEV) {
        return 'http://localhost:8080/api/ws-stomp';
    }

    return '/api/ws-stomp';
};

export const createChatStompClient = ({
    socketUrl,
    connectHeaders,
    ...config
}: ChatStompClientOptions) => {
    const accessToken = getAccessToken();

    return new Client({
        ...config,
        webSocketFactory: () => new SockJS(socketUrl),
        connectHeaders: {
            ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
            ...connectHeaders,
        },
    });
};
