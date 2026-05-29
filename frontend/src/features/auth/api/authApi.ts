import { axiosInstance } from '@/shared/api/axiosInstance';
import { responseData } from '@/shared/api/response';
import type { ResponseDto } from '@/shared/types/response.types';
import type { AuthTokenResponse } from '@/shared/types/auth.types';
import type { SignUpRequest, UserInfo } from '../model/types';

export const authApi = {
    login: async (email: string, password: string) => {
        const response = await axiosInstance.post<ResponseDto<AuthTokenResponse>>('/auth/login', {
            email,
            password,
        });
        return responseData(response);
    },

    refresh: async () => {
        const response = await axiosInstance.post<ResponseDto<AuthTokenResponse>>('/auth/refresh');
        return responseData(response);
    },

    logout: async () => {
        await axiosInstance.post('/auth/logout');
    },

    signup: async (request: SignUpRequest) => {
        const response = await axiosInstance.post<ResponseDto<void>>('/auth/signup', request);
        return responseData(response);
    },

    getCurrentUser: async (accessToken?: string) => {
        const response = await axiosInstance.get<ResponseDto<UserInfo>>(
            '/users/',
            accessToken
                ? {
                    headers: { Authorization: `Bearer ${accessToken}` },
                }
                : undefined
        );
        return responseData(response);
    },
};
