import { axiosInstance } from '@/shared/api/axiosInstance';
import type { ResponseDto } from '@/shared/types/response.types';
import type { UserUpdatePayload } from '../types/user.types';

export const userApi = {
    updateCurrentUser: async (payload: UserUpdatePayload) => {
        await axiosInstance.put<ResponseDto<void>>('/users/', payload);
    },

    verifyPassword: async (password: string) => {
        await axiosInstance.post<ResponseDto<void>>('/users/verify-password', { password });
    },
};
