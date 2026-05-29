import { axiosInstance } from '@/shared/api/axiosInstance';
import { responseDataOr } from '@/shared/api/response';
import type { ChatMessage, TurnConfigDto } from '../model/types';
import type { ResponseDto } from '@/shared/types/response.types';

export const chatApi = {
    getHistory: async (roomId: string) => {
        const response = await axiosInstance.get<ChatMessage[]>(`/chat/history/${roomId}`);
        return response.data;
    },

    getRooms: async () => {
        const response = await axiosInstance.get<ChatMessage[]>('/chat/rooms');
        return response.data;
    },

    getTurnConfig: async () => {
        const response = await axiosInstance.get<ResponseDto<TurnConfigDto>>('/turn/config');
        return responseDataOr(response, { iceServers: [] });
    },
};
