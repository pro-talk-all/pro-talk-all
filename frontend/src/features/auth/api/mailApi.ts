import { axiosInstance } from '@/shared/api/axiosInstance';
import { responseData } from '@/shared/api/response';
import type { ResponseDto } from '@/shared/types/response.types';

export const mailApi = {
    sendVerificationCode: async (email: string) => {
        const response = await axiosInstance.post<ResponseDto<void>>('/mail/send', { email });
        return responseData(response);
    },

    verifyCode: async (email: string, verificationCode: string) => {
        const response = await axiosInstance.post<ResponseDto<void>>('/mail/verify', {
            email,
            verificationCode,
        });
        return responseData(response);
    },
};
